import { ArrowRight } from 'lucide-react';
import { BackgroundWordmark } from './BackgroundWordmark';
import type { RoutePath } from './Navbar';
import { CornerFlag, PitchSurface } from './Pitch';

export function NotFoundPage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  return (
    <section className="wordmark-on-dark relative isolate flex min-h-[calc(100svh-5rem)] items-center overflow-hidden py-16 text-[#F3FBE6]">
      <div className="absolute inset-0 -z-20">
        <PitchSurface tone="forest" />
      </div>
      <BackgroundWordmark variant="grass" />
      <div className="mx-auto flex w-full max-w-5xl flex-col-reverse items-center gap-10 px-6 text-center sm:flex-row sm:justify-between sm:text-left lg:px-8">
        <div>
          <p className="mb-5 flex items-center justify-center gap-3 font-mono text-xs font-medium uppercase tracking-widest text-[#C7E9A5] sm:justify-start">
            <span className="h-6 w-4 rotate-6 rounded-[3px] bg-[#F2C230]" aria-hidden="true" />
            Error 404 · Page not found
          </p>
          <h1 className="font-display mb-4 text-6xl font-semibold tracking-[-0.03em] sm:text-7xl lg:text-8xl">
            Offside!
          </h1>
          <p className="mb-8 max-w-md text-[17px] leading-relaxed text-[#E4F3D2]">
            This page doesn&apos;t exist, or it has moved. Head back to the home page and play on from there.
          </p>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="group inline-flex items-center gap-3 rounded-full bg-[#8FCF6A] px-6 py-3 font-sans text-sm font-bold text-[#1B3B1A] transition-colors duration-200 hover:bg-[#C7E9A5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3FBE6]"
          >
            Back to Home
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </a>
        </div>
        <CornerFlag />
      </div>
    </section>
  );
}
