Python FastAPI variant (local)

Install and run (recommended inside a virtualenv):

```bash
cd python_app
python -m pip install -r requirements.txt
uvicorn python_app.app:app --reload --host 0.0.0.0 --port 8000
```

The backend serves provider, stream, article, and search APIs.

Notes: uses an in-memory RSS store and does not persist data to disk.
