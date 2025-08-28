// hand/assignSingleCreatorCard.js
"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { assignSingleCard } from './assignSingleCard.js';
import { getCallerTag } from '../callerTag.js';

export async function assignSingleCreatorCard(animate = true) {
  if (!isBrowser()) return;
  console.log(getCallerTag());

  await assignSingleCard('creator', animate);
}

if (typeof window !== 'undefined') window.assignSingleCreatorCard = assignSingleCreatorCard;
