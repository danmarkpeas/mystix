import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { initScrollReveals } from '../utils/animations';

gsap.registerPlugin(ScrollTrigger, SplitText);

export function AboutPage() {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    document.title = "About us - win with champion's mindset";
    const root = mainRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      // Behind Our Name word-by-word scrub color animation
      root.querySelectorAll<HTMLElement>('.about-name-txt').forEach((element) => {
        const split = SplitText.create(element, { type: 'words', wordsClass: 'word' });
        gsap
          .timeline({
            scrollTrigger: {
              trigger: element,
              start: 'top 80%',
              end: 'top 20%',
              scrub: 2,
            },
          })
          .set(element, { visibility: 'visible' })
          .fromTo(
            split.words,
            { color: '#C8D3C5' },
            { color: '#036147', duration: 6, stagger: 0.4, ease: 'power3.inOut' }
          );
      });

      // Talent word-by-word scrub color animation
      const talentEls = root.querySelectorAll<HTMLElement>('.about-talent-txt');
      const talentSplits = Array.from(talentEls).map((el) => {
        const s = SplitText.create(el, { type: 'words', wordsClass: 'word' });
        gsap.set(el, { visibility: 'visible' });
        return { el, words: s.words };
      });

      const mm = gsap.matchMedia();
      mm.add('(max-width: 479px)', () => {
        talentSplits.forEach(({ el, words }) => {
          gsap.fromTo(
            words,
            { color: '#FACFBC' },
            {
              color: '#FC4D16',
              duration: 6,
              stagger: 0.4,
              ease: 'power3.inOut',
              scrollTrigger: {
                trigger: el,
                start: 'top 90%',
                end: 'top 70%',
                scrub: 2,
              },
            }
          );
        });
      });

      mm.add('(min-width: 480px)', () => {
        talentSplits.forEach(({ el, words }) => {
          gsap.fromTo(
            words,
            { color: '#FACFBC' },
            {
              color: '#FC4D16',
              duration: 6,
              stagger: 0.4,
              ease: 'power3.inOut',
              scrollTrigger: {
                trigger: el,
                start: 'top 90%',
                end: 'top 50%',
                scrub: 2,
              },
            }
          );
        });
      });
    }, root);

    const cleanupReveals = initScrollReveals(document);

    return () => {
      cleanupReveals();
      ctx.revert();
    };
  }, []);

  return (
    <main ref={mainRef} className="main-wrapper subpage-anim">
      <section className="about-hero">
        <div className="page-padding">
          <div className="container">
            <div className="about-hero-wrap">
              <div className="about-hero-wrap-heading">
                <div className="hide">
                  <h1>Win With Champion&apos;s Mindset</h1>
                </div>
                <div anim-hero-content="" className="about-hero-title">
                  Win <span className="about-hero-title-mob-span">With</span>
                </div>
                <div anim-hero-content="2" className="about-hero-title is-2">
                  Champion&apos;s
                </div>
                <div anim-hero-content="3" className="about-hero-title is-3">
                  Mindset
                </div>
              </div>
              <div anim-hero-img="" className="about-hero-bg">
                <img
                  src="/about-hero.png"
                  loading="lazy"
                  width={1051.5}
                  alt=""
                  className="about-hero-img"
                />
                <img
                  src="/about-hero.png"
                  loading="lazy"
                  width={374}
                  alt=""
                  className="about-hero-img is-mob"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-name">
        <div className="page-padding">
          <div className="container">
            <div className="about-name-wrap">
              <div className="about-name-heading">
                <h2 anim-title-splide-up="" className="about-name-title">
                  BEHIND <span className="about-name-title-mob-span">our NAME</span>
                </h2>
              </div>
              <div className="about-name-txt-wr">
                <p className="about-name-txt">
                  Legendary Serbian athletes inspire our name. For us, being a “Star” means dedication, hours of practice, and earned recognition
                </p>
              </div>
              <div className="about-name-txt-wr">
                <p className="about-name-txt">
                  In our office, we name our meeting rooms after Serbian champions. They&apos;re our daily reminders that success comes through effort
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-amb">
        <div className="page-padding">
          <div className="container">
            <div className="about-amb-wrap">
              <div className="about-amb-heading">
                <h2 anim-title-splide-up="" className="about-amb-title">
                  BIG IN <br />
                  <span className="about-amb-title-span">AMBITION</span>
                </h2>
                <div anim-splide-up="" className="about-amb-txt-wr">
                  <p className="text-size-40">We are a high-performance league of achievers</p>
                </div>
                <div anim-splide-up="" className="about-amb-txt-wr is-2">
                  <p className="text-size-40">
                    Born in Belgrade, we deliver sophisticated software solutions across global markets
                  </p>
                </div>
              </div>
              <div anim-splide-up="" className="about-amb-img-wr">
                <img
                  src="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a438d4e333afb54a12dbc97_about-amb2.avif"
                  loading="lazy"
                  width={1087}
                  sizes="100vw"
                  alt=""
                  srcSet="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a438d4e333afb54a12dbc97_about-amb2-p-500.avif 500w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a438d4e333afb54a12dbc97_about-amb2-p-800.avif 800w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a438d4e333afb54a12dbc97_about-amb2-p-1080.avif 1080w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a438d4e333afb54a12dbc97_about-amb2-p-1600.avif 1600w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a438d4e333afb54a12dbc97_about-amb2-p-2000.avif 2000w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a438d4e333afb54a12dbc97_about-amb2.avif 2174w"
                  className="about-amb-img"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-numbers">
        <div className="page-padding">
          <div className="container">
            <div className="about-numbers-wrap">
              <div className="about-numbers-heading">
                <h2 anim-title-splide-up="" className="about-numbers-title">
                  BIG IN <br />
                  <span className="about-numbers-title-span">NUMBERS</span>
                </h2>
                <p anim-splide-up="" className="text-size-40">
                  The points are on the scoreboard
                </p>
              </div>
              <div className="about-numbers-cards">
                <div anim-splide-up="" className="about-numbers-card">
                  <div className="about-numbers-card-title-number">53</div>
                  <p className="text-size-40">professionals</p>
                </div>
                <div anim-splide-up="" className="about-numbers-card is-2">
                  <div className="about-numbers-card-title-number">70</div>
                  <p className="text-size-40">product releases</p>
                </div>
                <div anim-splide-up="" className="about-numbers-card is-3">
                  <div className="about-numbers-card-title-number">100</div>
                  <p className="text-size-40">long-term projects</p>
                </div>
                <div anim-splide-up="" className="about-numbers-card is-4">
                  <div className="about-numbers-card-title-number">12</div>
                  <p className="text-size-40">countries</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-talent">
        <div className="about-talent-sticky-wrap">
          <div className="page-padding">
            <div className="container">
              <div className="about-talent-heading">
                <h2 anim-title-splide-up="" className="about-talent-title">
                  BIG IN <span className="about-talent-title-mob-span">talent</span>
                </h2>
              </div>
              <div className="about-talent-overflow-gradient" />
            </div>
          </div>
          <div anim-splide-up="" className="about-talent-img-wr">
            <img
              src="/about-talent-img.png?v=2"
              loading="lazy"
              width={766.5}
              alt=""
              className="about-talent-img"
            />
          </div>
        </div>
        <div className="about-talent-scrolled-wrap">
          <div className="page-padding">
            <div className="container">
              <div className="about-talent-txt-wr">
                <p anim-splide-up="" className="about-talent-txt">
                  Our team brings together experienced IT professionals who think beyond code
                </p>
                <p anim-splide-up="" className="about-talent-txt">
                  We combine strong technical expertise with the grit needed to stay ahead in a fast-moving industry
                </p>
                <p anim-splide-up="" className="about-talent-txt">
                  At Big Stars, every team member contributes to one shared goal — quality
                </p>
              </div>
              <img
                className="about-talent-mob-img"
                src="/about-talent-img.png?v=2"
                width={302}
                alt=""
                anim-splide-up=""
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="about-impact">
        <div className="page-padding">
          <div className="container">
            <div className="about-impact-wrap">
              <div className="about-impact-heading">
                <h2 anim-title-splide-up="" className="about-impact-title">
                  BIG IN <br />
                  <span className="about-impact-title-span">impact</span>
                </h2>
                <p anim-splide-up="" className="text-size-40">
                  As we grow, our corporate social responsibility grows with us
                </p>
              </div>
              <div anim-splide-up="" className="about-impact-cards-wr">
                <div className="about-impact-card-wr">
                  <div className="about-impact-card">
                    <h3 className="about-impact-card-title">
                      We stand <span className="about-impact-card-title-span-1">with our team</span>{' '}
                      <span className="about-impact-card-title-span-2">and their families</span>
                    </h3>
                  </div>
                </div>
                <div className="about-impact-card-wr is-2">
                  <div className="about-impact-card is-2">
                    <h3 className="about-impact-card-title is-card-2">
                      We support
                      <br />
                      <span className="about-impact-card-title-span-2-1">the communities</span>{' '}
                      <span className="about-impact-card-title-span-2-2">we’re part of</span>
                    </h3>
                  </div>
                </div>
                <div className="about-impact-card-wr is-3">
                  <div className="about-impact-card is-3">
                    <h3 className="about-impact-card-title is-card-3">
                      We reduce
                      <br />
                      <span className="about-impact-card-title-span-3-1">our environmental</span>{' '}
                      <span className="about-impact-card-title-span-3-2">footprint</span>
                    </h3>
                  </div>
                </div>
                <div className="about-impact-card-wr is-hide">
                  <div className="about-impact-card is-hide" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="page-padding">
          <div className="container">
            <div className="about-cta-wrap">
              <div className="about-cta-heading">
                <h2 anim-title-splide-up="" className="about-cta-title">
                  Join the <span className="about-cta-title-span-1">big stars</span>{' '}
                  <span className="about-cta-title-span-2">team</span>
                </h2>
                <div anim-splide-up="">
                  <Link to="/careers" className="button">
                    see open roles
                  </Link>
                </div>
              </div>
              <div anim-splide-up="" className="about-cta-img-wr">
                <img
                  src="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a461902cc80b063849b5c9c_about-cta.avif"
                  loading="lazy"
                  width={920}
                  sizes="(max-width: 991px) 100vw, 920px"
                  alt=""
                  srcSet="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a461902cc80b063849b5c9c_about-cta-p-500.avif 500w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a461902cc80b063849b5c9c_about-cta-p-800.avif 800w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a461902cc80b063849b5c9c_about-cta-p-1080.avif 1080w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a461902cc80b063849b5c9c_about-cta-p-1600.avif 1600w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a461902cc80b063849b5c9c_about-cta.avif 1840w"
                  className="about-cta-img"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
