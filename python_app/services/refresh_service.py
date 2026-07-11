import asyncio
from python_app.services import cache_service
from python_app import fetcher
from python_app.config import settings


async def refresh_all():
    """Perform refresh using fetcher and trim streams to configured max."""
    result = await fetcher.fetch_all()
    # trimming is handled during add_article via cache_service
    # mark refreshed timestamp
    cache_service.cache_service.mark_refreshed()
    return result


def refresh_background(loop=None):
    if loop is None:
        loop = asyncio.get_event_loop()
    return loop.create_task(refresh_all())
