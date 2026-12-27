from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title='StyleMate AI Recommendation API', version='0.1.0')
app.add_middleware(CORSMiddleware, allow_origins=['http://localhost:5173'], allow_credentials=True, allow_methods=['*'], allow_headers=['*'])

class OutfitRequest(BaseModel):
    occasion: str = 'Casual'
    style: str = 'Modern'
    season: str = 'Winter'
    colors: list[str] = Field(default_factory=lambda: ['Black', 'Beige', 'White'])

@app.get('/health')
def health():
    return {'status': 'ok', 'service': 'stylemate-ai'}

@app.post('/recommend')
def recommend(payload: OutfitRequest):
    # Simple deterministic baseline. Replace with a trained model or AI provider integration.
    if payload.occasion.lower() == 'formal':
        pieces = ['Tailored blazer', 'Crisp shirt', 'Straight-fit trousers', 'Leather shoes']
    elif payload.season.lower() == 'summer':
        pieces = ['Breathable cotton shirt', 'Lightweight trousers', 'Minimal sneakers']
    else:
        pieces = ['Layered jacket', 'Clean white T-shirt', 'Dark straight-fit trousers', 'Neutral sneakers']
    return {
        'title': f'{payload.style} {payload.occasion} look',
        'description': f'A {payload.style.lower()} outfit idea for {payload.occasion.lower()} wear in {payload.season.lower()}.',
        'items': pieces,
        'palette': payload.colors,
        'engine': 'rule-based-starter'
    }
