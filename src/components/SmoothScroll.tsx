import { useEffect, type ReactNode } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollProps {
  children: ReactNode;
  scrollProgressRef: React.MutableRefObject<number>;
}

export function SmoothScroll({ children, scrollProgressRef }: SmoothScrollProps) {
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

    return () => {
      gsap.ticker.remove(tick);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
      delete win.__lenis;
    };
  }, [scrollProgressRef]);

  return <>{children}</>;
}
