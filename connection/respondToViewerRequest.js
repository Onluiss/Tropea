// connection/respondToViewerRequest.js
"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { publish } from '../utils/publish.js';
import { publishDeckState } from '../deck/publishDeckState.js';

const snapshotSentTo = new Set();

export function respondToViewerRequest(message) {
  if (!isBrowser()) return;

  const requester = message?.data?.requester;
  if (!requester) return;

  if (snapshotSentTo.has(requester)) return;
  snapshotSentTo.add(requester);

  state.ablyChannel.presence.get((err, members) => {
    if (err) return;

    const roles   = ['player', 'creator'];
    const creator = members.find(m => m.data?.role?.toLowerCase() === 'creator');
    state.roleToClientId.creator = creator?.clientId || null;
    state.roleToClientId.players = members
      .filter(m => m !== creator && roles.includes(m.data?.role?.toLowerCase()))
      .map(m => m.clientId);

    if (state.gameStarted && window.gameStateMessage) {
      publish(state.ablyChannel, 'game-state', window.gameStateMessage.data);
    } else if (state.briscolaImage && state.shuffledCards) {
      publishDeckState();
    }
  });
}

if (typeof window !== 'undefined') window.respondToViewerRequest = respondToViewerRequest;
