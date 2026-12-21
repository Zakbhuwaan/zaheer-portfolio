import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollMotion(root: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const context = gsap.context(() => {
        gsap.from('.hero-name span', {
          yPercent: 22,
          opacity: 0.35,
          duration: 1.15,
          stagger: 0.1,
          ease: 'power3.out',
        });
        gsap.from('.hero-meta, .hero-intro, .hero-bottom', {
          y: 20,
          opacity: 0.3,
          duration: 0.9,
          stagger: 0.14,
          ease: 'power2.out',
        });
        gsap.to('.reading-progress', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        });
        gsap.to('.north-art', {
          rotation: 36,
          y: 70,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        });
        gsap.utils.toArray<HTMLElement>('.reveal').forEach((element) => {
          gsap.from(element, {
            y: 34,
            opacity: 0.25,
            duration: 0.8,
            ease: 'power2.out',
            immediateRender: false,
            scrollTrigger: { trigger: element, start: 'top 92%', once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((element) => {
          gsap.from(element.children, {
            y: 26,
            opacity: 0.3,
            duration: 0.7,
            stagger: 0.09,
            ease: 'power2.out',
            immediateRender: false,
            scrollTrigger: { trigger: element, start: 'top 92%', once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>('.chapter-rule').forEach((element) => {
          gsap.from(element, {
            scaleX: 0.15,
            transformOrigin: 'left',
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
              trigger: element,
              start: 'top bottom',
              end: 'top 45%',
              scrub: 0.6,
            },
          });
        });
        gsap.utils.toArray<HTMLElement>('.chapter-word').forEach((element) => {
          gsap.fromTo(
            element,
            { xPercent: -4 },
            {
              xPercent: 4,
              ease: 'none',
              scrollTrigger: {
                trigger: element.parentElement,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            },
          );
        });
      }, root);
      return () => context.revert();
    });
    const refresh = () => ScrollTrigger.refresh();
    let active = true;
    void document.fonts.ready.then(() => {
      if (active) refresh();
    });
    window.addEventListener('load', refresh);
    return () => {
      active = false;
      window.removeEventListener('load', refresh);
      media.revert();
    };
  }, [root]);
}
