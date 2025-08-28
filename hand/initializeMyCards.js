"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { isHandEmpty } from './isHandEmpty.js';
import { getMyCardElements } from './getMyCardElements.js';
import { setupCardElements } from './setupCardElements.js';
import { state } from '../state.js';
import { hasAlreadyPlayed } from './hasAlreadyPlayed.js';
import { disableMyCards } from './disableMyCards.js';
import { notifyAndEnableMyTurn } from './notifyAndEnableMyTurn.js';
import { getCallerTag } from '../callerTag.js';

export function initializeMyCards() {
  if (!isBrowser()) return;
  console.log(getCallerTag());

  // Esci se la mano è vuota
  if (isHandEmpty()) return;

  // Seleziona gli elementi delle carte
  const myCards = Array.from(getMyCardElements());
  if (myCards.length === 0) return;

  // Aggiungi classi, attributi e listener
  setupCardElements(myCards);

  // Se non è il mio turno o ho già giocato → disabilita tutte le carte
  if (!state.isMyTurn || hasAlreadyPlayed()) {
    disableMyCards();
  } else {
    // È il mio turno e non ho ancora giocato → notifica e abilita
    notifyAndEnableMyTurn();
  }
}

if (typeof window !== 'undefined') window.initializeMyCards = initializeMyCards;
