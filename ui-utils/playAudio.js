// ui-utils/playAudio.js
"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { playSafe } from '../utils/playSafe.js';

export function playAudio(audio, options = { reset: false }) {
  if (!isBrowser()) return;

  playSafe(audio, options).catch(err =>
    console.error("Audio playback error:", err)
  );
}

if (typeof window !== 'undefined') window.playAudio = playAudio;
