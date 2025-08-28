// utils/publish.js
"use strict";

import { isBrowser } from './isBrowser.js';

export function publish(channel, name, data = {}) {
  if (!isBrowser()) return;

  if (!channel) return;
  channel.publish(name, data);
}

if (typeof window !== 'undefined') window.publish = publish;
