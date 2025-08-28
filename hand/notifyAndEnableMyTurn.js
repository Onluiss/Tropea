"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { playSafe } from '../utils/playSafe.js';
import { state } from '../state.js';
import { enableMyCards } from './enableMyCards.js';

export function notifyAndEnableMyTurn() {
  if (!isBrowser()) return;

  setTimeout(() => {
    playSafe(state.myTurnAudio)
      .finally(() => {
        enableMyCards();
        document.body.classList.add('my-turn-active');
      });
  }, 300);
}

if (typeof window !== 'undefined') window.notifyAndEnableMyTurn = notifyAndEnableMyTurn;
