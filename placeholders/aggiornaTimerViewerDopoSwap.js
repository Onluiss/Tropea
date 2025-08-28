// placeholders/aggiornaTimerViewerDopoSwap.js
"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { updatePlaceholderBars } from './updatePlaceholderBars.js';

export function aggiornaTimerViewerDopoSwap() {
  if (!isBrowser()) return;

  // SOLO per viewer con forcedSwap!
  if (state.userRole === 'viewer' && state.viewerForcedSwap) {
    // Determina quale ruolo è posizionato in basso dopo lo swap
    const bottomRole = state.placeholdersSwapped ? 'player' : 'creator';
    // Se chi ha il turno corrisponde al ruolo in basso, il timer va in basso,
    // altrimenti va in alto
    state.turnTimer = (state.currentTurn === bottomRole) ? 'bottom' : 'top';
    updatePlaceholderBars();
  }
}

if (typeof window !== 'undefined') window.aggiornaTimerViewerDopoSwap = aggiornaTimerViewerDopoSwap;