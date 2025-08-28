// ui-utils/showDetailsAfterDelay.js
"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { showDetailsWindow } from './showDetailsWindow.js';

export function showDetailsAfterDelay(delayMs = 1000) {
  if (!isBrowser()) return;

  setTimeout(() => {
    if (state.isDetailsWindowShown) return;

      showDetailsWindow();

    state.isDetailsWindowShown = true;
  }, delayMs);
}

if (typeof window !== 'undefined') window.showDetailsAfterDelay = showDetailsAfterDelay;
