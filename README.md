# AI Workflow Automation Builder

AI Workflow Automation Builder is a full-stack prototype for visually creating and executing automation flows. The frontend provides a drag-and-drop React Flow canvas, while the FastAPI backend exposes workflow save and execution endpoints backed by a simple workflow engine.

## Highlights

- Drag-and-drop workflow canvas built with React Flow
- Node library for triggers, HTTP-style actions, notifications, and AI actions
- Property panel for editing selected node configuration
- Save and execute actions wired to FastAPI endpoints
- Backend workflow engine with trigger/action node abstractions
- Docker Compose setup for the full-stack environment

## Tech Stack

| Area | Tools |
| --- | --- |
| Frontend | React, TypeScript, Vite, React Flow |
| Backend | FastAPI, SQLAlchemy, Pydantic |
| Workers and services | Celery, Redis |
| Database | PostgreSQL |
| API calls | Axios / Fetch |

## Project Structure

```text
frontend/
  src/components/    Canvas, sidebar, custom nodes, property panel
  src/App.tsx        Main app shell
backend/
  app/api/           Workflow API routes
  app/core/          Celery app, config, workflow engine
  app/models/        Workflow data models
  app/nodes/         Trigger, action, and AI node implementations
docker-compose.yml   Local services
```

## Run Locally

Start the backend services:

```bash
docker compose up --build
```

Or run frontend and backend separately:

```bash
cd frontend
npm install
npm run dev
```

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

The frontend expects the API at `http://localhost:8000`.

## Portfolio Notes

This is strongest as a workflow-builder/UI systems project. Good screenshots would include an empty canvas, a multi-node workflow, the property panel, and an execution result.
