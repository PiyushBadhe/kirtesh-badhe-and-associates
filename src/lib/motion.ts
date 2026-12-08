const EASE = 'cubic-bezier(.2,.7,.2,1)';

export const RISE: Keyframe[] = [
  { opacity: 0, transform: 'translateY(16px)' },
  { opacity: 1, transform: 'none' },
];

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function animateEl(
  el: Element | null | undefined,
  keyframes: Keyframe[],
  options: KeyframeAnimationOptions,
): Animation | undefined {
  if (!el || prefersReducedMotion()) {
    return undefined;
  }
  return el.animate(keyframes, { fill: 'both', easing: EASE, ...options });
}
