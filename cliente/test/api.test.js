import { jest } from '@jest/globals';
import { carregarCartes, crearCarta, demanarRespostaIA, eliminarCarta } from '../js/api.js';

beforeEach(() => {
    global.fetch = jest.fn();
       document.body.innerHTML = `
       <input id="remitent" value="Maria">
       <input id="destinatari" value="Joan">
       <textarea id="contingut">Hola!</textarea>
   `;
});

afterEach(() => jest.restoreAllMocks());

test('carregarCartes fa un GET amb credencials i retorna les dades', async () => {
    const mockCartes = [{ id: 1, remitent: 'Maria', contingut: 'Hola' }];
    global.fetch.mockResolvedValue({ ok: true, json: async () => mockCartes });

    await expect(carregarCartes()).resolves.toEqual(mockCartes);
    expect(global.fetch).toHaveBeenCalledWith(
        'http://127.0.0.1:8000/cartas',
        { credentials: 'include' }
    );
});

test('crearCarta envia les dades, neteja el formulari i guarda el destinatari', async () => {
    // ... setup del test (mock de fetch, HTML, etc.) ...

    const creada = {
        id: 1,
        remitent: 'Maria',
        destinatari: 'Joan',
        contingut: 'Hola!',
        usuari_id: null
    };

    global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => creada
    });

    await expect(crearCarta()).resolves.toEqual(creada);

    // ✅ 1. Verifica que fetch se llamó con la URL y body correctos (sin personatge)
    expect(global.fetch).toHaveBeenCalledWith(
        'http://127.0.0.1:8000/cartas',
        expect.objectContaining({
            method: 'POST',
            body: JSON.stringify({
                remitent: 'Maria',
                destinatari: 'Joan',
                contingut: 'Hola!',
                usuari_id: null
            }),
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include'
        })
    );

    // ✅ 2. Verifica que el formulario se limpia
    expect(document.querySelector('#remitent').value).toBe('');
    expect(document.querySelector('#destinatari').value).toBe('');
    expect(document.querySelector('#contingut').value).toBe('');

    // ✅ 3. Verifica que se guarda el último destinatario
    expect(localStorage.getItem('ultimDestinatari')).toBe('Joan');

    // ✅ 4. Verifica que se elimina la carta en proceso
    expect(sessionStorage.getItem('cartaEnProces')).toBeNull();
});

test('demanarRespostaIA envia la petició a la ruta IA i retorna la resposta', async () => {
    global.fetch.mockResolvedValue({
        ok: true,
        json: async () => ({ resposta: 'Benvolgut amic, gràcies per la carta.' })
    });

    await expect(demanarRespostaIA('Joan', 'Hola!')).resolves.toBe(
        'Benvolgut amic, gràcies per la carta.'
    );
    expect(global.fetch).toHaveBeenCalledWith(
        'http://127.0.0.1:8000/ia/resposta',
        expect.objectContaining({
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ destinatari: 'Joan', carta: 'Hola!' })
        })
    );
});

test('eliminarCarta llança un error descriptiu quan la carta no existeix', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    global.fetch.mockResolvedValue({
        ok: false,
        status: 404,
        json: async () => ({ detail: 'Carta no trobada' })
    });

    await expect(eliminarCarta(999)).rejects.toThrow('La carta que busques no existeix.');
});
