// utils/getViewerCardTransform.js
"use strict";

import { isBrowser } from './isBrowser.js';

export function getViewerCardTransform(role, placeholdersSwapped) {
  if (!isBrowser()) return;
  
  const yOffset = role === "creator"
    ? (placeholdersSwapped ? "-86%" : "-64%")
    : (placeholdersSwapped ? "-64%" : "-86%");
  return `translate(-150%, ${yOffset}) translate3d(493.601px, 368.226px, 0px) scale(0.2114) rotate(6deg)`;
}

if (typeof window !== 'undefined') window.getViewerCardTransform = getViewerCardTransform;
