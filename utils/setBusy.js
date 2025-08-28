// utils/setBusy.js
"use strict";

import { isBrowser } from './isBrowser.js';
import { state } from '../state.js';
import { publishGameState } from './publishGameState.js';

export function setBusy() {
  if (!isBrowser()) return;

  state.isBusy = true;
  publishGameState({ isBusy: true });
}

if (typeof window !== 'undefined') window.setBusy = setBusy;
