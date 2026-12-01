import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Swiper from 'swiper';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import { ContactSection } from '../components/ContactSection';
import { initScrollReveals } from '../utils/animations';

gsap.registerPlugin(ScrollTrigger, SplitText);

export function HomePage() {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    document.title = 'We are Big Stars';
    const root = mainRef.current;
    if (!root) return;

    // 1. Video fallback logic
    const wrapper = root.querySelector('.video-box');
    let videoTimer: number | undefined;
    if (wrapper) {
      const video = wrapper.querySelector('video');
      const bgVideo = (wrapper.querySelector('.bg-video') as HTMLElement | null) || video;
      const image = wrapper.querySelector('img');
      if (video && bgVideo && image) {
        let settled = false;
        const showVideo = () => {
          if (settled) return;
          settled = true;
          bgVideo.style.setProperty('display', 'block', 'important');
          image.style.setProperty('display', 'none', 'important');
        };
        const showImage = () => {
          if (settled) return;
          settled = true;
          bgVideo.style.setProperty('display', 'none', 'important');
          image.style.setProperty('display', 'block', 'important');
        };
        video.addEventListener('playing', showVideo);
        video.addEventListener('error', showImage, true);
        video.addEventListener('stalled', showImage);
        video.addEventListener('abort', showImage);
        if (video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) showImage();
        video.muted = true;
        const p = video.play();
        if (p && typeof p.then === 'function') p.then(showVideo).catch(showImage);
        videoTimer = window.setTimeout(showImage, 5000);
      }
    }

    // 2. GSAP Hero + Services + Standards
    const ctx = gsap.context(() => {
      // === Hero ===
      const section = root.querySelector<HTMLElement>('[data-section="hero"]');
      if (section) {
        const firstText = section.querySelector<HTMLElement>('[data-hero="first-text"]');
        const heading = section.querySelector<HTMLElement>('[data-hero="heading"]');
        const title = section.querySelector<HTMLElement>('[data-hero="title"]');
        const circle = section.querySelector<HTMLElement>('[data-hero="circle"]');
        const subtitle = section.querySelector<HTMLElement>('[data-hero="subtitle"]');
        const imgBox = section.querySelector<HTMLElement>('[data-hero="img-box"]');
        const imgWrap = section.querySelector<HTMLElement>('[data-hero="img-wrap"]');
        const imgOverlay = section.querySelector<HTMLElement>('[data-hero="img-overlay"]');
        const svgText = section.querySelector<HTMLElement>('[data-hero="svg-text"]');
        const lastText = section.querySelector<HTMLElement>('[data-hero="last-text"]');
        const header = document.querySelector<HTMLElement>('.header');

        if (heading && title && lastText && imgWrap && firstText && svgText && imgOverlay && circle && subtitle && imgBox) {
          const split = SplitText.create(lastText, {
            type: 'words, lines',
            mask: 'lines',
            linesClass: 'line++',
          });

          const splitTitle = SplitText.create(title, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'title-line++',
          });

          const lenis = (window as unknown as { lenis?: { stop: () => void; start: () => void } }).lenis;
          if (lenis) lenis.stop();

          const headingRect = heading.getBoundingClientRect();
          const offsetX = window.innerWidth / 2 - (headingRect.left + headingRect.width / 2);

          gsap.set(heading, { x: offsetX });
          gsap.set(splitTitle.lines, { y: '-110%' });
          gsap.set(circle, { opacity: 0, x: '2rem' });
          gsap.set(subtitle, { opacity: 0, x: '2rem' });
          gsap.set(imgBox, { opacity: 0, x: '2rem' });
          gsap.set(split.lines, { y: '-110%' });
          if (header) gsap.set(header, { opacity: 0, y: '-100%' });

          const initScrollAnim = () => {
            if (lenis) lenis.start();
            const tl = gsap.timeline({ paused: true });
            tl.to(imgWrap, { height: '100%', x: '0rem', y: '0rem', duration: 0.5, ease: 'none' }, 0);
            tl.to(firstText, { opacity: 0, scale: 0.5, duration: 0.5, ease: 'none' }, 0);
            tl.fromTo(
              imgWrap,
              { '--hero-mask-size': 1, '--mask-position': '50% 50%' },
              { '--hero-mask-size': 7, '--mask-position': '26% 62%', duration: 0.5, ease: 'none' },
              0.5
            );
            tl.to(svgText, { opacity: 1, scale: 1, y: '0%', duration: 0.5, ease: 'none' }, 0.7);
            tl.to(imgOverlay, { opacity: 1, duration: 0.3, ease: 'none' }, 1.0);
            tl.to(svgText, { opacity: 0, scale: 0.1, y: '-100%', duration: 0.5, ease: 'none' }, 1.5);
            tl.to(split.lines, { y: '0%', duration: 0.5, stagger: 0.1, ease: 'none' }, 1.5);

            ScrollTrigger.create({
              trigger: section,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 1,
              animation: tl,
            });
          };

          const entrance = gsap.timeline({
            delay: 0.3,
            defaults: { ease: 'power2.out' },
            onComplete: initScrollAnim,
          });

          entrance.to(splitTitle.lines, { y: '0%', duration: 0.7, stagger: 0.1 }, 0);
          entrance.to(heading, { x: 0, duration: 0.8 }, '+=0.2');
          entrance.to([circle, subtitle, imgBox], { opacity: 1, x: '0rem', duration: 0.6, stagger: 0.08 }, '-=0.2');
          if (header) {
            entrance.to(header, { opacity: 1, y: '0%', duration: 0.6, ease: 'back.out(0.7)' }, '+=0.1');
          }
        }
      }

      // === Services ===
      const servicesSection = root.querySelector<HTMLElement>('.services');
      if (servicesSection) {
        const cards = servicesSection.querySelectorAll('.services__card-wrap');
        gsap.set(cards, { y: '200%' });

        const scrollTl = gsap.timeline({ paused: true });
        cards.forEach((card, i) => {
          scrollTl.to(card, { y: '0%', duration: 1, ease: 'power3.out' }, i * 0.9);
        });

        ScrollTrigger.create({
          trigger: servicesSection,
          start: 'center center',
          end: '+=350%',
          pin: true,
          pinSpacing: true,
          scrub: 1.2,
          animation: scrollTl,
        });
      }

      // === Standards ===
      const standardsSection = root.querySelector<HTMLElement>('.standards');
      if (standardsSection) {
        const wrap = standardsSection.querySelector<HTMLElement>('.standards__wrap');
        const steps = gsap.utils.toArray<HTMLElement>('[data-standard-step]', standardsSection);
        if (wrap && steps.length >= 2) {
          const STEP_DUR = 1;
          let activeStep = -1;
          let pendingTextIn: gsap.core.Tween | null = null;
          const visited = new Set<number>();

          const resetState = () => {
            visited.clear();
            activeStep = -1;
            if (pendingTextIn) {
              pendingTextIn.kill();
              pendingTextIn = null;
            }
          };

          gsap.matchMedia().add(
            {
              isMobile: '(max-width: 479px)',
              isDesktop: '(min-width: 480px)',
            },
            (mmCtx) => {
              const isMobile = mmCtx.conditions?.isMobile ?? false;
              const activeSteps = steps.filter((step) => getComputedStyle(step).display !== 'none');
              const count = activeSteps.length;

              const splitMap = activeSteps.map((step) =>
                [...step.querySelectorAll('[data-standard-text]')].flatMap((el) => {
                  const s = SplitText.create(el, {
                    type: 'lines',
                    mask: 'lines',
                    linesClass: 's-lines',
                  });
                  return s.lines.map((line) => line.parentElement).filter((p): p is HTMLElement => Boolean(p));
                })
              );

              const textIn = (masks: HTMLElement[]) => {
                if (!masks.length) return;
                gsap.killTweensOf(masks);
                gsap.to(masks, { x: 0, opacity: 1, stagger: 0.06, duration: 0.55, ease: 'power2.out', overwrite: true });
              };

              const textOutLeft = (masks: HTMLElement[]) => {
                if (!masks.length) return;
                gsap.killTweensOf(masks);
                gsap.to(masks, { x: -52, opacity: 0, stagger: 0.04, duration: 0.35, ease: 'power2.in', overwrite: true });
              };

              const textOutRight = (masks: HTMLElement[]) => {
                if (!masks.length) return;
                gsap.killTweensOf(masks);
                gsap.to(masks, { x: 52, opacity: 0, stagger: 0.04, duration: 0.3, ease: 'power2.in', overwrite: true });
              };

              splitMap.forEach((masks) => gsap.set(masks, { x: 52, opacity: 0 }));

              if (isMobile) {
                activeSteps.forEach((step, i) => gsap.set(step, { xPercent: i === 0 ? 0 : 100 }));
              }

              const goToStep = (nextIdx: number, dir: number) => {
                if (nextIdx === activeStep) return;
                const prevIdx = activeStep;
                activeStep = nextIdx;

                if (dir < 0) {
                  if (visited.has(nextIdx)) {
                    gsap.killTweensOf(splitMap[nextIdx]);
                    gsap.set(splitMap[nextIdx], { x: 0, opacity: 1 });
                  }
                  return;
                }

                if (visited.has(nextIdx)) return;

                if (prevIdx >= 0 && visited.has(prevIdx)) {
                  textOutLeft(splitMap[prevIdx]);
                }

                if (pendingTextIn) pendingTextIn.kill();
                pendingTextIn = gsap.delayedCall(0.08, () => {
                  if (activeStep !== nextIdx) return;
                  textIn(splitMap[nextIdx]);
                  visited.add(nextIdx);
                });
              };

              ScrollTrigger.create({
                trigger: standardsSection,
                start: 'top center',
                onEnter: () => {
                  if (visited.has(0) || activeStep >= 0) return;
                  activeStep = 0;
                  textIn(splitMap[0]);
                  visited.add(0);
                },
                onLeaveBack: () => {
                  if (!visited.has(0)) {
                    textOutRight(splitMap[0]);
                    activeStep = -1;
                  }
                },
              });

              const tl = gsap.timeline({
                scrollTrigger: {
                  trigger: standardsSection,
                  start: 'center center',
                  end: () => `+=${window.innerHeight * count}`,
                  pin: true,
                  scrub: 0.8,
                  anticipatePin: 1,
                  invalidateOnRefresh: true,
                  onUpdate: (self) => {
                    const target = Math.round(self.progress * (count - 1));
                    goToStep(target, self.direction);
                  },
                  snap: {
                    snapTo: (value, self) => {
                      const step = 1 / (count - 1);
                      const dir = self?.direction ?? 1;
                      return dir === 1 ? Math.ceil(value / step - 0.01) * step : Math.floor(value / step + 0.01) * step;
                    },
                    duration: { min: 0.3, max: 0.7 },
                    delay: 0.05,
                    ease: 'power2.inOut',
                  },
                },
              });

              if (isMobile) {
                activeSteps.slice(1).forEach((step, i) => {
                  const idx = i + 1;
                  tl.addLabel(`step${idx}`);
                  tl.to(step, { xPercent: 0, duration: STEP_DUR, ease: 'power2.inOut' }, `step${idx}`);
                });
              } else {
                activeSteps.slice(1).forEach((_, i) => {
                  const idx = i + 1;
                  tl.addLabel(`step${idx}`);
                  tl.to(wrap, { x: () => -idx * window.innerWidth, duration: STEP_DUR, ease: 'power2.inOut' }, `step${idx}`);
                });
              }

              return () => {
                resetState();
                gsap.set(steps, { clearProps: 'transform' });
                gsap.set(wrap, { clearProps: 'transform' });
              };
            }
          );
        }
      }
    }, root);

    // 3. Workspace Swiper
    const swiperEl = root.querySelector<HTMLElement>('.workspace-slider');
    let swiper: Swiper | null = null;
    if (swiperEl) {
      swiper = new Swiper(swiperEl, {
        modules: [Navigation],
        slideClass: 'workspace-slide',
        wrapperClass: 'workspace-slider-wr',
        slidesPerView: 'auto',
        spaceBetween: 0,
        loop: true,
        initialSlide: 1,
        navigation: {
          nextEl: root.querySelector<HTMLElement>('[workspace-slider-next]'),
          prevEl: root.querySelector<HTMLElement>('[workspace-slider-prev]'),
        },
      });
    }

    // 4. Scroll reveals
    const cleanupReveals = initScrollReveals(document);

    return () => {
      if (videoTimer) window.clearTimeout(videoTimer);
      swiper?.destroy(true, true);
      cleanupReveals();
      ctx.revert();
    };
  }, []);

  return (
    <main ref={mainRef} className="main-wrapper">
      <section data-section="hero" className="hero">
        <div className="hero-sticky">
          <div data-hero="first-text" className="hero__content">
            <div className="page-padding">
              <div className="container">
                <div className="hero__wrap">
                  <div data-hero="heading" className="hero__heading">
                    <div data-hero="circle" className="hero__circle">
                      <img
                        src="/sup.png"
                        loading="lazy"
                        alt="SUP!"
                        className="hero__circle-text-img"
                      />
                    </div>
                    <h1 data-hero="title" className="hero__title">
                      we are <br />
                      <span className="hero__title-span--1">big</span> <br />
                      <span className="hero__title-span--2">craft</span>
                    </h1>
                    <div data-hero="subtitle" className="hero__subtitle">
                      <p className="hero__subtitle--1">
                        Beaming Circle: <br />
                        viral content{' '}
                      </p>
                      <p className="hero__subtitle--2">for big brands</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div data-hero="img-box" className="hero__img-box">
            <div data-hero="img-wrap" className="hero__img-wrap">
              <div className="video-box">
                <div id="video-desktop" className="bg-video w-background-video w-background-video-atom">
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={{
                      backgroundImage:
                        'url(https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f%2F6a311201becaf8090fca52f9_BigStars%2001_poster.0000000.jpg)',
                    }}
                  >
                    <source src="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f%2F6a311201becaf8090fca52f9_BigStars 01_mp4.mp4" />
                    <source src="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f%2F6a311201becaf8090fca52f9_BigStars 01_webm.webm" />
                  </video>
                </div>
                <img
                  className="hero__img"
                  src="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a21dc7485319748e7e596b7_hero-img--d.avif"
                  width={1440}
                  height={929}
                  alt=""
                  sizes="100vw"
                  loading="eager"
                  srcSet="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a21dc7485319748e7e596b7_hero-img--d-p-500.jpg 500w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a21dc7485319748e7e596b7_hero-img--d-p-800.jpg 800w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a21dc7485319748e7e596b7_hero-img--d-p-1080.jpg 1080w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a21dc7485319748e7e596b7_hero-img--d.avif 2880w"
                />
              </div>
            </div>
            <div data-hero="img-overlay" className="hero__img-overlay" />
            <div data-hero="svg-text" className="hero__img-svg-wrap">
              <img
                src="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a21dc7485319748e7e596b6_our-big-idea.svg"
                alt="Our Big Idea"
                width={976}
                height={672}
                className="hero__img-svg"
              />
            </div>
            <div className="hero__img-text-wrap">
              <div data-hero="last-text" className="hero__img-text">
                Build bold brands in a space where people own their ideas and shine
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="services">
        <div className="services-sticky">
          <div className="page-padding mob-12">
            <div className="container">
              <div className="services__wrap">
                <div className="services__heading">
                  <h2 anim-title-splide-up="" className="services__title">
                    services
                  </h2>
                  <p anim-title-splide-up="" className="services__subtitle">
                    Custom animated videos and data-backed ad campaigns that turn views into revenue
                  </p>
                </div>
                <div className="services__cards">
                  <div className="services__card-wrap">
                    <div className="services__card services__card--1">
                      <div className="services__card-heading">
                        <h3 className="services__card-title in-s-card-1">
                          <span className="services__card-title--big in-s-card-1">paid</span> growth campaigns
                        </h3>
                        <p className="services__card-text">
                          We turn ad spend into predictable, high-converting revenue engines
                        </p>
                      </div>
                      <div className="services__card-step">1/4</div>
                    </div>
                  </div>
                  <div className="services__card-wrap">
                    <div className="services__card services__card--2">
                      <div className="services__card-heading">
                        <h3 className="services__card-title in-s-card-2">
                          <span className="services__card-title--big in-s-card-2">Viral </span>Content Studio
                        </h3>
                        <p className="services__card-text in-s-card-2">
                          We produce scroll-stopping image and video stories built to dominate feeds
                        </p>
                      </div>
                      <div className="services__card-step">2/4</div>
                    </div>
                  </div>
                  <div className="services__card-wrap">
                    <div className="services__card services__card--3">
                      <div className="services__card-heading">
                        <h3 className="services__card-title in-s-card-3">
                          <span className="services__card-title--big in-s-card-3">Viral </span>Growth Engine
                        </h3>
                        <p className="services__card-text in-s-card-3">
                          We build repeatable content systems that turn views into loyal customers
                        </p>
                      </div>
                      <div className="services__card-step">3/4</div>
                    </div>
                  </div>
                  <div className="services__card-wrap">
                    <div className="services__card services__card--4">
                      <div className="services__card-heading">
                        <h3 className="services__card-title in-s-card-4">
                          <span className="services__card-title--big in-s-card-4">Design</span> Experience
                        </h3>
                        <p className="services__card-text in-s-card-4">
                          We craft bold, scroll-stopping visuals that audiences actually love
                        </p>
                      </div>
                      <div className="services__card-step">4/4</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="standards">
        <div className="standards-sticky">
          <div className="standards__wrap">
            <div data-standard-step="" className="standards__step">
              <div className="page-padding">
                <div className="container">
                  <div className="standards__step-content is-centered">
                    <h2 data-standard-text="" className="standards__title">
                      <span className="standards__title--span">OUR</span> STANDARDS
                    </h2>
                    <div className="standards__step-hidden">
                      <p data-standard-text="" className="standards__intro">
                        At Beaming Circle, the way we work comes down to a few principles
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div data-standard-step="" className="standards__step is-step-2">
              <div className="page-padding">
                <div className="container">
                  <div className="standards__step-content is-centered">
                    <p data-standard-text="" className="standards__intro">
                      At Beaming Circle, the way we work comes down to a few principles
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div data-standard-step="" className="standards__step is-step-3">
              <div className="page-padding">
                <div className="container">
                  <div className="standards__step-content is-split in-step-3">
                    <div className="standards__step-text in-step-3">
                      <p data-standard-text="" className="standards__principle is-1">
                        We believe
                      </p>
                      <p data-standard-text="" className="standards__principle is-2">
                        great <br />
                        storytelling
                      </p>
                      <p data-standard-text="" className="standards__principle is-3">
                        happens <br />
                        together
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="standards__step-media">
                <div className="standards__step-media-back in-step-3" />
                <img
                  src="/standards-img-1.png?v=6"
                  loading="lazy"
                  width={680}
                  height={891}
                  alt=""
                  className="standards__step-media-img in-step-3"
                />
              </div>
            </div>

            <div data-standard-step="" className="standards__step is-step-4">
              <div className="page-padding">
                <div className="container">
                  <div className="standards__step-content is-split in-step-4">
                    <div className="standards__step-text in-step-4">
                      <p data-standard-text="" className="standards__principle is-1">
                        We work
                      </p>
                      <p data-standard-text="" className="standards__principle is-2">
                        side <br />
                        by side
                      </p>
                      <p data-standard-text="" className="standards__principle is-3">
                        in our <br />
                        Guwahati office
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="standards__step-media">
                <img
                  src="/standards-img-4.png?v=2"
                  loading="lazy"
                  width={813}
                  height={613}
                  alt=""
                  className="standards__step-media-img in-step-4"
                />
              </div>
            </div>

            <div data-standard-step="" className="standards__step is-step-5">
              <div className="page-padding">
                <div className="container">
                  <div className="standards__step-content is-split in-step-5">
                    <div className="standards__step-text in-step-5">
                      <p data-standard-text="" className="standards__principle is-1">
                        We aim higher
                      </p>
                      <p data-standard-text="" className="standards__principle is-2">
                        than <br />
                        “good enough”
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="standards__step-media">
                <div className="standards__step-media-back in-step-5" />
                <img
                  src="/standards-img-2.png?v=4"
                  loading="lazy"
                  width={859}
                  height={930}
                  alt=""
                  className="standards__step-media-img in-step-5"
                />
              </div>
            </div>

            <div data-standard-step="" className="standards__step is-step-6">
              <div className="page-padding">
                <div className="container">
                  <div className="standards__step-content is-split in-step-6">
                    <div className="standards__step-text in-step-5-6">
                      <p data-standard-text="" className="standards__principle is-1">
                        We <br />
                        grow
                      </p>
                      <p data-standard-text="" className="standards__principle is-2">
                        by taking <br />
                        responsibility
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="standards__step-media">
                <div className="standards__step-media-back in-step-6">
                  <img
                    src="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a21dc7485319748e7e596bf_standards-img-3-v2.avif"
                    loading="lazy"
                    width={998}
                    height={1011}
                    alt=""
                    srcSet="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a21dc7485319748e7e596bf_standards-img-3-v2-p-500.png 500w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a21dc7485319748e7e596bf_standards-img-3-v2.avif 1996w"
                    sizes="100vw"
                    className="standards__step-media-img in-step-6"
                  />
                </div>
                <img
                  src="/standards-img-6-desk.png"
                  loading="lazy"
                  width={337}
                  alt=""
                  className="standards__step-media-img-6-desk"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="workspace">
        <div className="page-padding">
          <div className="container">
            <div className="workspace-wrap">
              <div className="workspace-heading">
                <h2 anim-title-splide-up="" className="workspace-title">
                  workspace
                </h2>
              </div>
              <div className="workspace-slider-wrap">
                <div className="workspace-slider">
                  <div className="workspace-slider-wr">
                    <div className="workspace-slide">
                      <img
                        src="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a32973ac9838d4c766d0500_Rectangle 240662677.avif"
                        loading="lazy"
                        width={359}
                        sizes="(max-width: 479px) 100vw, 359px"
                        alt=""
                        srcSet="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a32973ac9838d4c766d0500_Rectangle%20240662677-p-500.avif 500w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a32973ac9838d4c766d0500_Rectangle%20240662677-p-800.avif 800w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a32973ac9838d4c766d0500_Rectangle%20240662677.avif 828w"
                        className="workspace-slide-img"
                      />
                    </div>
                    <div className="workspace-slide">
                      <img
                        src="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a32973b13aec7d5d9158549_Rectangle 240662678.avif"
                        loading="lazy"
                        width={720}
                        sizes="(max-width: 767px) 100vw, 720px"
                        alt=""
                        srcSet="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a32973b13aec7d5d9158549_Rectangle%20240662678-p-500.avif 500w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a32973b13aec7d5d9158549_Rectangle%20240662678-p-800.avif 800w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a32973b13aec7d5d9158549_Rectangle%20240662678-p-1080.avif 1080w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a32973b13aec7d5d9158549_Rectangle%20240662678.avif 1438w"
                        className="workspace-slide-img is-bigger"
                      />
                    </div>
                    <div className="workspace-slide">
                      <img
                        src="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a32973aeeb8c2c7c05deb89_Rectangle 240662681.avif"
                        loading="lazy"
                        width={320}
                        sizes="(max-width: 479px) 100vw, 320px"
                        alt=""
                        srcSet="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a32973aeeb8c2c7c05deb89_Rectangle%20240662681-p-500.avif 500w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a32973aeeb8c2c7c05deb89_Rectangle%20240662681-p-800.avif 800w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a32973aeeb8c2c7c05deb89_Rectangle%20240662681.avif 828w"
                        className="workspace-slide-img"
                      />
                    </div>
                    <div className="workspace-slide">
                      <img
                        src="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a32973ad41c8905d2ca7535_Rectangle 240662679.avif"
                        loading="lazy"
                        width={720}
                        sizes="(max-width: 767px) 100vw, 720px"
                        alt=""
                        srcSet="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a32973ad41c8905d2ca7535_Rectangle%20240662679-p-500.avif 500w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a32973ad41c8905d2ca7535_Rectangle%20240662679-p-800.avif 800w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a32973ad41c8905d2ca7535_Rectangle%20240662679-p-1080.avif 1080w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a32973ad41c8905d2ca7535_Rectangle%20240662679.avif 1438w"
                        className="workspace-slide-img is-bigger"
                      />
                    </div>
                    <div className="workspace-slide">
                      <img
                        src="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a32973af501eb6628b22caf_Rectangle 240662680.avif"
                        loading="lazy"
                        width={320}
                        sizes="(max-width: 479px) 100vw, 320px"
                        alt=""
                        srcSet="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a32973af501eb6628b22caf_Rectangle%20240662680-p-500.avif 500w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a32973af501eb6628b22caf_Rectangle%20240662680-p-800.avif 800w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a32973af501eb6628b22caf_Rectangle%20240662680.avif 838w"
                        className="workspace-slide-img"
                      />
                    </div>
                  </div>
                </div>
                <div className="workspace-slider-arrows-wr">
                  <div workspace-slider-prev="" className="workspace-slider-arrow">
                    <img
                      src="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a268479c541dc1297c3939a_swiper-arrow.svg"
                      loading="lazy"
                      alt="Previous slide"
                      className="workspace-slider-arrow-img"
                    />
                  </div>
                  <div workspace-slider-next="" className="workspace-slider-arrow">
                    <img
                      src="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a268479c541dc1297c3939a_swiper-arrow.svg"
                      loading="lazy"
                      alt="Next slide"
                      className="workspace-slider-arrow-img is-next"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </main>
  );
}
