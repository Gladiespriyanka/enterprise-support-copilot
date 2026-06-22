# Enterprise Support Copilot

## Overview

This repository contains a FastAPI backend and a React + Vite frontend for a simple enterprise support copilot demo.

- `backend/` contains the FastAPI app and support API endpoints.
- `frontend/` contains a React TypeScript UI.

## Run locally

### Backend

From the `backend` folder:

```powershell
python -m pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend

From the `frontend` folder:

```powershell
npm install
npm run dev -- --host 0.0.0.0 --port 4173
```

The frontend will be available at `http://localhost:3000` via the compose proxy or `http://localhost:4173` directly.

## Docker Compose

Start both services together:

```powershell
docker compose up --build
```

- Backend API: `http://localhost:8000`
- Frontend app: `http://localhost:3000`

## API endpoints

- `GET /api/tickets` — list tickets
- `POST /api/tickets` — create a ticket
- `POST /api/chat` — send a support chat message

## Notes

The backend currently uses an in-memory ticket store for demo purposes.
