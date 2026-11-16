'use client';

import 'lenis/dist/lenis.css';
import { ReactLenis, useLenis, type LenisRef } from 'lenis/react';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { smooth } from '@/lib/smooth';

export function SmoothScroll() {
  const ref = useRef<LenisRef>(null);
  const pathname = usePathname();
  const [reduce] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  // One clock for Lenis and GSAP, so pinned/scrubbed sections never lag the scroll.
  useEffect(() => {
    smooth.lenis = ref.current?.lenis ?? null;
    const update = (time: number) => ref.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(update);
      smooth.lenis = null;
    };
  }, []);

  useLenis(ScrollTrigger.update);

  // New page: jump to the top (or to the #anchor), then let ScrollTrigger re-measure.
  // Skipped on first load: the browser starts at the top and ScrollTrigger measures on load itself.
  const firstLoad = useRef(true);
  useEffect(() => {
    if (firstLoad.current) {
      firstLoad.current = false;
      return;
    }
    const lenis = ref.current?.lenis;
    const hash = window.location.hash;
    if (hash && document.querySelector(hash)) lenis?.scrollTo(hash, { immediate: true, offset: -96 });
    else lenis?.scrollTo(0, { immediate: true, force: true });
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return <ReactLenis root ref={ref} options={{ autoRaf: false, lerp: 0.11, smoothWheel: !reduce, anchors: true }} />;
}
