from fastapi import APIRouter, HTTPException, Request, status
import db
from model import Carta

router = APIRouter(prefix="/cartas", tags=["Cartes"]) 




@router.get("")                    # → GET /cartas
def llistar_cartes(limit: int = 100, offset: int = 0, personatge: str | None = None):
    llista = db.cartes
    if personatge:
        llista = [c for c in llista if c["personatge"] == personatge]
    return llista[offset:offset + limit]

@router.get("/{id}", status_code=status.HTTP_200_OK) #get /cartas/{id}
def obtenir_carta(id: int):
    # Dades simulades (més endavant es llegiran de fitxer)
    ##cartes = [
    #    {"id": 1, "remitent": "Maria", "contingut": "Hola, com estàs?"},
    #    {"id": 2, "remitent": "Joan", "contingut": "T'escric des del passat."},
    #   {"id": 3, "remitent": "Javier", "contingut": "JAvier ibarra el mejor de españa."},
    #    {"id": 4, "remitent": "Ali", "contingut": "Tiene como muchos amegos y mobiles."},
    #    {"id": 5, "remitent": "Sara", "contingut": "La neo exnovia de auonplay."},
    #    {"id": 6, "remitent": "Iker", "contingut": "El mejor portero del real madrid."},
    #]
    for c in db.cartes:
        if c["id"] == id:
            return c
    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail="Carta no trobada")

@router.post("", status_code=status.HTTP_201_CREATED) #POST /cartas
def crear_carta(carta: Carta, request: Request):
    nova_carta = carta.model_dump()
    nova_carta["id"] = db.nou_id()
    # La cookie té prioritat; si no arriba, ens quedem amb l'usuari_id que envia el client
    nova_carta["usuari_id"] = request.cookies.get("usuari_id") or carta.usuari_id   # ⭐ associem la carta a l'usuari
    db.cartes.append(nova_carta)
    db.guardar_cartes(db.cartes)
    return nova_carta

@router.put("/{id}", status_code=status.HTTP_200_OK) #PUT /cartas/{id}
def actualitzar_carta(id: int, carta: Carta):
    for i, c in enumerate(db.cartes):
        if c["id"] == id:
            # Actualitza totes les dades excepte l'ID
            db.cartes[i] = {
                "id": id,
                "remitent": carta.remitent,
                "destinatari": carta.destinatari,
                "contingut": carta.contingut,
                "personatge": carta.personatge or c.get("personatge"),
                "usuari_id": c.get("usuari_id") or carta.usuari_id
            }
            db.guardar_cartes(db.cartes)          # ⭐ persisteix al fitxer
            return db.cartes[i]
    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail=f"La carta con ID {id} no existe en la base de datos")

@router.delete("/{id}", status_code=status.HTTP_200_OK) #DELETE /cartas/{id}
def eliminar_carta(id: int):
    for c in db.cartes:
        if c["id"] == id:
            db.cartes.remove(c)
            db.guardar_cartes(db.cartes)          # ⭐ persisteix al fitxer
            return {"missatge": "Carta eliminada"}
    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
    detail=f"La carta con ID {id} no existe en la base de datos"
)

