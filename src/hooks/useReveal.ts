import { useEffect, useRef, type RefObject } from 'react';
import { prefersReducedMotion, RISE } from '../lib/motion';

/** Rises the element in once, when it first scrolls into view. No effect under reduced motion. */
export function useReveal<T extends HTMLElement>(): RefObject<T> {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !('IntersectionObserver' in window)) {
      return undefined;
    }
    const anim = el.animate(RISE, { duration: 600, fill: 'both', easing: 'cubic-bezier(.2,.7,.2,1)' });
    anim.pause();
    anim.currentTime = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          anim.play();
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      anim.cancel();
    };
  }, []);
  return ref;
}
