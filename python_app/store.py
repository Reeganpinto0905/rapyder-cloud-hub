from python_app.services import cache_service

def make_id(provider_id, stream, entry):
    return cache_service.cache_service.make_id(provider_id, stream, entry.get('id') or entry.get('link') or entry.get('title', ''))


def list_providers():
    return cache_service.cache_service.list_providers()


def list_streams(provider_id):
    return cache_service.cache_service.list_streams(provider_id)


def list_articles(provider_id=None, stream=None, limit=50):
    return cache_service.cache_service.list_articles(provider_id=provider_id, stream=stream, limit=limit)


def get_article(article_id):
    return cache_service.cache_service.get_article(article_id)


def search_articles(query, provider_id=None, stream=None, limit=50):
    return cache_service.cache_service.search(query, provider_id=provider_id, stream=stream, limit=limit)


def mark_refreshed():
    return cache_service.cache_service.mark_refreshed()


def get_refresh_status():
    return cache_service.cache_service.get_status()
