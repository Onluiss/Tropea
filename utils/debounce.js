// utils/debounce.js
"use strict";

import { isBrowser } from './isBrowser.js';

export const debounce = (fn, delay = 50) => {
  if (!isBrowser()) return;

  let tid = null;
  return (...args) => {
    clearTimeout(tid);
    tid = setTimeout(() => fn.apply(this, args), delay);
  };
};

if (typeof window !== 'undefined') window.debounce = debounce;
