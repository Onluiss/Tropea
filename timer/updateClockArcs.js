// timer/updateClockArcs.js
"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { updateArc } from './updateArc.js';

export function updateClockArcs() {
  if (!isBrowser()) return;   // guardia SSR

  document.querySelectorAll(".clock-arc").forEach(a => updateArc(a, 45 / 60));
}

if (typeof window !== 'undefined') window.updateClockArcs = updateClockArcs;