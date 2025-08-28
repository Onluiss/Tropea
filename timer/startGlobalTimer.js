// timer/startGlobalTimer.js
"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { publishGameState } from '../utils/publishGameState.js';

export function startGlobalTimer() {
  if (!isBrowser()) return;

  // solo il creator può avviare il timer, e solo se non è già partito
  if (
    state.userRole !== 'creator' ||
    state.turnTimer === 'off'   ||
    state.timerInterval
  ) return;

  let countdown = 45;

  const tick = () => {
    state.ablyChannel.publish("timer-tick", {
      remaining: countdown,
      finished:  countdown <= 0
    });

    if (countdown <= 0) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
      state.turnTimer     = "off";
      publishGameState();
      return;
    }
    countdown--;
  };

  tick();
  state.timerInterval = setInterval(tick, 1000);
}

if (typeof window !== 'undefined') window.startGlobalTimer = startGlobalTimer;
