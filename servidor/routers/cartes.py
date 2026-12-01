from fastapi import APIRouter, HTTPException, Request, status
from collections import Counter
import os
import db
from model import Carta

router = APIRouter(prefix="/cartas", tags=["Cartes"])

# ✅ PRIMERO: Rutas específicas (sin parámetros variables)

@router.get("/estadistiques")
def estadistiques():
    """Retorna estadísticas generales y el ranking de destinataris."""
    destinataris = Counter(c["destinatari"] for c in db.cartes if c.get("destinatari"))
    socis = {c["usuari_id"] for c in db.cartes if c.get("usuari_id")}
    paraules = [len(c.get("contingut", "").split()) for c in db.cartes]
    
    return {
        "total_cartes": len(db.cartes),
        "total_destinataris": len(destinataris),
        "total_usuaris": len(socis),
        "paraules_mitjanes": round(sum(paraules) / len(paraules)) if paraules else 0,
        "destinataris": [{"nom": nom, "cartes": n} for nom, n in destinataris.most_common(5)],
        "ia_configurada": bool(os.getenv("GEMINI_API_KEY")),
    }


@router.get("")  # → GET /cartas
def llistar_cartes(limit: int = 100, offset: int = 0, destinatari: str | None = None):
    llista = db.cartes
    if destinatari:
        llista = [c for c in llista if c.get("destinatari") == destinatari]
    return llista[offset:offset + limit]


# ✅ DESPUÉS: Rutas genéricas con parámetros

@router.get("/{id}", status_code=status.HTTP_200_OK)  # GET /cartas/{id}
def obtenir_carta(id: int):
    for c in db.cartes:
        if c["id"] == id:
            return c
    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail="Carta no trobada"
    )


@router.post("", status_code=status.HTTP_201_CREATED)  # POST /cartas
def crear_carta(carta: Carta, request: Request):
    nova_carta = carta.model_dump()
    nova_carta["id"] = db.nou_id()
    # La cookie té prioritat; si no arriba, ens quedem amb l'usuari_id que envia el client
    nova_carta["usuari_id"] = request.cookies.get("usuari_id") or carta.usuari_id
    db.cartes.append(nova_carta)
    db.guardar_cartes(db.cartes)
    return nova_carta


@router.put("/{id}", status_code=status.HTTP_200_OK)  # PUT /cartas/{id}
def actualitzar_carta(id: int, carta: Carta):
    for i, c in enumerate(db.cartes):
        if c["id"] == id:
            db.cartes[i] = {
                "id": id,
                "remitent": carta.remitent,
                "destinatari": carta.destinatari,
                "contingut": carta.contingut,
                "usuari_id": c.get("usuari_id") or carta.usuari_id
            }
            db.guardar_cartes(db.cartes)
            return db.cartes[i]
    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail=f"La carta con ID {id} no existe en la base de datos"
    )


@router.delete("/{id}", status_code=status.HTTP_200_OK)  # DELETE /cartas/{id}
def eliminar_carta(id: int):
    for c in db.cartes:
        if c["id"] == id:
            db.cartes.remove(c)
            db.guardar_cartes(db.cartes)
            return {"missatge": "Carta eliminada"}
    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail=f"La carta con ID {id} no existe en la base de datos"
    )