import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export function useScrollMotion(root: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const context = gsap.context(() => {
        gsap.from('.hero-copy > *', { y: 18, opacity: .45, duration: .75, stagger: .1, ease: 'power2.out' });
        gsap.utils.toArray<HTMLElement>('.case-card').forEach(card => {
          gsap.from(card, { y: 32, opacity: .6, duration: .8, immediateRender: false, scrollTrigger: { trigger: card, start: 'top 94%', once: true } });
        });
      }, root);
      return () => context.revert();
    });
    return () => media.revert();
  }, [root]);
}
