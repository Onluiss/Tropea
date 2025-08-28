"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { resetTimers } from '../timer/resetTimers.js';
import { updatePlaceholderBars } from '../placeholders/updatePlaceholderBars.js';
import { publishGameState } from '../utils/publishGameState.js';
import { getCallerTag } from '../callerTag.js';

export function enableMyCards() {
  if (!isBrowser()) return;
  console.log(getCallerTag());

  document.querySelectorAll('.my-card').forEach(c => {
    c.style.pointerEvents = 'auto';
    c.classList.remove('card-disabled');
  });
  state.cardAlreadyClicked = false;
  resetTimers();
  // All’inizio del mio turno, timer in basso
  state.turnTimer = 'bottom';

  updatePlaceholderBars();
  publishGameState();
}

if (typeof window !== 'undefined') window.enableMyCards = enableMyCards;
