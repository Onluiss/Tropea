"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { publish } from '../utils/publish.js';
import { state } from '../state.js';

export function handleGameStarted() {
  if (!isBrowser()) return;
  publish(state.ablyChannel, 'request-current-deck', { requester: state.userName });
}

if (typeof window !== 'undefined') window.handleGameStarted = handleGameStarted;