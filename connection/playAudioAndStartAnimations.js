// connection/playAudioAndStartAnimations.js
"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { connect } from './connect.js';
import { state } from '../state.js';
import { playAudio } from '../ui-utils/playAudio.js';
import { showDetailsAfterDelay } from '../ui-utils/showDetailsAfterDelay.js';
import { setupTextInput } from '../chat/setupTextInput.js';
import { setupEmojiButton } from '../chat/setupEmojiButton.js';
import { loadEmojiPicker } from '../chat/loadEmojiPicker.js';
import { setupImageErrorHandlers } from '../chat/setupImageErrorHandlers.js';

export async function playAudioAndStartAnimations() {
  if (!isBrowser()) return;

  await connect();

  if (['creator', 'player'].includes(state.userRole) && !state.gameStarted) {
    playAudio(state.audio, { reset: false });
  } else if (state.userRole !== 'creator' && state.userRole !== 'player') {
    playAudio(state.audio, { reset: false });
  }

  const delay = (state.userRole === 'viewer') ? 2000 : 1000;
  showDetailsAfterDelay(delay);

  setupTextInput('#text', 500);
  setupEmojiButton('#emoji-button');
  loadEmojiPicker('emoji-picker.html', '#emoji-picker-container');
  setupImageErrorHandlers('/carte-napoletane/asssss.png', 'Image Not Available');
}

if (typeof window !== 'undefined') window.playAudioAndStartAnimations = playAudioAndStartAnimations;
