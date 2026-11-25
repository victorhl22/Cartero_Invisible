import { jest } from '@jest/globals';
import { actualitzarCarta, carregarCartes, crearCarta } from '../js/api.js';
import { gestionarError } from '../js/dom.js';

beforeEach(() => {
    global.fetch = jest.fn();
    document.body.innerHTML = `
        <input id="remitent" value="Maria">
        <input id="destinatari" value="Joan">
        <textarea id="contingut">Hola!</textarea>
        <div id="missatgeError"></div>
    `;
});

afterEach(() => jest.restoreAllMocks());

test('carregarCartes comunica errors HTTP 404 i 422 al cridador', async () => {
    global.fetch.mockResolvedValueOnce({
        ok: false, status: 404, json: async () => ({ detail: 'Carta no trobada' })
    }).mockResolvedValueOnce({
        ok: false, status: 422, json: async () => ({ detail: 'Dades invàlides' })
    });

    await expect(carregarCartes()).rejects.toMatchObject({
        status: 404,
        message: 'La carta que busques no existeix.'
    });
    await expect(carregarCartes()).rejects.toMatchObject({
        status: 422,
        message: 'Les dades enviades no són vàlides. Revisa els camps.'
    });
});

test('gestionarError mostra errors HTTP i de connexió', () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});

    const noTrobada = new Error('La carta que busques no existeix.');
    noTrobada.status = 404;
    gestionarError(noTrobada, 'Error carregant cartes:');
    expect(document.querySelector('#missatgeError'))
        .toHaveTextContent('La carta que busques no existeix.');

    gestionarError(new TypeError('Failed to fetch'), 'Error carregant cartes:');
    expect(document.querySelector('#missatgeError'))
        .toHaveTextContent("No s'han pogut carregar les cartes. Comprova que el servidor està en marxa.");
});

test('actualitzarCarta propaga el missatge HTTP del servidor', async () => {
    global.fetch.mockResolvedValue({
        ok: false, status: 404, json: async () => ({ detail: 'Carta no trobada' })
    });

    await expect(actualitzarCarta(999, {}))
        .rejects.toThrow('La carta que busques no existeix.');
});

test('crearCarta rebutja camps buits i mostra el missatge al formulari', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    document.querySelector('#remitent').value = '';

    await expect(crearCarta()).rejects.toThrow('Tots els camps són obligatoris.');
    expect(global.fetch).not.toHaveBeenCalled();
    expect(document.querySelector('#missatgeError'))
        .toHaveTextContent("Tots els camps són obligatoris. Si us plau, omple'ls abans d'enviar la carta.");
});
