import json
import os
from fastapi import HTTPException

DATA_FILE = os.path.join(os.path.dirname(__file__), "cartas.json");

def cargar_cartes():
    """Llegeix les cartes del fitxer. Si no existeix, torna una llista buida."""
    if os.path.exists(DATA_FILE):
        try:
            with open(DATA_FILE, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            raise HTTPException(status_code=500, detail="Error en leer el fichero de almacenamiento JSON")
    return []

def guardar_cartes(cartes):
    try:
        """Escriu les cartes al fitxer."""
        with open(DATA_FILE, "w", encoding="utf-8") as f:
            json.dump(cartes, f, indent=2, ensure_ascii=False)
    except Exception:
        raise HTTPException(
                status_code=500, 
                detail="Error en escribir el fichero de almacenamiento JSON")

cartes = cargar_cartes();

def nou_id():
    return max((c["id"] for c in cartes), default=0) + 1

