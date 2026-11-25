import { comprovarResposta, missatgePerCodi, getCookie } from './utils.js';
import { gestionarError, guardarUltimDestinatari } from './dom.js';

export const API_URL = "http://127.0.0.1:8000/cartas";

export async function carregarCartes() {
    const response = await fetch(API_URL, { credentials: 'include' });
    await comprovarResposta(response);
    return await response.json();
}

export async function crearCarta() {
    const remitentInput = document.querySelector("#remitent");
    const destinatariInput = document.querySelector("#destinatari");
    const contingutInput = document.querySelector("#contingut");

    const remitent = remitentInput ? remitentInput.value.trim() : "";
    const destinatari = destinatariInput ? destinatariInput.value.trim() : "";
    const contingut = contingutInput ? contingutInput.value.trim() : "";

    try {
        if (remitent === "" || destinatari === "" || contingut === "") {
            throw new Error("Tots els camps són obligatoris. Si us plau, omple'ls abans d'enviar la carta.");
        }

        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({
                remitent,
                destinatari,
                contingut,
                personatge: document.querySelector("#personatge")?.value.trim() || "",
                usuari_id: getCookie("usuari_id")
            })
        });

        await comprovarResposta(response);

        guardarUltimDestinatari(destinatari);
        sessionStorage.removeItem("cartaEnProces");

        if (remitentInput) remitentInput.value = "";
        if (destinatariInput) destinatariInput.value = "";
        if (contingutInput) contingutInput.value = "";

        return await response.json();
    } catch (error) {
        gestionarError(error, 'Error en crear la carta:');
        throw error;
    }
}

export async function eliminarCarta(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE",
            credentials: 'include'
        });
        await comprovarResposta(response);
    } catch (error) {
        gestionarError(error, "Error eliminant la carta:");
        throw error;
    }
}

export async function actualitzarCarta(id, dades) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(dades)
    });

    if (!response.ok) {
        let detail = null;
        try {
            detail = (await response.json()).detail;
        } catch {
            detail = null;
        }
        const missatge = missatgePerCodi(response.status, detail);
        const prefix = `Error HTTP: ${response.status}`;
        throw new Error(missatge === prefix ? prefix : `${prefix}. ${missatge}`);
    }
    return await response.json();
}
