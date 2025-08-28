"use strict";

import { isBrowser } from './isBrowser.js';

export function sub(channel, name, cb) {
  if (!isBrowser()) return;
  
  if (!channel) return () => {};
  channel.subscribe(name, cb);
  return () => channel.unsubscribe(name, cb);
}

if (typeof window !== 'undefined') window.sub = sub;
