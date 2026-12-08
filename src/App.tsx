import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AuroraWebGL } from './components/ui/AuroraWebGL';
import { ClickSpark } from './components/ui/ClickSpark';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PinnedSystems } from './components/PinnedSystems';
import { CapabilitiesMatrix } from './components/CapabilitiesMatrix';
import { ArchiveSection } from './components/ArchiveSection';
import { MilestonesSection } from './components/MilestonesSection';
import { ContactFooter } from './components/ContactFooter';
import { CommandPalette } from './components/CommandPalette';

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = ['hero', 'systems', 'capabilities', 'archive', 'milestones', 'contact'];

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = window.localStorage.getItem('portfolio-theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [bootReady, setBootReady] = useState<boolean>(reducedMotion);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');

  const lenisRef = useRef<Lenis | null>(null);
  const scrollProgressRef = useRef<number>(0);

  // Sync Tailwind 'dark' class, mobile theme-color meta, and localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#090b0e' : '#f1f1ec');
    }
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  // Sync Lenis smooth inertia scroll on desktop; keep native 120Hz touch scroll on mobile
  useEffect(() => {
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (reducedMotion || isCoarsePointer) {
      const onNativeScroll = () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.round((window.scrollY / docHeight) * 100) : 0;
        setScrollPercent(pct);
        scrollProgressRef.current = pct / 100;
      };
      onNativeScroll();
      window.addEventListener('scroll', onNativeScroll, { passive: true });
      return () => window.removeEventListener('scroll', onNativeScroll);
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', (e) => {
      ScrollTrigger.update();
      scrollProgressRef.current = e.progress || 0;
      setScrollPercent(Math.round((e.progress || 0) * 100));
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Active section intersection tracking
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px' }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Global keyboard shortcuts (Cmd/Ctrl+K)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const scrollToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleBootComplete = useCallback(() => {
    setBootReady(true);
    setTimeout(() => ScrollTrigger.refresh(), 120);
  }, []);

  return (
    <ClickSpark reducedMotion={reducedMotion}>
      <div className="relative min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] selection:bg-[#33C09E] selection:text-[#090B0E]">
        {!bootReady && (
          <Preloader onComplete={handleBootComplete} reducedMotion={reducedMotion} />
        )}

        {/* Theme-Reactive OGL GLSL Aurora + Dot Matrix */}
        <AuroraWebGL
          theme={theme}
          reducedMotion={reducedMotion}
          scrollProgressRef={scrollProgressRef}
        />

        {/* Top Bar with Dark Mode Toggle */}
        <Navbar
          scrollPercent={scrollPercent}
          activeSection={activeSection}
          theme={theme}
          reducedMotion={reducedMotion}
          onToggleTheme={toggleTheme}
          onToggleMotion={() => setReducedMotion((m) => !m)}
          onOpenPalette={() => setPaletteOpen(true)}
          onNavigate={scrollToSection}
        />

        {/* Main Content */}
        <main className="relative z-10">
          <Hero
            ready={bootReady}
            reducedMotion={reducedMotion}
            onNavigate={scrollToSection}
            onOpenTerminal={() => scrollToSection('interactive-shell')}
          />

          <PinnedSystems reducedMotion={reducedMotion} />

          <CapabilitiesMatrix reducedMotion={reducedMotion} />

          <ArchiveSection reducedMotion={reducedMotion} />

          <MilestonesSection reducedMotion={reducedMotion} />
        </main>

        <div className="relative z-10">
          <ContactFooter reducedMotion={reducedMotion} onScrollTop={scrollToTop} />
        </div>

        {/* Command Palette */}
        <CommandPalette
          open={paletteOpen}
          theme={theme}
          onClose={() => setPaletteOpen(false)}
          onNavigate={scrollToSection}
          onToggleTheme={toggleTheme}
          onToggleMotion={() => setReducedMotion((m) => !m)}
          reducedMotion={reducedMotion}
        />
      </div>
    </ClickSpark>
  );
}

export default App;
