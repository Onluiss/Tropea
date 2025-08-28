"use strict";

import { isBrowser } from '../utils/isBrowser.js';

export function handleDetailsClosed() {
  if (!isBrowser()) return;

  const w = document.getElementById('details-window');
  if (w) w.remove();
}

if (typeof window !== 'undefined') window.handleDetailsClosed = handleDetailsClosed;