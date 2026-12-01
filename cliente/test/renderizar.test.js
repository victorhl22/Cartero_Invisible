
import '@testing-library/jest-dom';
import { renderitzarCartes, mostrarRespostaIA } from '../js/dom.js';


test('renderitza les cartes correctament', () => {
    const cartes = [
        { id: 1, remitent: 'Maria', destinatari: 'Jaume', contingut: 'Hola!' },
        { id: 2, remitent: 'Joan', destinatari: 'Jordi', contingut: 'Com estàs?' }
    ];
    document.body.innerHTML = `<div id="contenidorCartes"></div>`;

    renderitzarCartes(cartes);

    const cartesElements = document.querySelectorAll('.carta');
    expect(cartesElements.length).toBe(2);
    expect(cartesElements[0].querySelector('h3').textContent).toBe('De: Maria');

    const paragrafs = cartesElements[0].querySelectorAll('p');

    expect(paragrafs[0].textContent).toBe('Per a: Jaume'); // Primer <p>
    expect(paragrafs[1].textContent).toBe('Hola!');        // Segundo <p>

});

test('mostra la resposta de la IA com a text i substitueix la resposta anterior', () => {
    document.body.innerHTML = `<section id="respostaIA"><p>Resposta anterior</p></section>`;

    mostrarRespostaIA('Joan', '<script>alert(1)</script>');

    const contenidor = document.querySelector('#respostaIA');
    expect(contenidor.querySelector('h3').textContent).toBe('Joan et respon:');
    expect(contenidor.querySelector('p').textContent).toBe('<script>alert(1)</script>');
    expect(contenidor.querySelector('script')).toBeNull();
});
