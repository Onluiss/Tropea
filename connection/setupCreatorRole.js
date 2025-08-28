// connection/setupCreatorRole.js
"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { sub } from '../utils/sub.js';
import { handleCreatorHand } from './handleCreatorHand.js';
import { handleRequestCardsCreator } from './handleRequestCardsCreator.js';

export function setupCreatorRole() {
  if (!isBrowser()) return;

  if (!state.creatorHandSubscribed) {
    sub(state.ablyChannel, 'creator-hand', handleCreatorHand);
    state.creatorHandSubscribed = true;
  }

  if (!state.requestCardsSubscribedCreator) {
    sub(state.ablyChannel, 'request-cards', handleRequestCardsCreator);
    state.requestCardsSubscribedCreator = true;
  }
}

if (typeof window !== 'undefined') window.setupCreatorRole = setupCreatorRole;