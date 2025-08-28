"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { resetTimers } from '../timer/resetTimers.js';
import { state } from '../state.js';
import { updatePlaceholderBars } from '../placeholders/updatePlaceholderBars.js';
import { publishGameState } from '../utils/publishGameState.js';
import { getCallerTag } from '../callerTag.js';

export function disableMyCards() {
  if (!isBrowser()) return;
  console.log(getCallerTag());

  /* Disabilita le mie carte */
  document.querySelectorAll('.my-card').forEach(card => {
    card.style.pointerEvents = 'none';
    card.classList.add('card-disabled');
  });

  /* Ferma eventuali timer locali */
  resetTimers();

  // Fine del mio turno, timer in alto
  state.turnTimer = 'top';

  updatePlaceholderBars();
  publishGameState();
}

if (typeof window !== 'undefined') window.disableMyCards = disableMyCards;
