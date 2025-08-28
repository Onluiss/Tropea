// utils/resetPlayedSlot.js
"use strict";

import { isBrowser } from './isBrowser.js';

export function resetPlayedSlot(slot, { keepVisible = false } = {}) {
  // protezione da SSR/Node
  if (!isBrowser()) return;

  if (!keepVisible) {
    slot.style.display    = 'none';
    slot.classList.remove('card-played', 'card-disabled');
    slot.style.transform  = '';
    slot.style.transition = '';
    const img = slot.querySelector('img');
    if (img) {
      img.src           = '';
      img.alt           = '';
      img.dataset.front = 'false';
    }
  } else {
    // per lo spettatore mantieni visibilità ma togli il "disabled"
    slot.classList.remove('card-disabled');
  }
}

if (typeof window !== 'undefined') window.resetPlayedSlot = resetPlayedSlot;
