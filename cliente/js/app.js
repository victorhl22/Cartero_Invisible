import { API_URL, carregarCartes, crearCarta, eliminarCarta, actualitzarCarta, demanarRespostaIA } from './api.js';
import {
    renderitzarCartes, mostrarBenvinguda, gestionarError,
    aplicarTemaGuardat, canviarTema, preomplirUltimDestinatari,
    recuperarCartaEnProces, guardarCartaEnProces, guardarUltimDestinatari, mostrarError, mostrarRespostaIA
} from './dom.js';
import { comprovarResposta, getCookie, setCookie, generarIdUsuari, esborrarCarnet } from './utils.js';

export async function refrescarLlista() {
    try {
        const cartes = await carregarCartes();
        renderitzarCartes(cartes);
    } catch (error) {
        gestionarError(error, 'Error carregant cartes:');
    }
}

export function inicialitzarUsuari() {
    const existent = getCookie("usuari_id");
    if (existent) {
        mostrarBenvinguda(existent);
        return existent;
    }
    const nou = generarIdUsuari();
    setCookie("usuari_id", nou, 30);
    localStorage.setItem("usuariId", nou);
    mostrarBenvinguda(nou);
    return nou;
}

function saluda() {
    alert("Hola, crack!");
}

export function inicialitzar() {
    inicialitzarUsuari();

    const btnBorrarCarnet = document.querySelector("#btnBorrarCarnet") || document.querySelector("#btnEsborrarCarnet");
    if (btnBorrarCarnet) btnBorrarCarnet.addEventListener("click", esborrarCarnet);

    const boto = document.getElementById("btnSaluda");
    if (boto) boto.addEventListener("click", saluda);

    const btnAfegir = document.querySelector("#btnAfegir");
    if (btnAfegir) {
        btnAfegir.addEventListener("click", async () => {
            try {
                const response = await fetch(API_URL, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    credentials: "include",
                    body: JSON.stringify({
                        remitent: "Carter Anònim",
                        destinatari: "alguien posiblemente",
                        contingut: "Aquesta carta s'acaba de crear dinàmicament!",
                        usuari_id: getCookie("usuari_id")
                    })
                });
                await comprovarResposta(response);
                await refrescarLlista();
            } catch (error) {
                gestionarError(error, "Error afegint la carta:");
            }
        });
    }

    const titol = document.querySelector("#titolPrincipal");
    if (titol) {
        titol.textContent = "📮 El Cartero Invisible";
        titol.setAttribute("data-role", "banner");
    }

    const info = document.querySelector(".info");
    if (info) info.style.color = "#2c3e50";

   const form = document.querySelector("#formCarta");
  if (form) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      
      // Capturamos el contingut ANTES de que crearCarta() haga el reset() del formulario
      const destinatari = document.querySelector("#destinatari").value.trim();
      const contingut = document.querySelector("#contingut").value.trim(); 
      
      try {
        await crearCarta(); // Esto envía la carta y limpia el formulario
        guardarUltimDestinatari(destinatari);
        sessionStorage.removeItem("cartaEnProces");
        await refrescarLlista();

        //BLOQUE DE INTEGRACIÓN CON LA IA (M07)
        if (destinatari && destinatari.trim() !== '') {
          try {
            mostrarRespostaIA(destinatari, 'El destinatario está escribiendo...');
            const respostaIA = await demanarRespostaIA(destinatari, contingut);
            mostrarRespostaIA(destinatari, respostaIA);
          } catch (errorIA) {
            mostrarRespostaIA(destinatari, 'Ahora mismo no puede responder.');
            gestionarError(errorIA, 'Error pidiendo la respuesta de la IA:');
          }
        }

      } catch (error) {
        gestionarError(error, 'Error creant carta:');
      }
    });

    }

    // Delegació d'esdeveniments (#contenidorCartes)
    const contenidor = document.querySelector("#contenidorCartes");
    if (contenidor) {
        contenidor.addEventListener("click", async (event) => {
            if (event.target.classList.contains("btnEliminar")) {
                const id = event.target.dataset.id;
                await eliminarCarta(id);
                await refrescarLlista();
            }
        });
    }

    // Control de visibilitat de la taula
    const btnMostrarTaula = document.querySelector("#btnMostrarTaula");
    const taulaCartes = document.querySelector("#taulaCartes");

    if (btnMostrarTaula && taulaCartes) {
        btnMostrarTaula.addEventListener("click", () => {
            const estaOculta = window.getComputedStyle(taulaCartes).display === "none";
            if (estaOculta) {
                taulaCartes.style.display = "table";
                btnMostrarTaula.textContent = "Ocultar taula";
            } else {
                taulaCartes.style.display = "none";
                btnMostrarTaula.textContent = "Mostrar taula";
            }
        });
    }

    // Delegació d'esdeveniments (#cosTaula)
    const cosTaula = document.querySelector("#cosTaula");
    if (cosTaula) {
        cosTaula.addEventListener("click", async (event) => {
            if (event.target.classList.contains("btnEliminar")) {
                const id = event.target.dataset.id;
                await eliminarCarta(id);
                await refrescarLlista();
            }
        });
    }

    // Tema i memòria del navegador
    aplicarTemaGuardat();
    preomplirUltimDestinatari();
    recuperarCartaEnProces();

    const btnTema = document.querySelector("#btnTema");
    if (btnTema) btnTema.addEventListener("click", canviarTema);

    const campContingut = document.querySelector("#contingut");
    if (campContingut) {
        campContingut.addEventListener("input", (e) => guardarCartaEnProces(e.target.value));
    }

    // Càrrega inicial de dades des del servidor
    refrescarLlista();
}

// Escoltador global per al modal d'edició
document.addEventListener("click", async (event) => {
    if (event.target.classList.contains("btnEditar")) {
        const id = event.target.dataset.id;
        const modalEditar = document.querySelector("#modalEditar");

        if (!modalEditar) {
            mostrarError("No s'ha pogut obrir l'editor: falta el modal a la pàgina.");
            return;
        }

        try {
            const response = await fetch(`http://127.0.0.1:8000/cartas/${id}`);
            if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);

            const cartaAEditar = await response.json();

            if (document.querySelector("#editId")) document.querySelector("#editId").value = cartaAEditar.id;
            if (document.querySelector("#editRemitent")) document.querySelector("#editRemitent").value = cartaAEditar.remitent;
            if (document.querySelector("#editDestinatari")) document.querySelector("#editDestinatari").value = cartaAEditar.destinatari;
            if (document.querySelector("#editContingut")) document.querySelector("#editContingut").value = cartaAEditar.contingut;

            modalEditar.style.display = "flex";
        } catch (error) {
            gestionarError(error, "Error al obtener la carta para editar:");
        }
    }
});

// Formulari d'edició
const formEditarCarta = document.querySelector("#formEditarCarta");
if (formEditarCarta) {
    formEditarCarta.addEventListener("submit", async (event) => {
        event.preventDefault();
        const id = document.querySelector("#editId").value;
        const dades = {
            remitent: document.querySelector("#editRemitent").value.trim(),
            destinatari: document.querySelector("#editDestinatari").value.trim(),
            contingut: document.querySelector("#editContingut").value.trim()
        };

        try {
            await actualitzarCarta(id, dades);

            if (typeof guardarUltimDestinatari === "function") {
                guardarUltimDestinatari(dades.destinatari);
            }

            const modalEditar = document.querySelector("#modalEditar");
            if (modalEditar) modalEditar.style.display = "none";

            await refrescarLlista();
        } catch (error) {
            gestionarError(error, "Error actualitzant la carta:");
        }
    });
}

// Tancament del modal
const tancarModal = () => {
    const modalEditar = document.querySelector("#modalEditar");
    if (modalEditar) modalEditar.style.display = "none";
};

const btnCerrarModal = document.querySelector("#btnCerrarModal");
const btnCancelarModal = document.querySelector("#btnCancelarModal");

if (btnCerrarModal) btnCerrarModal.addEventListener("click", tancarModal);
if (btnCancelarModal) btnCancelarModal.addEventListener("click", tancarModal);

// Inicialització al carregar el DOM
if (typeof document !== 'undefined') {
    document.addEventListener("DOMContentLoaded", () => {
        inicialitzar();
    });
}
