"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { getParticipants } from '../connection/getParticipants.js';
import { buildViewerPlaceholders } from './buildViewerPlaceholders.js';
import { buildUserPlaceholders } from './buildUserPlaceholders.js';
import { getTimerContent } from './getTimerContent.js';
import { applyPlaceholders } from './applyPlaceholders.js';
import { updateClockArcs } from '../timer/updateClockArcs.js';
import { startGlobalTimer } from '../timer/startGlobalTimer.js';

export function updatePlaceholderBars() {
  if (!isBrowser()) return;

  if (state.isBusy || state.isUpdatingPlaceholderBars) return;

  state.isUpdatingPlaceholderBars = true;
  state.ablyChannel.presence.get((err, members) => {
    state.isUpdatingPlaceholderBars = false;
    if (err) return;                         // in caso di errore ci penserà l’evento presence

    const participants = getParticipants(members);
    let placeholders;

    /* ── costruisci la barra in base al ruolo ─────────────────────────── */
    if (state.userRole === 'viewer') {
      placeholders = buildViewerPlaceholders(participants);
    } else {
      placeholders = buildUserPlaceholders(participants);

      // timer svg/numeri solo per chi gioca
      if (state.turnTimer === 'bottom') {
        placeholders.bottomHtml = getTimerContent(
          state.userRole === 'creator' ? participants.creatorNum : participants.playerNum,
          state.userRole === 'creator' ? participants.creatorName : participants.playerName
        );
      } else if (state.turnTimer === 'top') {
        placeholders.topHtml = getTimerContent(
          state.userRole === 'creator' ? participants.playerNum : participants.creatorNum,
          state.userRole === 'creator' ? participants.playerName : participants.creatorName
        );
      }
    }

    /* ── applica alla UI ──────────────────────────────────────────────── */
    applyPlaceholders(placeholders);
    
    if (state.turnTimer === 'top' || state.turnTimer === 'bottom') {
        updateClockArcs();
        startGlobalTimer();
    }
  });
}

if (typeof window !== 'undefined') window.updatePlaceholderBars = updatePlaceholderBars;
