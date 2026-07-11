import calendar
import datetime
import email.utils
import re
from urllib.parse import urljoin
import httpx
import feedparser
from python_app.config.rss_sources import PROVIDERS
from python_app.config.streams import STREAMS
from python_app.services import cache_service, classifier


def _is_valid_xml_response(response):
    if response.status_code != 200:
        return False
    content_type = (response.headers.get('content-type') or '').lower()
    if any(token in content_type for token in ('xml', 'rss', 'atom')):
        return True
    body = response.content.lstrip()
    return bool(body.startswith(b'<?xml') or body.startswith(b'<rss') or body.startswith(b'<feed'))


def _discover_feed_url(response, base_url):
    html = response.text or ''
    patterns = [
    r'<link[^>]+type=["\']application/rss\+xml["\'][^>]+href=["\']([^"\']+)["\']',
    r'<link[^>]+type=["\']application/atom\+xml["\'][^>]+href=["\']([^"\']+)["\']',
    r'<link[^>]+rel=["\']alternate["\'][^>]+href=["\']([^"\']+)["\'][^>]+type=["\']application/rss\+xml["\']',
    r'<link[^>]+rel=["\']alternate["\'][^>]+href=["\']([^"\']+)["\'][^>]+type=["\']application/atom\+xml["\']',
]
    for pattern in patterns:
        match = re.search(pattern, html, re.I)
        if match:
            return urljoin(base_url, match.group(1).strip())
    return None


def _normalize_stream(source_stream):
    if not source_stream:
        return None
    if source_stream in STREAMS:
        return source_stream
    return None


def _parse_entry_date(entry):
    for parsed_key in ('published_parsed', 'updated_parsed'):
        parsed = entry.get(parsed_key)
        if parsed:
            try:
                ts = calendar.timegm(parsed)
                return datetime.datetime.fromtimestamp(ts, tz=datetime.timezone.utc)
            except Exception:
                continue

    for raw_key in ('published', 'updated'):
        raw = entry.get(raw_key)
        if raw:
            try:
                dt = email.utils.parsedate_to_datetime(raw)
                if dt.tzinfo is None:
                    dt = dt.replace(tzinfo=datetime.timezone.utc)
                return dt
            except Exception:
                continue

    return datetime.datetime.utcnow().replace(tzinfo=datetime.timezone.utc)


async def fetch_feed(provider, source):
    url = source['url']
    provider_id = provider['id']

    # FIX: if this source shares a URL across multiple streams (no real
    # per-category feed), don't force the configured stream label onto
    # every article. Let the classifier read the content instead, so
    # articles aren't duplicated identically across all streams.
    if source.get('auto_classify'):
        source_stream = None
    else:
        source_stream = _normalize_stream(source.get('stream'))

    print(f'Fetching {provider["name"]} - stream={source.get("stream")!r} url={url}')

    try:
        headers = {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/126.0 Safari/537.36",
            "Accept": "application/rss+xml, application/atom+xml, application/xml, text/xml, text/html;q=0.9,*/*;q=0.8",
            "Accept-Language": "en-US,en;q=0.9",
            "Referer": url,
        }

        async with httpx.AsyncClient(
                timeout=20,
                follow_redirects=True,
                headers=headers,
        ) as client:
            response = await client.get(url)

    except Exception as exc:
        print(f'  ERROR fetching {url}: {type(exc).__name__} {exc}')
        return {'fetched': 0, 'newArticles': 0, 'failed': 1}

    status = response.status_code
    content_type = response.headers.get('content-type', '')
    print(f'  HTTP {status} content-type={content_type}')

    if not _is_valid_xml_response(response):
        feed_url = _discover_feed_url(response, url)
        if feed_url and feed_url != url:
            print(f'  DISCOVERED feed URL {feed_url}')
            try:
                async with httpx.AsyncClient(timeout=15, follow_redirects=True) as client:
                    response = await client.get(feed_url)
                status = response.status_code
                content_type = response.headers.get('content-type', '')
                print(f'  HTTP {status} content-type={content_type} (discovered feed)')
            except Exception as exc:
                print(f'  ERROR fetching discovered feed {feed_url}: {type(exc).__name__} {exc}')
                return {'fetched': 0, 'newArticles': 0, 'failed': 1}

    if not _is_valid_xml_response(response):
        print(f'  SKIPPED invalid feed response for {url}')
        return {'fetched': 0, 'newArticles': 0, 'failed': 1}

    if not response.content or len(response.content.strip()) == 0:
        print(f'  SKIPPED empty feed body for {url}')
        return {'fetched': 0, 'newArticles': 0, 'failed': 1}

    parsed = feedparser.parse(response.content)
    if getattr(parsed, 'bozo', False):
        print(f'  WARNING malformed XML feed: {getattr(parsed, "bozo_exception", None)}')

    entries = parsed.entries or []
    print(f'  Entries Found: {len(entries)}')

    added = 0
    skipped = 0

    for entry in entries:
        unique_key = entry.get('id') or entry.get('guid') or entry.get('link') or entry.get('title')
        if not unique_key:
            print('    SKIPPED entry missing id/link/title')
            skipped += 1
            continue

        stream = source_stream
        title = entry.get('title', '(no title)')
        summary = entry.get('summary', '')
        content_html = ''
        if entry.get('content'):
            content_html = entry.get('content')[0].get('value', '')
        elif summary:
            content_html = summary
        elif entry.get('description'):
            content_html = entry.get('description')

        if not stream:
            tags = entry.get('tags') or []
            if tags:
                first_tag = tags[0]
                if isinstance(first_tag, dict):
                    stream = first_tag.get('term')
                else:
                    stream = first_tag
            if stream not in STREAMS:
                stream = classifier.classify_text(title, summary or content_html)

        if stream not in STREAMS:
            stream = classifier.classify_text(title, summary or content_html)

        aid = cache_service.cache_service.make_id(provider_id, stream, unique_key)
        if cache_service.cache_service.get_article(aid):
            skipped += 1
            continue

        link = entry.get('link', '')
        pub_dt = _parse_entry_date(entry)
        pub = pub_dt.isoformat()
        now = datetime.datetime.utcnow().replace(tzinfo=datetime.timezone.utc).isoformat()

        article = {
            'id': aid,
            'providerId': provider_id,
            'provider': provider['name'],
            'stream': stream,
            'title': title,
            'summary': summary,
            'content': content_html,
            'link': link,
            'published_at': pub,
            'added_at': now,
            'source': url,
        }

        added_flag = cache_service.cache_service.add_article(provider_id, stream, article)
        if added_flag:
            added += 1
        else:
            skipped += 1

    print(f'  Added: {added} Skipped: {skipped}')
    return {'fetched': 1, 'newArticles': added, 'skipped': skipped}


async def fetch_all():
    total_new = 0
    fetched = 0
    total_skipped = 0
    total_failed = 0

    for provider in PROVIDERS:
        for source in provider.get('sources', []):
            result = await fetch_feed(provider, source)
            total_new += result.get('newArticles', 0)
            total_skipped += result.get('skipped', 0)
            total_failed += result.get('failed', 0)
            fetched += result.get('fetched', 0)

    cache_service.cache_service.mark_refreshed()
    status = cache_service.cache_service.get_status()
    status.update({
        'newArticles': total_new,
        'skipped': total_skipped,
        'failed': total_failed,
        'fetched': fetched,
    })
    return status