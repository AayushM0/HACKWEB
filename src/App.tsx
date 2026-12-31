import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { Navbar, type RoutePath } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { AboutPillars } from './components/AboutPillars';
import { TrackRecord } from './components/TrackRecord';
import { SponsorsPage } from './components/SponsorsPage';
import { Sponsorship } from './components/Sponsorship';
import { RegisterPage } from './components/RegisterPage';
import { Footer } from './components/ContactFooter';
import { ContactPage } from './components/ContactPage';
import { TeamPage } from './components/TeamPage';
import { NotFoundPage } from './components/NotFoundPage';

const VALID_PATHS: RoutePath[] = [
  '/',
  '/about',
  '/track-record',
  '/sponsors',
  '/sponsor-us',
  '/register',
  '/team',
  '/contact',
];

const PAGE_TITLES: Record<RoutePath, string> = {
  '/': 'Hack-O-Vation 2027',
  '/about': 'About | Hack-O-Vation 2027',
  '/track-record': 'Hack-O-Vation 1.0',
  '/sponsors': 'Sponsors | Hack-O-Vation 2027',
  '/sponsor-us': 'Sponsor Us | Hack-O-Vation 2027',
  '/register': 'Register | Hack-O-Vation 2027',
  '/team': 'Our Team | Hack-O-Vation 2027',
  '/contact': 'Contact | Hack-O-Vation 2027',
};

/** Space kept above a section heading: the 80px navbar and a little air */
const HEADING_OFFSET = 80 + 28;

/** The matching page, or null for an unknown URL. A trailing slash is ignored. */
function matchPath(pathname: string): RoutePath | null {
  const path = pathname.replace(/\/+$/, '') || '/';
  return VALID_PATHS.find((valid) => valid === path) ?? null;
}

export function App() {
  const [currentPath, setCurrentPath] = useState<RoutePath | null>(() =>
    matchPath(window.location.pathname)
  );
  // The #section to show. Every visit is a new object, so repeating a link works too.
  const [landing, setLanding] = useState(() => ({ section: window.location.hash.slice(1), smooth: false }));
  const mainRef = useRef<HTMLElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scrolling (disabled when user prefers reduced motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Recalculate Lenis bounds and sync dynamic <title> tag per route
  useEffect(() => {
    document.title = currentPath ? PAGE_TITLES[currentPath] : 'Page Not Found | Hack-O-Vation 2027';
    lenisRef.current?.resize();
  }, [currentPath]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(matchPath(window.location.pathname));
      setLanding({ section: window.location.hash.slice(1), smooth: false });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Runs after the page has rendered, so the section exists and can be measured
  useEffect(() => {
    const { section, smooth } = landing;
    const heading = section ? document.getElementById(section)?.querySelector<HTMLElement>('h2, h3') : null;
    if (!heading) return;

    const scrollToHeading = (animate: boolean) => {
      // offsetTop ignores transforms, so a heading that is still fading in is measured where it will rest
      let top = -HEADING_OFFSET;
      for (let el: HTMLElement | null = heading; el; el = el.offsetParent as HTMLElement | null) top += el.offsetTop;
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.resize();
        lenis.scrollTo(top, { immediate: !animate });
      } else {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top, behavior: animate && !reduced ? 'smooth' : 'instant' });
      }
    };

    heading.focus({ preventScroll: true });
    scrollToHeading(smooth);
    if (smooth) return;

    // Late fonts, and the browser's own jump to the #section or an old position, can still move the page.
    // Correct for them until the visitor takes over.
    const visitor = new AbortController();
    const settle = () => {
      if (!visitor.signal.aborted) scrollToHeading(false);
    };
    for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown']) {
      window.addEventListener(type, () => visitor.abort(), { passive: true, signal: visitor.signal });
    }
    window.addEventListener('load', () => requestAnimationFrame(settle), { signal: visitor.signal });
    window.addEventListener('scroll', settle, { signal: AbortSignal.any([visitor.signal, AbortSignal.timeout(1500)]) });
    document.fonts.ready.then(settle);
    return () => visitor.abort();
  }, [landing]);

  const navigate = useCallback(
    (path: RoutePath, section = '') => {
      const url = section ? `${path}#${section}` : path;

      if (path === currentPath) {
        const { hash } = window.location;
        if (!section && !hash) return;
        if (hash !== (section && `#${section}`)) window.history.pushState({}, '', url);
        setLanding({ section, smooth: true });
        // The plain link of a page that is showing a section goes back to its top
        if (!section) {
          if (lenisRef.current) lenisRef.current.scrollTo(0);
          else window.scrollTo({ top: 0, behavior: 'instant' });
        }
        return;
      }

      const update = () => {
        window.history.pushState({}, '', url);
        setCurrentPath(path);
        setLanding({ section, smooth: false });
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0, { immediate: true });
        } else {
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        }
      };

      if (document.startViewTransition) {
        const transition = document.startViewTransition(update);
        transition.finished.finally(() => {
          if (!section) mainRef.current?.focus({ preventScroll: true });
        });
      } else {
        update();
        if (!section) mainRef.current?.focus({ preventScroll: true });
      }
    },
    [currentPath]
  );

  // IntersectionObserver fallback for scroll-driven card reveals
  useEffect(() => {
    const supportsScrollTimeline = CSS.supports(
      '(animation-timeline: view()) and (animation-range: entry)'
    );
    const prefersNoMotion = window.matchMedia(
      '(prefers-reduced-motion: no-preference)'
    ).matches;

    if (supportsScrollTimeline || !prefersNoMotion) {
      return;
    }

    const cards = document.querySelectorAll<HTMLElement>('.reveal-card');
    cards.forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(16px)';
      el.style.transition = 'opacity 0.45s ease-out, transform 0.45s ease-out';
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            target.style.opacity = '1';
            target.style.transform = 'translateY(0)';
            observer.unobserve(target);
          }
        }
      },
      { threshold: 0.1 }
    );

    cards.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [currentPath]);

  return (
    <div className="flex min-h-screen flex-col bg-[#FBFDF8] text-[#1B3B1A]">
      <Navbar currentPath={currentPath} onNavigate={navigate} />
      <main ref={mainRef} tabIndex={-1} className="page-shell flex-1 outline-none">
        <div key={currentPath} className={!document.startViewTransition ? 'route-enter' : ''}>
          {currentPath === '/' && <HomePage onNavigate={navigate} />}
          {currentPath === '/about' && <AboutPillars onNavigate={navigate} />}
          {currentPath === '/track-record' && <TrackRecord onNavigate={navigate} />}
          {currentPath === '/sponsors' && <SponsorsPage onNavigate={navigate} />}
          {currentPath === '/sponsor-us' && <Sponsorship />}
          {currentPath === '/register' && <RegisterPage />}
          {currentPath === '/team' && <TeamPage onNavigate={navigate} />}
          {currentPath === '/contact' && <ContactPage />}
          {currentPath === null && <NotFoundPage onNavigate={navigate} />}
        </div>
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}

export default App;
