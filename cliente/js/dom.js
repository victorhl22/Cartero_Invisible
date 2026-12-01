import { missatgePerCodi } from './utils.js';

let temporitzadorError = null;

export function renderitzarCartes(cartes) {
    if (!Array.isArray(cartes)) return;

    const contenidor = document.querySelector("#contenidorCartes");
    if (contenidor) {
        contenidor.innerHTML = "";
        cartes.forEach(carta => {
            const divCarta = document.createElement("div");
            divCarta.className = "carta";

            const titol = document.createElement("h3");
            titol.textContent = `De: ${carta.remitent}`;

            const destinatariSpan = document.createElement("p");
            destinatariSpan.textContent = `Per a: ${carta.destinatari}`;

            const paragraf = document.createElement("p");
            paragraf.textContent = carta.contingut;

            const idSpan = document.createElement("span");
            idSpan.textContent = `#${carta.id}`;

            const btnEliminar = document.createElement("button");
            btnEliminar.textContent = "Eliminar";
            btnEliminar.className = "btnEliminar";
            btnEliminar.dataset.id = carta.id;

            const btnEditar = document.createElement("button");
            btnEditar.textContent = "Editar";
            btnEditar.className = "btnEditar";
            btnEditar.dataset.id = carta.id;

            divCarta.appendChild(titol);
            divCarta.appendChild(destinatariSpan);
            divCarta.appendChild(paragraf);
            divCarta.appendChild(idSpan);
            divCarta.appendChild(btnEliminar);
            divCarta.appendChild(btnEditar);

            contenidor.appendChild(divCarta);
        });
    }

    const cosTaula = document.querySelector("#cosTaula");
    if (cosTaula) {
        cosTaula.innerHTML = "";
        cartes.forEach(carta => {
            const tr = document.createElement("tr");

            const idTd = document.createElement("td");
            idTd.textContent = `#${carta.id}`;

            const remitentTd = document.createElement("td");
            remitentTd.textContent = carta.remitent;

            const destinatariTd = document.createElement("td");
            destinatariTd.textContent = carta.destinatari;

            const contingutTd = document.createElement("td");
            contingutTd.className = "contingut-cell";
            contingutTd.title = carta.contingut;
            contingutTd.textContent = carta.contingut;

            const eliminarTd = document.createElement("td");
            const btnEliminar = document.createElement("button");
            btnEliminar.textContent = "Eliminar";
            btnEliminar.className = "btnEliminar";
            btnEliminar.dataset.id = carta.id;
            eliminarTd.appendChild(btnEliminar);

            const editarTd = document.createElement("td");
            const btnEditar = document.createElement("button");
            btnEditar.textContent = "Editar";
            btnEditar.className = "btnEditar";
            btnEditar.dataset.id = carta.id;
            editarTd.appendChild(btnEditar);

            tr.append(idTd, remitentTd, destinatariTd, contingutTd, eliminarTd, editarTd);
            cosTaula.appendChild(tr);
        });
    }
}

export function mostrarError(missatge) {
    const contenidors = Array.from(
        document.querySelectorAll("#missatgeError, #messageError, #mensajeError")
    );

    if (contenidors.length === 0) {
        console.error("Error (sense DOM):", missatge);
        return;
    }

    contenidors.forEach((contenidor) => {
        contenidor.textContent = missatge;
        contenidor.classList.add("visible");
    });

    clearTimeout(temporitzadorError);
    temporitzadorError = setTimeout(() => {
        contenidors.forEach((contenidor) => contenidor.classList.remove("visible"));
    }, 5000);
}

export function gestionarError(error, contexte) {
    console.error(contexte, error);

    if (error.status) {
        mostrarError(error.message || missatgePerCodi(error.status));
        return;
    }

    if (error instanceof TypeError) {
        const missatge = contexte === 'Error carregant cartes:'
            ? "No s'han pogut carregar les cartes. Comprova que el servidor està en marxa."
            : "No s'ha pogut connectar al servidor. Comprova que està en marxa.";
        mostrarError(missatge);
        return;
    }

    mostrarError(error.message || "No s'ha pogut connectar al servidor. Comprova que està en marxa.");
}

export function mostrarBenvinguda(usuariId) {
    const elBenvinguda = document.querySelector("#benvinguda");
    if (elBenvinguda) elBenvinguda.textContent = `Benvingut de nou, ${usuariId}!`;

    const elValorCookie = document.querySelector("#valorCookie");
    if (elValorCookie) elValorCookie.textContent = usuariId;
}

export function canviarTema() {
    document.body.classList.toggle("tema-fosc");
    const esFosc = document.body.classList.contains("tema-fosc");
    localStorage.setItem("tema", esFosc ? "fosc" : "clar");
}

export function aplicarTemaGuardat() {
    if (localStorage.getItem("tema") === "fosc") {
        document.body.classList.add("tema-fosc");
    }
}

export function guardarUltimDestinatari(destinatari) {
    localStorage.setItem("ultimDestinatari", destinatari);
}

export function preomplirUltimDestinatari() {
    const ultim = localStorage.getItem("ultimDestinatari");
    const camp = document.querySelector("#destinatari");
    if (ultim && camp) camp.value = ultim;
}

export function recuperarCartaEnProces() {
    const text = sessionStorage.getItem("cartaEnProces");
    const camp = document.querySelector("#contingut");
    if (text && camp) camp.value = text;
}

export function guardarCartaEnProces(text) {
    sessionStorage.setItem("cartaEnProces", text);
}

export function mostrarRespostaIA(destinatari, text) {
    const contenidor = document.querySelector("#respostaIA");
    if (!contenidor) return;

    contenidor.replaceChildren();
    const titol = document.createElement("h3");
    titol.textContent = `${destinatari} et respon:`;
    const paragraf = document.createElement("p");
    paragraf.textContent = text;
    contenidor.append(titol, paragraf);
}
