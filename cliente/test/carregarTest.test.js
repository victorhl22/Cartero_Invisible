import { jest } from '@jest/globals';

document.body.innerHTML = `
    <div id="contenidorCartes"></div>
    <div id="missatgeError"></div>
`;

const { refrescarLlista } = await import('../js/app.js');

beforeEach(() => {
    document.body.innerHTML = `
        <div id="contenidorCartes"></div>
        <div id="missatgeError"></div>
    `;
    global.fetch = jest.fn();
});

afterEach(() => jest.restoreAllMocks());

test('refrescarLlista carrega les cartes i actualitza el DOM', async () => {
    global.fetch.mockResolvedValue({
        ok: true,
        json: async () => [
            { id: 1, remitent: 'Maria', destinatari: 'Joan', contingut: 'Hola' },
            { id: 2, remitent: 'Joan', destinatari: 'Maria', contingut: 'Adéu' }
        ]
    });

    await refrescarLlista();

    expect(global.fetch).toHaveBeenCalledWith(
        'http://127.0.0.1:8000/cartas',
        { credentials: 'include' }
    );
    expect(document.querySelectorAll('.carta')).toHaveLength(2);
});

test('refrescarLlista mostra un missatge quan el servidor no respon', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    global.fetch.mockRejectedValue(new TypeError('Failed to fetch'));

    await refrescarLlista();

    expect(document.querySelector('#missatgeError'))
        .toHaveTextContent("No s'han pogut carregar les cartes. Comprova que el servidor està en marxa.");
});
