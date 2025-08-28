"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { getTransformSet } from '../utils/getTransformSet.js';

export function riposizionaLaMiaMano(ruolo) {
  if (!isBrowser()) return;

  const selettoriCarte = (ruolo === 'creator')
      ? ['.creator-card1', '.creator-card2', '.creator-card3']
      : ['.player-card1',  '.player-card2',  '.player-card3'];

  const staInBasso = (ruolo === state.userRole);
  const posizione  = staInBasso ? 'bottom' : 'top';
  const placeholders    = selettoriCarte.map(sel => document.querySelector(sel));
  const transformazioni = getTransformSet(ruolo, posizione, 3);

  placeholders.forEach((cartaEl, i) => {
    if (!cartaEl) return;
    if (cartaEl.style.display !== 'none') {
      cartaEl.style.transition = 'transform 0.3s ease-in-out';
      cartaEl.offsetWidth;
      cartaEl.style.transform = transformazioni[i] || '';
    }
  });
}

if (typeof window !== 'undefined') {
  window.riposizionaLaMiaMano = riposizionaLaMiaMano;
}