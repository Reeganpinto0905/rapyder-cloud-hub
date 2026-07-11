import threading
import datetime
import hashlib
from python_app.config.rss_sources import PROVIDERS
from python_app.config.streams import STREAMS
from python_app.config import settings


def datetime_from_article(article):
    value = article.get('published_at') or article.get('published')
    if not value:
        return datetime.datetime.min.replace(tzinfo=datetime.timezone.utc)
    if isinstance(value, datetime.datetime):
        return value if value.tzinfo else value.replace(tzinfo=datetime.timezone.utc)
    try:
        dt = datetime.datetime.fromisoformat(value)
        return dt if dt.tzinfo else dt.replace(tzinfo=datetime.timezone.utc)
    except Exception:
        try:
            return datetime.datetime.fromtimestamp(float(value)).replace(tzinfo=datetime.timezone.utc)
        except Exception:
            return datetime.datetime.min.replace(tzinfo=datetime.timezone.utc)


# Hierarchical in-memory cache: provider -> stream -> list of articles
class CacheService:
    def __init__(self):
        self.lock = threading.RLock()
        self._cache = {}
        self._init_cache()

    def _init_cache(self):
        with self.lock:
            for p in PROVIDERS:
                pid = p['id']
                self._cache[pid] = {s: [] for s in STREAMS}
            self._cache['last_refresh'] = None

    def make_id(self, provider_id, stream, unique_key):
        key = f"{provider_id}|{stream}|{unique_key}"
        return hashlib.sha256(key.encode('utf-8')).hexdigest()

    def add_article(self, provider_id, stream, article):
        with self.lock:
            stream_list = self._cache.setdefault(provider_id, {}).setdefault(stream, [])
            # avoid duplicates by id or link
            aid = article.get('id') or article.get('link')
            if any((a.get('id') == article.get('id')) or (a.get('link') == article.get('link')) for a in stream_list):
                return False
            stream_list.append(article)
            # enforce max items per stream
            try:
                max_items = settings.MAX_ARTICLES_PER_STREAM
            except Exception:
                max_items = None
            if max_items and len(stream_list) > max_items:
                # keep newest by published_at
                stream_list.sort(key=lambda a: datetime_from_article(a), reverse=True)
                del stream_list[max_items:]
            return True

    def list_providers(self):
        with self.lock:
            return [
                {
                    'id': p['id'],
                    'name': p['name'],
                    'streams': STREAMS,
                    'sourcesCount': len(p.get('sources', [])),
                    'articleCount': sum(len(items) for items in self._cache.get(p['id'], {}).values()),
                }
                for p in PROVIDERS
            ]

    def list_streams(self, provider_id):
        with self.lock:
            if provider_id not in self._cache:
                return []
            return STREAMS

    def list_articles(self, provider_id=None, stream=None, limit=50):
        with self.lock:
            results = []
            if provider_id:
                provider_cache = self._cache.get(provider_id, {})
                streams = [stream] if stream else list(provider_cache.keys())
                for s in streams:
                    results.extend(provider_cache.get(s, []))
            else:
                # all providers
                for pid, provider_cache in self._cache.items():
                    if pid == 'last_refresh':
                        continue
                    streams = [stream] if stream else list(provider_cache.keys())
                    for s in streams:
                        results.extend(provider_cache.get(s, []))
            sorted_articles = sorted(results, key=lambda a: datetime_from_article(a), reverse=True)
            return sorted_articles[:limit]

    def get_article(self, article_id):
        with self.lock:
            for pid, provider_cache in self._cache.items():
                if pid == 'last_refresh':
                    continue
                for s, items in provider_cache.items():
                    for a in items:
                        if a.get('id') == article_id:
                            return a
            return None

    def search(self, query, provider_id=None, stream=None, limit=50):
        if not query:
            return []
        q = query.lower()
        results = self.list_articles(provider_id=provider_id, stream=stream, limit=200)
        filtered = [
            a for a in results
            if q in (a.get('title') or '').lower()
            or q in (a.get('summary') or '').lower()
            or q in (a.get('content') or '').lower()
            or q in (a.get('provider') or '').lower()
            or q in (a.get('stream') or '').lower()
        ]
        # simple relevance: prioritize title matches
        def score(a):
            s = 0
            t = (a.get('title') or '').lower()
            if q in t:
                s += 10
            s += (a.get('title') or '').lower().count(q)
            s += (a.get('summary') or '').lower().count(q)
            s += (a.get('content') or '').lower().count(q)
            return s
        ranked = sorted(filtered, key=lambda a: score(a), reverse=True)
        return ranked[:limit]

    def mark_refreshed(self):
        with self.lock:
            self._cache['last_refresh'] = datetime.datetime.utcnow().isoformat()

    def get_status(self):
        with self.lock:
            return {
                'lastRefresh': self._cache.get('last_refresh'),
                'totalArticles': sum(len(self._cache.get(pid, {}).get(s, [])) for pid in self._cache if pid != 'last_refresh' for s in self._cache.get(pid, {})),
                'providers': len([p for p in self._cache if p != 'last_refresh']),
            }


cache_service = CacheService()
