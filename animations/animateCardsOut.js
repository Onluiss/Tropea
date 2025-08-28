"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { resetPlayedSlot } from '../utils/resetPlayedSlot.js';
import { state } from '../state.js';

export function animateCardsOut(playedCardElements, translateDirection, callback) {
  if (!isBrowser()) return;

  // protezione SSR/Node: esegui comunque il callback e restituisci una Promise risolta
  if (!isBrowser() || !playedCardElements || playedCardElements.length === 0) {
    if (callback) callback();
    return Promise.resolve();
  }

  let completed = 0;
  const total   = playedCardElements.length;

  return new Promise(resolve => {
    playedCardElements.forEach(cardEl => {
      // forza reflow
      // eslint-disable-next-line no-unused-expressions
      cardEl.offsetWidth;

      cardEl.style.zIndex     = '1000';
      cardEl.style.transition = 'transform 1s ease-in-out';

      const style = window.getComputedStyle(cardEl);
      const currentTransform = style.transform === 'none' ? '' : style.transform;
      cardEl.style.transform = currentTransform + translateDirection;

      cardEl.addEventListener('transitionend', function onEnd() {
        cardEl.removeEventListener('transitionend', onEnd);
        cardEl.style.zIndex = '';
        completed++;

        if (completed === total) {
          // reset delle carte giocate (ma non per lo spettatore)
          playedCardElements.forEach(slot => {
            resetPlayedSlot(slot, { keepVisible: state.userRole === 'viewer' });
          });

          if (callback) callback();
          resolve();
        }
      });
    });
  });
}

if (typeof window !== 'undefined') {
  window.animateCardsOut = animateCardsOut;
}