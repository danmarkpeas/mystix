import { FormEvent, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Swiper from 'swiper';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import { initScrollReveals } from '../utils/animations';

interface GreenhouseJob {
  id: number;
  title: string;
  absolute_url: string;
  location?: { name: string };
}

interface GreenhouseDepartment {
  id: number;
  name: string;
  jobs: GreenhouseJob[];
}

const QUIZ_STEPS = [
  {
    number: 1,
    question: 'When you face a challenge, you:',
    options: ['A. Break it down', 'B. Work with others', 'C. Dive in and test'],
  },
  {
    number: 2,
    question: 'What motivates you most?',
    options: ['A. Building things that work', 'B. Learning and growing', 'C. Being part of a team'],
  },
  {
    number: 3,
    question: 'Which sport inspires you most?',
    options: ['A. Basketball', 'B. Tennis', 'C. Football'],
  },
];

export function CareersPage() {
  const mainRef = useRef<HTMLElement>(null);
  const rolesAnchorRef = useRef<HTMLDivElement>(null);

  const [departments, setDepartments] = useState<GreenhouseDepartment[]>([]);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [selectedDept, setSelectedDept] = useState('');
  const [appliedDept, setAppliedDept] = useState('');

  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<number[]>([0, 0, 0]);

  useEffect(() => {
    document.title = 'Careers - Go Big With Your Career';
    let cancelled = false;

    fetch('https://front-api.utilities-hub.workers.dev/boards-gh/v1/boards/bigstars/departments')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (!cancelled && Array.isArray(data?.departments)) {
          setDepartments(data.departments.filter((d: GreenhouseDepartment) => d.jobs && d.jobs.length > 0));
        }
      })
      .catch(() => {
        // Leave empty if API unreachable
      })
      .finally(() => {
        if (!cancelled) setLoadingJobs(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const root = mainRef.current;
    if (!root) return;

    let swiperT: Swiper | null = null;
    let swiperW: Swiper | null = null;

    const initSwipers = () => {
      const isMobile = window.innerWidth < 479;
      const teamsEl = root.querySelector<HTMLElement>('.c-teams-mob-slider');
      const workEl = root.querySelector<HTMLElement>('.c-work-mob-slider');

      if (isMobile && teamsEl && !swiperT) {
        swiperT = new Swiper(teamsEl, {
          modules: [Pagination],
          slideClass: 'c-teams-card',
          wrapperClass: 'c-teams-cards-wr',
          slidesPerView: 'auto',
          spaceBetween: 16,
          pagination: {
            el: root.querySelector<HTMLElement>('.c-teams-mob-slider-pagination'),
            bulletClass: 'swiper_bullet',
            bulletActiveClass: 'is-active',
            clickable: true,
          },
        });
      } else if (!isMobile && swiperT) {
        swiperT.destroy(true, true);
        swiperT = null;
      }

      if (isMobile && workEl && !swiperW) {
        swiperW = new Swiper(workEl, {
          modules: [Pagination],
          slideClass: 'c-work-card',
          wrapperClass: 'c-work-cards-wr',
          slidesPerView: 'auto',
          spaceBetween: 16,
          pagination: {
            el: root.querySelector<HTMLElement>('.c-work-mob-slider-pagination'),
            bulletClass: 'c-work-swiper_bullet',
            bulletActiveClass: 'is-active',
            clickable: true,
          },
        });
      } else if (!isMobile && swiperW) {
        swiperW.destroy(true, true);
        swiperW = null;
      }
    };

    initSwipers();
    window.addEventListener('resize', initSwipers);
    const cleanupReveals = initScrollReveals(document);

    return () => {
      window.removeEventListener('resize', initSwipers);
      swiperT?.destroy(true, true);
      swiperW?.destroy(true, true);
      cleanupReveals();
    };
  }, []);

  const visibleDepartments = appliedDept
    ? departments.filter((d) => d.name === appliedDept)
    : departments;

  const handleFilterSubmit = (e: FormEvent) => {
    e.preventDefault();
    setAppliedDept(selectedDept);
    rolesAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main ref={mainRef} className="main-wrapper subpage-anim">
      <section className="c-hero">
        <div className="page-padding">
          <div className="container">
            <div className="c-hero-wrap">
              <div className="c-hero-wrap-heading">
                <div className="hide">
                  <h1 anim-hero-content="" className="c-hero-title">
                    Go Big With Your Career
                  </h1>
                </div>
                <div anim-hero-content="" className="c-hero-title">
                  Go Big <span className="c-hero-title-mob-span">With</span>{' '}
                </div>
                <div anim-hero-content="2" className="c-hero-title is-2">
                  Your <span className="c-hero-title-mob-span-2">Career</span>
                </div>
              </div>
              <div anim-hero-img="" className="c-hero-bg">
                <img
                  src="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a2aac7f52735bdf62d66103_c-hero.avif"
                  loading="eager"
                  width={557}
                  sizes="(max-width: 767px) 100vw, 557px"
                  alt=""
                  srcSet="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a2aac7f52735bdf62d66103_c-hero-p-500.avif 500w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a2aac7f52735bdf62d66103_c-hero-p-800.avif 800w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a2aac7f52735bdf62d66103_c-hero-p-1080.avif 1080w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a2aac7f52735bdf62d66103_c-hero.avif 1114w"
                  className="c-hero-bg-img"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="c-roles">
        <div className="page-padding">
          <div className="container">
            <div className="c-roles-wrap">
              <div className="c-roles-heading">
                <h2 anim-title-splide-up="" className="c-roles-title">
                  open <span className="c-roles-title-mob-span">roles</span>
                </h2>
              </div>

              <div className="c-jobs-wr">
                <div className="filter-wrap">
                  <div className="filters">
                    <div className="filters-form w-form">
                      <form id="wf-form-filter" name="wf-form-filter" className="filter" onSubmit={handleFilterSubmit}>
                        <select
                          id="Departments"
                          name="Departments"
                          className="input filter-input w-select"
                          value={selectedDept}
                          onChange={(e) => setSelectedDept(e.target.value)}
                        >
                          <option value="">All Departments</option>
                          {departments.map((dept) => (
                            <option key={dept.id} value={dept.name}>
                              {dept.name}
                            </option>
                          ))}
                        </select>
                        <div className="filter__btn-wrap">
                          <button type="submit" className="button">
                            <div>Search</div>
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>

                <div ref={rolesAnchorRef} className="vacancies-container">
                  {loadingJobs ? (
                    <div className="vacancies-item">
                      <div className="vacancies-item-tag">
                        <div className="vacancies-title">Loading open roles...</div>
                      </div>
                    </div>
                  ) : visibleDepartments.length > 0 ? (
                    visibleDepartments.map((dept) => (
                      <div key={dept.id} className="vacancies-item">
                        <div className="vacancies-item-tag">
                          <div className="vacancies-title">{dept.name}</div>
                        </div>
                        <div className="vacancies-col-wrap">
                          <div className="vacancies-col-list">
                            {dept.jobs.map((job) => (
                              <div key={job.id} className="vacancies-col-item">
                                <a
                                  href={job.absolute_url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="vacancies-link w-inline-block"
                                >
                                  <div className="vacancies-link__heading">
                                    <h2 className="vacancies-title-2">{job.title}</h2>
                                    <div className="vacancies-location">{job.location?.name || 'Belgrade'}</div>
                                  </div>
                                  <div className="btn-vacancies-wr">
                                    <img
                                      src="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a2abaf0f132a825d3531d9d_jobs-btn.svg"
                                      loading="lazy"
                                      alt="Apply"
                                      className="btn-vacancies-img"
                                    />
                                  </div>
                                </a>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="filter-empty" style={{ display: 'flex' }}>
                      <div className="filter-empty__icon w-embed">
                        <svg width="100%" height="100%" viewBox="0 0 54 53" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M1 47.5823V27.1807C1 26.7481 1.18672 26.3366 1.51224 26.0518L17 12.5L22.75 7.5C15.7793 14.1703 15.25 25.5 20.5 29.25L26.5 35.25L34.75 37.5L42.25 36L49 31.5L40 42.75L34.75 49.5L5.89843 52.0646C3.26626 52.2986 1 50.2248 1 47.5823Z"
                            fill="#f87231"
                          />
                          <path
                            d="M22.7095 32.4971C25.8169 35.5526 30.079 37.4375 34.7812 37.4375C44.2909 37.4375 52 29.7284 52 20.2188C52 10.7091 44.2909 3 34.7812 3C25.2716 3 17.5625 10.7091 17.5625 20.2188C17.5625 25.0261 19.5326 29.3733 22.7095 32.4971ZM22.7095 32.4971L8.5 46.5M28.4375 14.7812L40.2188 26.5625M40.2188 14.7812L28.4375 26.5625"
                            stroke="currentColor"
                            strokeWidth="2.25"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                      <div className="h3">No Results found.</div>
                      <div className="spacer-16 mob-8" />
                      <p className="txt-regular-16">Please try different keyword</p>
                    </div>
                  )}
                  <div className="filter-items-anchor" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="c-teams">
        <div className="page-padding">
          <div className="container">
            <div className="c-teams-sticky-wrap">
              <div className="c-teams-heading">
                <h2 anim-title-splide-up="" className="c-teams-title">
                  <span className="c-teams-title-mob-span">our</span> teams
                </h2>
                <p anim-title-splide-up="" className="c-teams-subtitle">
                  We bring together experts to deliver results
                </p>
              </div>
            </div>
            <div className="c-teams-mob-slider">
              <div className="c-teams-cards-wr">
                <div className="c-teams-card is-1">
                  <div className="c-teams-card-title-wr">
                    <div className="c-teams-card-title">Product</div>
                    <div className="c-teams-card-title is-67">Engineering</div>
                    <div className="c-teams-card-title is-team">Team</div>
                  </div>
                </div>
                <div className="c-teams-card is-2">
                  <div className="c-teams-card-title-wr">
                    <div className="c-teams-card-title is-97">Cloud &amp;</div>
                    <div className="c-teams-card-title is-49">Infrastructure</div>
                    <div className="c-teams-card-title is-team">Team</div>
                  </div>
                </div>
                <div className="c-teams-card is-3">
                  <div className="c-teams-card-title-wr">
                    <div className="c-teams-card-title is-74">Full-Stack</div>
                    <div className="c-teams-card-title is-61">Development</div>
                    <div className="c-teams-card-title is-team">Team</div>
                  </div>
                </div>
                <div className="c-teams-card is-4">
                  <div className="c-teams-card-title-wr">
                    <div className="c-teams-card-title is-68">Platform &amp;</div>
                    <div className="c-teams-card-title is-58">Core Systems</div>
                    <div className="c-teams-card-title is-team">Team</div>
                  </div>
                </div>
                <div className="c-teams-card is-5">
                  <div className="c-teams-card-title-wr">
                    <div className="c-teams-card-title is-50">user experience</div>
                    <div className="c-teams-card-title is-118">Design</div>
                    <div className="c-teams-card-title is-team">Team</div>
                  </div>
                </div>
                <div className="c-teams-card is-6">
                  <div className="c-teams-card-title-wr">
                    <div className="c-teams-card-title is-82">Quality &amp;</div>
                    <div className="c-teams-card-title is-58">Performance</div>
                    <div className="c-teams-card-title is-team">Team</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="c-teams-mob-slider-pagination">
              <div className="swiper_bullet" />
              <div className="swiper_bullet is-active" />
            </div>
          </div>
        </div>
      </section>

      <section className="c-work">
        <div className="page-padding">
          <div className="container">
            <div className="c-work-heading">
              <h2 anim-title-splide-up="" className="c-work-title">
                how we <span className="c-work-title-mob-span">work</span>
              </h2>
            </div>
            <div className="c-work-mob-slider">
              <div className="c-work-cards-wr">
                <div className="c-work-card">
                  <div className="c-work-card-title">Commitment</div>
                  <p className="c-work-card-txt">
                    We show up prepared, keep our promises, and deliver great results
                  </p>
                </div>
                <div className="c-work-card is-2">
                  <div className="c-work-card-title">Ownership</div>
                  <p className="c-work-card-txt">We take initiative, make decisions, and own our work</p>
                </div>
                <div className="c-work-card is-3">
                  <div className="c-work-card-title">Growth</div>
                  <p className="c-work-card-txt">We challenge ourselves, move fast, and keep improving every day</p>
                </div>
              </div>
            </div>
            <div className="c-work-mob-slider-pagination">
              <div className="c-work-swiper_bullet" />
              <div className="c-work-swiper_bullet is-active" />
            </div>
          </div>
        </div>
      </section>

      <section className="c-quiz">
        <div className="page-padding">
          <div className="container">
            <div className="c-quiz-wrap">
              <div className="c-quiz-heading">
                <h2 anim-title-splide-up="" className="c-quiz-title">
                  <span className="c-quiz-title-span-1">Are</span> you a{' '}
                  <span className="c-quiz-title-span-2">Big</span>{' '}
                  <span className="c-quiz-title-span-3">Star?</span>
                </h2>
              </div>
              <div className="c-quiz-form-wrap w-form">
                <div className="c-quiz-form-title">A short quiz to see if we’re a good match</div>
                <form className="c-quiz-form-steps-wr" onSubmit={(e) => e.preventDefault()}>
                  {QUIZ_STEPS.map((step, stepIdx) => (
                    <div
                      key={step.number}
                      className={`c-quiz-form-step${quizStep === stepIdx ? ' is-active' : ''}`}
                    >
                      <div className="c-quiz-card">
                        <div className="c-quiz-card-top">
                          <div className="c-quiz-card-number">{step.number}</div>
                          <p className={`c-quiz-card-txt${step.number === 3 ? ' is-3' : ''}`}>{step.question}</p>
                        </div>
                        <div className="c-quiz-card-inputs-wr">
                          {step.options.map((opt, optIdx) => {
                            const isChecked = quizAnswers[stepIdx] === optIdx;
                            return (
                              <label
                                key={opt}
                                className="c-quiz-radion-btn-wr w-radio"
                                onClick={() => {
                                  setQuizAnswers((prev) => {
                                    const next = [...prev];
                                    next[stepIdx] = optIdx;
                                    return next;
                                  });
                                }}
                              >
                                <div
                                  className={`w-form-formradioinput w-form-formradioinput--inputType-custom c-quiz-radion-btn w-radio-input${
                                    isChecked ? ' w--redirected-checked' : ''
                                  }`}
                                />
                                <input
                                  type="radio"
                                  name={`Radio-${step.number}`}
                                  checked={isChecked}
                                  onChange={() => {}}
                                  style={{ opacity: 0, position: 'absolute', zIndex: -1 }}
                                />
                                <span className="c-quiz-radion-btn-txt w-form-label">{opt}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>

                      {stepIdx < QUIZ_STEPS.length - 1 ? (
                        <button
                          type="button"
                          className="button"
                          onClick={() => setQuizStep((s) => Math.min(s + 1, QUIZ_STEPS.length - 1))}
                        >
                          <div>Next</div>
                        </button>
                      ) : (
                        <a href="#match" className="button w-inline-block">
                          <div>Finish</div>
                        </a>
                      )}
                    </div>
                  ))}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="c-cta">
        <div className="page-padding">
          <div className="container">
            <div className="c-cta-wrap">
              <div className="c-cta-heading">
                <h2 anim-title-splide-up="" className="c-cta-title">
                  Sounds <span className="c-cta-title-span-1">like a</span>
                  <span className="c-cta-title-span-2"> match!</span>
                </h2>
                <div anim-splide-up="">
                  <Link to="/contact" className="button with-dark-shadow">
                    we should talk
                  </Link>
                </div>
              </div>
              <div className="c-cta-img-wr">
                <img
                  src="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a2fbfe3583ddc7ab65d7b0b_cta.avif"
                  loading="lazy"
                  width={990}
                  sizes="(max-width: 991px) 100vw, 990px"
                  alt=""
                  srcSet="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a2fbfe3583ddc7ab65d7b0b_cta-p-500.avif 500w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a2fbfe3583ddc7ab65d7b0b_cta-p-800.avif 800w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a2fbfe3583ddc7ab65d7b0b_cta-p-1080.avif 1080w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a2fbfe3583ddc7ab65d7b0b_cta-p-1600.avif 1600w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a2fbfe3583ddc7ab65d7b0b_cta.avif 1980w"
                  className="c-cta-img"
                />
                <img
                  src="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a2fc4d509b3bd73c0f30f3d_cta-mob.avif"
                  loading="lazy"
                  width={390}
                  sizes="(max-width: 479px) 100vw, 390px"
                  alt=""
                  srcSet="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a2fc4d509b3bd73c0f30f3d_cta-mob-p-500.avif 500w, https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a2fc4d509b3bd73c0f30f3d_cta-mob.avif 780w"
                  className="c-cta-img is-mob"
                />
              </div>
            </div>
          </div>
        </div>
        <div id="match" className="c-cta-anchor" />
      </section>
    </main>
  );
}
