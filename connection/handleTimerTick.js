"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { playSafe } from '../utils/playSafe.js';
import { finalSound } from '../constants/finalSound.js';
import { autoPlayCard } from '../deck/autoPlayCard.js';
import { updatePlaceholderBars } from '../placeholders/updatePlaceholderBars.js';
import { countdownSound } from '../constants/countdownSound.js';
import { updateArc } from '../timer/updateArc.js';

export function handleTimerTick(message) {
  if (!isBrowser()) return;

  const { remaining = 0, finished = false } = message.data || {};
  const totalArc = 60;

  if (finished) {
    document.querySelectorAll('.clock-tm').forEach(t => {
      t.textContent = '';
      t.classList.remove('big-count');
      t.style.display = 'none';
    });
    document.querySelectorAll('.clock-arc').forEach(a => {
      a.style.display = 'none';
    });

    playSafe(finalSound, { reset: false })
      .finally(() => {
        if (state.isMyTurn && !state.cardAlreadyClicked) {
          setTimeout(autoPlayCard, 1000);
        }
      });

    state.turnTimer = 'off';
    updatePlaceholderBars();

    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
    return;
  }

  document.querySelectorAll('.clock-tm').forEach(t => {
    t.style.display = '';
    if (remaining > 0 && remaining <= 3) {
      t.textContent = remaining;
      t.classList.add('big-count');
      playSafe(countdownSound);
    } else {
      t.textContent = '';
      t.classList.remove('big-count');
    }
  });

  document.querySelectorAll('.clock-arc').forEach(a => {
    a.style.display = '';
    const frac = Math.max(0, remaining / totalArc);
    updateArc(a, frac);
  });
}

if (typeof window !== 'undefined') window.handleTimerTick = handleTimerTick;
