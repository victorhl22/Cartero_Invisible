from fastapi import APIRouter, HTTPException, Request, Response, status
import db
from model import Carta

router = APIRouter(tags=["Usuaris"])

@router.post("/login")
@router.post("/usuaris/login")
def login_simulat(nom_usuari: str, response: Response):
    response.set_cookie(key="usuari_id", value=nom_usuari, max_age=30*24*60*60, path="/")
    return {"missatge": f"Benvingut, {nom_usuari}!"}

@router.get("/perfil")
@router.get("/usuaris/perfil")
def perfil(request: Request):
    usuari = request.cookies.get("usuari_id")
    if not usuari:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="No hi ha sessió activa")
    # Retorna l'ID i les seves cartes
    cartes_usuari = [c for c in db.cartes if c.get("usuari_id") == usuari]
    return {"usuari_id": usuari, "cartes": cartes_usuari}

@router.delete("/logout")
@router.delete("/usuaris/logout")
def logout(response: Response):
    response.delete_cookie(key="usuari_id", path="/")   # la caduca automàticament
    return {"missatge": "Sessió tancada"}
