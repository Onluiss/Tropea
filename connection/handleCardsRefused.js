"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { showAlert } from '../chat/showAlert.js';

export function handleCardsRefused(message) {
  if (!isBrowser()) return;
  if (message.data.requester === state.userName) {
    showAlert('custom-alert');
  }
}

if (typeof window !== 'undefined') window.handleCardsRefused = handleCardsRefused;