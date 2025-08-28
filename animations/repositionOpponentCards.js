"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { getTransformSet } from '../utils/getTransformSet.js';

export function repositionOpponentCards(role, cardNumber) {
  if (!isBrowser()) return;

  // Selettori in base al ruolo avversario
  const selectors = role === 'creator'
    ? ['.creator-card1', '.creator-card2', '.creator-card3']
    : ['.player-card1',  '.player-card2',  '.player-card3'];

  // Seleziona tutte le carte NON giocate
  const elements = Array.from(document.querySelectorAll(selectors.join(',')))
    .filter(el =>
      (parseInt(el.dataset.cardNumber, 10) || 0) !== cardNumber &&
      el.style.display !== 'none' &&
      !el.classList.contains('card-played')
    );

  // Posizione sempre 'top' per l’avversario
  const transforms = getTransformSet(role, 'top', elements.length);

  // Applica le trasformazioni
  elements.forEach((el, idx) => {
    el.style.transition = 'transform 0.3s ease-in-out';
    el.style.transform  = transforms[idx] || '';
  });
}

if (typeof window !== 'undefined') {
  window.repositionOpponentCards = repositionOpponentCards;
}