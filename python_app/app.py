"""
Main FastAPI application.

Provides REST APIs for:
- Provider and stream discovery
- Article search and retrieval
- RSS generation
"""

import os
import sys
import datetime

from fastapi import FastAPI, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response

from python_app import fetcher, store
from python_app.services import refresh_service, cache_service
from python_app.config import settings
import asyncio

# Support running from the repo root or from the python_app directory.
if __package__ in (None, ''):
    sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

try:
    from python_app import fetcher, store
except ImportError:
    from . import fetcher, store

app = FastAPI()

# Allow local testing from browsers on different ports
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get('/api/providers')
async def list_providers():
    return store.list_providers()


@app.get('/api/providers/{provider}')
async def get_provider(provider: str):
    providers = store.list_providers()
    p = next((x for x in providers if x['id'] == provider), None)
    if not p:
        raise HTTPException(status_code=404, detail='provider not found')
    return p


@app.get('/api/providers/{provider}/streams')
async def list_provider_streams(provider: str):
    streams = store.list_streams(provider)
    if not streams:
        raise HTTPException(status_code=404, detail='provider not found')
    return streams


@app.get('/api/providers/{provider}/streams/{stream}')
async def list_provider_stream_articles(provider: str, stream: str, limit: int = 50):
    # return articles for a given provider + stream
    articles = store.list_articles(provider_id=provider, stream=stream, limit=limit)
    if articles is None:
        raise HTTPException(status_code=404, detail='provider or stream not found')
    return articles

@app.get("/api/streams/{stream}")
async def list_global_stream(stream: str, limit: int = 100):
    articles = store.list_articles(
        provider_id=None,
        stream=stream,
        limit=limit,
    )

    grouped = {
        "AWS": [],
        "Azure": [],
        "Google Cloud": [],
        "Oracle Cloud": [],
    }

    for article in articles:
        provider = article.get("provider")

        if provider in grouped:
            grouped[provider].append(article)

    return {
        "stream": stream,
        "totalArticles": len(articles),
        "providers": grouped,
    }


@app.get('/api/articles')
async def list_articles(provider: str | None = None, stream: str | None = None, limit: int = 50):
    return store.list_articles(provider_id=provider, stream=stream, limit=limit)


@app.post('/api/refresh')
async def refresh():
    stats = await refresh_service.refresh_all()
    return stats


@app.get('/api/status')
async def status():
    return store.get_refresh_status()


@app.get('/api/articles/{id}')
async def get_article(id: str):
    art = store.get_article(id)
    if not art:
        raise HTTPException(status_code=404, detail='article not found')
    return art


@app.get('/api/search')
async def search(q: str, provider: str | None = None, stream: str | None = None, limit: int = 50):
    return store.search_articles(q, provider_id=provider, stream=stream, limit=limit)


@app.get('/rss.xml')
async def rss():
    arts = store.list_articles(limit=100)
    items = []
    for a in arts:
        items.append(
            f"<item><title>{a['title']}</title>"
            f"<link>{a['link']}</link>"
            f"<guid>{a['id']}</guid>"
            f"<pubDate>{a['published_at']}</pubDate>"
            f"<description><![CDATA[{a['content'] or ''}]]></description>"
            "</item>"
        )
    body = (
        '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel>'
        "<title>Rapyder Cloud Hub RSS</title>"
        + ''.join(items) +
        "</channel></rss>"
    )
    return Response(content=body, media_type='application/rss+xml')


@app.get('/health')
async def health():
    return {'status': 'ok'}


if __name__ == '__main__':
    import uvicorn

    uvicorn.run('python_app.app:app', host='0.0.0.0', port=8000, reload=True)


# Auto refresh on startup
@app.on_event('startup')
async def startup_refresh():
    if getattr(settings, 'REFRESH_ON_START', False):
        # schedule background refresh
        loop = asyncio.get_event_loop()
        loop.create_task(refresh_service.refresh_all())


