import { useEffect, useRef, type ReactNode } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollProps {
  children: ReactNode;
  scrollProgressRef: React.MutableRefObject<number>;
  enabled?: boolean;
}

export function SmoothScroll({ children, scrollProgressRef, enabled = true }: SmoothScrollProps) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      scrollProgressRef.current = 0;
      return;
    }

    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.075,
      duration: 1.35,
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });

    const onLenisScroll = ({ progress }: { progress: number }) => {
      scrollProgressRef.current = progress;
      ScrollTrigger.update();
    };

    lenis.on('scroll', onLenisScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const win = window as unknown as { __lenis?: Lenis };
    win.__lenis = lenis;
    lenisRef.current = lenis;
    if (!enabled) {
      lenis.stop();
    }

    return () => {
      gsap.ticker.remove(tick);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
      delete win.__lenis;
    };
  }, [scrollProgressRef]);

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    if (!enabled) {
      window.scrollTo(0, 0);
      html.style.overflow = 'hidden';
      body.style.overflow = 'hidden';
      lenisRef.current?.stop();
    } else {
      html.style.overflow = '';
      body.style.overflow = '';
      lenisRef.current?.start();
    }
  }, [enabled]);

  return <>{children}</>;
}
