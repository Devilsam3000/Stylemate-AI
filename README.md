# StyleMate AI — Starter Project

A portfolio-ready starter scaffold for an AI-assisted personal styling web app.

## Stack
- Frontend: React + Vite
- Core backend: Django + Django REST Framework + SQLite
- Recommendation service: FastAPI
- Styling: plain CSS (cream / beige / black visual system)

## Current functionality
- React dashboard with Outfit Generator, Digital Wardrobe, and Outfit Planner sections
- Django REST endpoints for wardrobe item listing and creation
- FastAPI recommendation endpoint that returns a rule-based outfit suggestion
- CORS configured for local development

> AI note: the recommendation endpoint is a working rule-based placeholder. Connect a model/provider before describing it as a production AI model. Authentication, image upload/storage, virtual try-on, and weather-provider integration are future extensions.

## Run locally

### 1. Start Django API
```bash
cd backend
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver 8000
```

### 2. Start FastAPI recommendation service
Open another terminal:
```bash
cd ai_engine
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8001
```

### 3. Start React frontend
Open another terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## API endpoints
- `GET http://localhost:8000/api/wardrobe/`
- `POST http://localhost:8000/api/wardrobe/` JSON: `{ "name":"White T-shirt", "category":"Top", "color":"White" }`
- `POST http://localhost:8001/recommend` JSON: `{ "occasion":"Casual", "style":"Modern", "season":"Winter", "colors":["Black","Beige"] }`

## Suggested next steps
1. Add user accounts and permissions before storing personal wardrobes.
2. Add image uploads using validated file storage (S3 or equivalent in production).
3. Replace the rule-based recommender with a tested model or a hosted AI API.
4. Add weather API integration and calendar persistence for outfit planning.
5. Add automated tests, deployment configuration, and secrets management.

Never commit `.env` files, API keys, passwords, or user-uploaded private images.
