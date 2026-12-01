import { carregarEstadistiques } from './api.js';
import { aplicarTemaGuardat, canviarTema } from './dom.js'; 

export function pintarRanking(destinataris) {
  const llista = document.querySelector('#rankingDestinataris');
  llista.replaceChildren();

  if (destinataris.length === 0) {
    const buit = document.createElement('li');
    buit.className = 'ranking__buit';
    buit.textContent = "Encara no hi ha cartes. Entra a l'oficina i escriu la primera!";
    llista.append(buit);
    return;
  }

  const maxim = Math.max(...destinataris.map(p => p.cartes));
  for (const { nom, cartes } of destinataris) {
    const item = document.createElement('li');
    item.className = 'ranking__item';

    const etiqueta = document.createElement('span');
    etiqueta.className = 'ranking__nom';
    etiqueta.textContent = nom;

    const barra = document.createElement('span');
    barra.className = 'ranking__barra';
    barra.setAttribute('aria-hidden', 'true');
    barra.style.setProperty('--pct', `${Math.round((cartes / maxim) * 100)}%`);

    const total = document.createElement('span');
    total.className = 'ranking__total';
    total.textContent = cartes;

    item.append(etiqueta, barra, total);
    llista.append(item);
  }
}

export function pintarEstadistiques(dades) {
  document.querySelector('#totalCartes').textContent = dades.total_cartes;
  document.querySelector('#totalDestinataris').textContent = dades.total_destinataris;
  document.querySelector('#totalSocis').textContent = dades.total_usuaris;
  document.querySelector('#paraulesMitjanes').textContent = dades.paraules_mitjanes;

  const insignia = document.querySelector('#estatIA');
  insignia.textContent = dades.ia_configurada ? 'connectat' : 'sense clau';
  insignia.classList.toggle('insignia--ok', dades.ia_configurada);
  insignia.classList.toggle('insignia--error', !dades.ia_configurada);

  pintarRanking(dades.destinataris);
}

export async function inicialitzarPortada() {
  // 1. Aplicar tema guardado
  aplicarTemaGuardat();

  // 2. ✅ NUEVO: Activar el botón de cambiar tema
  const btnTema = document.querySelector('#btnTema');
  if (btnTema) {
    btnTema.addEventListener('click', canviarTema);
  }

  // 3. Cargar estadísticas
  const estat = document.querySelector('#estatCartellera');
  try {
    pintarEstadistiques(await carregarEstadistiques());
    estat.textContent = '';
  } catch (error) {
    console.error('Error carregant la cartellera:', error);
    estat.textContent = error.status
      ? error.message
      : "No s'ha pogut connectar amb l'API. Comprova que el backend (Uvicorn) està en marxa.";
    estat.classList.add('cartellera__estat--error');
  }
}

document.addEventListener('DOMContentLoaded', inicialitzarPortada);