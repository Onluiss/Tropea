// timer/resetTimers.js
"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { updatePlaceholderBars } from '../placeholders/updatePlaceholderBars.js';
import { getCallerTag } from '../callerTag.js';

export function resetTimers() {
  if (!isBrowser()) return;
  console.log(getCallerTag());
  // reset dell’interval
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
  state.turnTimer = "off";
  updatePlaceholderBars();
}

if (typeof window !== 'undefined') window.resetTimers = resetTimers;