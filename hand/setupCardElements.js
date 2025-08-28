"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { handleCardClick } from './handleCardClick.js';
import { getCallerTag } from '../callerTag.js';

export function setupCardElements(cards) {
  if (!isBrowser()) return;
  console.log(getCallerTag());
  cards.forEach((cardEl, idx) => {
    cardEl.classList.add('my-card');
    cardEl.dataset.cardNumber = String(idx + 1);
    cardEl.removeEventListener('click', handleCardClick);
    cardEl.addEventListener('click', handleCardClick);
  });
}

if (typeof window !== 'undefined') window.setupCardElements = setupCardElements;
