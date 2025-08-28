// deck/initializeDeckForRole.js
"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { prepareDeck } from './prepareDeck.js';
import { playAudioAndStartAnimations } from '../connection/playAudioAndStartAnimations.js';
import { getCallerTag } from '../callerTag.js';

export function initializeDeckForRole() {
  if (!isBrowser()) return;
  console.log(getCallerTag());

  const root = document.getElementById('game-board');
  if (!root) return;

  // Idempotenza: non ricreare mazzo se già presente
  if (!root.querySelector('.deck-card')) {
    prepareDeck();
    playAudioAndStartAnimations();
  }
}

// Esposizione globale per browser
if (typeof window !== 'undefined') window.initializeDeckForRole = initializeDeckForRole;