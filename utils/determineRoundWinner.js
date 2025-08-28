// utils/determineRoundWinner.js
"use strict";

import { isBrowser } from './isBrowser.js';
import { cardValues } from '../constants/cardValues.js';

export function determineRoundWinner(card1, card2, briscolaSuit, leader) {
  if (!isBrowser()) return;

  const suit1 = card1.split('-')[1]?.charAt(0) || '';
  const suit2 = card2.split('-')[1]?.charAt(0) || '';
  const value1 = cardValues[card1];
  const value2 = cardValues[card2];

  const card1IsTrump = (suit1 === briscolaSuit);
  const card2IsTrump = (suit2 === briscolaSuit);

  if (card1IsTrump && !card2IsTrump) return leader;
  if (card2IsTrump && !card1IsTrump) return (leader === 'creator' ? 'player' : 'creator');
  if (card1IsTrump && card2IsTrump) {
    if (value1 === value2) return leader;
    return (value1 > value2)
      ? leader
      : (leader === 'creator' ? 'player' : 'creator');
  }
  if (suit2 !== suit1) return leader;
  if (value1 === value2) return leader;
  return (value1 > value2)
    ? leader
    : (leader === 'creator' ? 'player' : 'creator');
}

if (typeof window !== 'undefined') window.determineRoundWinner = determineRoundWinner;
