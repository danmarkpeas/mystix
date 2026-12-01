import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Sets up scroll-triggered reveal animations matching Big Stars' Webflow IX3
 * [anim-title-splide-up], [anim-splide-up], [anim-splide-up-mask], and footer reveals.
 */
export function initScrollReveals(root: HTMLElement | Document = document): () => void {
  const ctx = gsap.context(() => {
    // [anim-title-splide-up]
    root.querySelectorAll<HTMLElement>('[anim-title-splide-up]').forEach((el) => {
      try {
        const split = SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          linesClass: 'title-line',
        });
        gsap.from(split.lines, {
          y: '110%',
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      } catch {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      }
    });

    // [anim-splide-up]
    root.querySelectorAll<HTMLElement>('[anim-splide-up]').forEach((el) => {
      gsap.from(el, {
        y: 36,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
      });
    });

    // [anim-splide-up-mask] [anim-splide-up-mask-inner]
    root.querySelectorAll<HTMLElement>('[anim-splide-up-mask]').forEach((maskEl) => {
      const inner = maskEl.querySelector<HTMLElement>('[anim-splide-up-mask-inner]');
      if (!inner) return;
      gsap.from(inner, {
        y: '100%',
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: maskEl,
          start: 'top 92%',
          once: true,
        },
      });
    });

    // Footer bottom staggered reveal
    const footerBottom = root.querySelector<HTMLElement>('.footer-bottom');
    if (footerBottom) {
      const titles = footerBottom.querySelectorAll<HTMLElement>('.footer-title');
      const img = footerBottom.querySelector<HTMLElement>('.footer-bottom-img');
      if (titles.length) {
        gsap.from(titles, {
          y: 40,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerBottom,
            start: 'top 88%',
            once: true,
          },
        });
      }
      if (img) {
        gsap.from(img, {
          y: 50,
          opacity: 0,
          duration: 0.85,
          delay: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerBottom,
            start: 'top 88%',
            once: true,
          },
        });
      }
    }
  }, root instanceof HTMLElement ? root : undefined);

  return () => ctx.revert();
}
