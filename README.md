# Rapyder Cloud Hub

This workspace contains a Python FastAPI backend and a React + Vite frontend for a premium RSS knowledge portal.

Prerequisites
- Python 3.11+
- Node.js 18+ and npm

Install backend dependencies
```bash
python -m pip install -r python_app/requirements.txt
```

Install frontend dependencies
```bash
npm install
```

Run frontend
```bash
npm run dev
```

Run backend
```bash
cd python_app
uvicorn python_app.app:app --reload --host 0.0.0.0 --port 8000
```

Notes
- Backend keeps RSS data in memory and serves provider/stream/article APIs.
- Refresh feeds with `POST /api/refresh`.
- Search articles with `GET /api/search?q=term`.
- Frontend runs on Vite and uses PrimeReact for enterprise UI.


