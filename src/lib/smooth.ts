import type Lenis from 'lenis';

// The smooth-scroll instance, set only on computers with a mouse (see SmoothScrollGate).
// A type-only import, so pages that never load Lenis don't ship it.
export const smooth: { lenis: Lenis | null } = { lenis: null };
