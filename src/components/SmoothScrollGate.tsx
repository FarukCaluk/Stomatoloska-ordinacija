'use client';

import dynamic from 'next/dynamic';
import { useSyncExternalStore } from 'react';

const SmoothScroll = dynamic(() => import('./SmoothScroll').then((m) => m.SmoothScroll), { ssr: false });

// Smooth wheel scrolling only matters with a mouse; phones and tablets scroll natively,
// so they never download Lenis.
const WANTS_SMOOTH = '(min-width: 1024px) and (any-pointer: fine)';

const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(WANTS_SMOOTH);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};

export function SmoothScrollGate() {
  const on = useSyncExternalStore(subscribe, () => window.matchMedia(WANTS_SMOOTH).matches, () => false);
  return on ? <SmoothScroll /> : null;
}
