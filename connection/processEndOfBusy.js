// /1-Tropea/connection/processEndOfBusy.js
"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { clearBusy } from '../utils/clearBusy.js';
import { updatePlaceholderBars } from '../placeholders/updatePlaceholderBars.js';
import { state } from '../state.js';
import { respondToViewerRequest } from './respondToViewerRequest.js';

export function processEndOfBusy() {
  if (!isBrowser()) return;

  // 1) Sblocco lo stato e pubblico snapshot
  clearBusy();

  // 2) Aggiorno le barre dei placeholder
  updatePlaceholderBars();

  // 3) Gestisco eventuali richieste in coda
  while (state.pendingRequests.length > 0) {
    const message = state.pendingRequests.shift();
    respondToViewerRequest(message);
  }
}

if (typeof window !== "undefined") window.processEndOfBusy = processEndOfBusy;
