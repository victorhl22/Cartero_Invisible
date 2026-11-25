import pytest
from httpx import ASGITransport, AsyncClient
from main import app


@pytest.mark.asyncio
async def test_router_cartes_registrat():
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as ac:
        response = await ac.get("/cartas")
        assert response.status_code == 200

@pytest.mark.asyncio
async def test_router_usuaris_registrat():
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as ac:
        response = await ac.get("/perfil")
        # Pot ser 200 o 401 segons si hi ha cookie, però NO 404 (la ruta existeix)
        assert response.status_code in (200, 401)