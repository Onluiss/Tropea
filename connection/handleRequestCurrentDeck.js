"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { respondToViewerRequest } from './respondToViewerRequest.js';

const respondedTo = new Set();

export function handleRequestCurrentDeck(msg) {
  if (!isBrowser()) return;

  const r = msg?.data?.requester;
  if (!r) return;
  if (respondedTo.has(r)) return;

  if (state.isBusy) {
    if (!state.pendingRequests.some(m => m?.data?.requester === r)) {
      state.pendingRequests.push(msg);
      respondedTo.add(r);
    }
  } else {
    respondToViewerRequest(msg);
    respondedTo.add(r);
  }
}

if (typeof window !== 'undefined') window.handleRequestCurrentDeck = handleRequestCurrentDeck;