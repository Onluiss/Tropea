// utils/clearBusy.js
"use strict";

import { isBrowser } from './isBrowser.js';
import { state } from '../state.js';
import { publishGameState } from './publishGameState.js';

export function clearBusy(overrides = {}) {
  if (!isBrowser()) return;
  
  state.isBusy = false;
  publishGameState({ isBusy: false, ...overrides });
}

if (typeof window !== 'undefined') window.clearBusy = clearBusy;
