from python_app.config.streams import STREAMS

def classify_text(title: str, content: str) -> str:
    text = (title or '') + ' ' + (content or '')
    t = text.lower()

    if any(k in t for k in ('security', 'vulnerability', 'cve', 'auth', 'iam', 'zero trust')):
        return 'Security'
    if any(k in t for k in (
    'migrate', 'migration', 'migrating', 'lift and shift', 'rehost',
    'replatform', 'cloud adoption', 'migration guide', 'move to cloud',
    'moving to', 'modernize', 'modernization', 'legacy', 'onboarding',
    'transfer service', 'data transfer', 'workload migration'
        )):
        return 'Migration'
    if any(k in t for k in ('storage', 's3', 'blob', 'object storage', 'filesystem', 'bucket')):
        return 'Storage'
    if any(k in t for k in ('ai', 'machine learning', 'ml', 'model', 'llm', 'inference', 'training', 'transformer', 'gpt')):
        return 'AI & Machine Learning'

    # fallback: choose stream with most keyword matches
    scores = {s: 0 for s in STREAMS}
    for s in STREAMS:
        for kw in s.lower().split():
            if kw and kw in t:
                scores[s] += 1
    best = max(scores.items(), key=lambda kv: kv[1])[0]
    return best
