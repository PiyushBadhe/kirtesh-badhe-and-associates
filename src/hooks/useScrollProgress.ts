import { useEffect, useRef, type RefObject } from 'react';

/** Drives a scaleX 0..1 animation from the page scroll position (no inline styles). */
export function useScrollProgress<T extends HTMLElement>(): RefObject<T> {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) {
      return undefined;
    }
    const anim = el.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 1, fill: 'both' });
    anim.pause();
    const update = (): void => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      anim.currentTime = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      anim.cancel();
    };
  }, []);
  return ref;
}
