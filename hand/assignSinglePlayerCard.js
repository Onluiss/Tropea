// hand/assignSinglePlayerCard.js
"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { assignSingleCard } from './assignSingleCard.js';
import { getCallerTag } from '../callerTag.js';

export async function assignSinglePlayerCard(animate = true) {
  if (!isBrowser()) return;
  console.log(getCallerTag());

  await assignSingleCard('player', animate);
}

if (typeof window !== 'undefined') window.assignSinglePlayerCard = assignSinglePlayerCard;