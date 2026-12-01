import os
from dotenv import load_dotenv
from fastapi import FastAPI, status
from fastapi.middleware.cors import CORSMiddleware


load_dotenv()

from routers import cartes, usuaris, ia, estadistiques

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
DEBUG = os.getenv("DEBUG", "False").lower() == "true"

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5500", "http://localhost:5500"],  # el port del teu client
    allow_credentials=True,
    allow_methods=["*"],      # GET, POST, PUT, DELETE…
    allow_headers=["*"],
)


app.include_router(cartes.router)     # ⭐ obre la finestreta de cartes
app.include_router(usuaris.router)  
app.include_router(ia.router)             # NOU
app.include_router(estadistiques.router)  # NOU

@app.get("/config")
def config():
    return {"debug": DEBUG, "ia_configurada": bool(GEMINI_API_KEY)}








#El get general.

@app.get("/")
def root():
    return {"missatge": "Hola, món!"}











