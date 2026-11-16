import type { ReactNode } from 'react';
import { Lines } from './Lines';

/** Opening block of every inner page: giant title and a short lead, centred. */
export function PageHero({ title, lead, narrow = false }: { title: ReactNode[]; lead: ReactNode; narrow?: boolean }) {
  return (
    <header className="shell pb-[clamp(3rem,7vw,6rem)] pt-[clamp(8rem,16vw,13rem)] text-center">
      <h1
        className={`type-display lines-hero text-[clamp(2.25rem,10vw,13rem)] ${narrow ? '[font-stretch:100%] lg:[font-stretch:100%]' : ''}`}
      >
        <Lines lines={title} />
      </h1>
      <div className="mt-10 border-t border-line pt-8">
        <p className="hero-fade mx-auto max-w-[52ch] text-lg text-muted lg:text-xl">{lead}</p>
      </div>
    </header>
  );
}
