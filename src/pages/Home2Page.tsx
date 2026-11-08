import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { SvgIcon } from '../components/SvgIcon';
import { RollingButton } from '../components/RollingButton';
import { FaqAccordion } from '../components/FaqAccordion';
import {
  HOME2_CAPABILITIES_TABS,
  PROJECTS_DATA,
  TOOLS_TICKER_ITEMS,
  EXPERIENCES_TIMELINE,
} from '../data/siteData';

export const Home2Page: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [slideIdx, setSlideIdx] = useState(0);

  const currentCap = HOME2_CAPABILITIES_TABS[activeTab] || HOME2_CAPABILITIES_TABS[0];

  const nextSlide = () => {
    setSlideIdx((prev) => (prev + 1) % PROJECTS_DATA.length);
  };
  const prevSlide = () => {
    setSlideIdx((prev) => (prev - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length);
  };

  const prevProject = PROJECTS_DATA[(slideIdx - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length];
  const activeProject = PROJECTS_DATA[slideIdx];
  const nextProject = PROJECTS_DATA[(slideIdx + 1) % PROJECTS_DATA.length];

  return (
    <div style={{ width: '100%', minHeight: '100vh', backgroundColor: '#ffffff' }}>
      <Header variant="bar" />

      {/* =========================================================
          SPLIT HERO (Desktop: 1440x741 below 96px bar, bg: #f0f0ff)
          ========================================================= */}
      <section
        aria-label="Hero"
        className="home2-hero-split"
        style={{
          width: '100%',
          minHeight: 741,
          borderBottom: '1px solid #1d1d1d',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          backgroundColor: '#f0f0ff',
        }}
      >
        {/* Left Soft Lavender Half (#f0f0ff) */}
        <div
          className="home2-hero-left"
          style={{
            backgroundColor: '#f0f0ff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '80px 40px',
          }}
        >
          <div
            style={{
              maxWidth: 490,
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <p
              className="fvs-500 home2-kicker"
              style={{
                fontSize: 19,
                lineHeight: '25.65px',
                color: '#1d1d1d',
                marginBottom: 30,
              }}
            >
              HI! I’M MEEKO
            </p>

            {/* Line 1: "I make" + [framer] pill */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexWrap: 'wrap',
                gap: 20,
                marginBottom: 4,
              }}
            >
              <h1
                className="fvs-500 home2-h1"
                style={{
                  fontSize: 68,
                  lineHeight: '69.7px',
                  letterSpacing: '-2.72px',
                  color: '#1d1d1d',
                }}
              >
                I make
              </h1>

              <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
                <div
                  className="home2-framer-pill"
                  style={{
                    height: 72,
                    padding: '0 30px 2px 30px',
                    backgroundColor: '#fbebea',
                    border: '1px solid #1d1d1d',
                    borderRadius: '60px 0px 80px 60px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span
                    className="fvs-400 home2-framer-pill-text"
                    style={{
                      fontSize: 62,
                      lineHeight: '55.8px',
                      letterSpacing: '-2.48px',
                      color: '#1d1d1d',
                    }}
                  >
                    framer
                  </span>
                </div>
                <div
                  style={{
                    position: 'absolute',
                    right: -23,
                    bottom: -4,
                    width: 26,
                    height: 31,
                    pointerEvents: 'none',
                  }}
                >
                  <SvgIcon id="svg-9178468_421" width={26} height={31} />
                </div>
              </div>
            </div>

            {/* Line 2: "work smartly." */}
            <h1
              className="fvs-500 home2-h1"
              style={{
                fontSize: 68,
                lineHeight: '69.7px',
                letterSpacing: '-2.72px',
                color: '#1d1d1d',
                marginBottom: 20,
              }}
            >
              work smartly.
            </h1>

            <p
              className="fvs-350 home2-hero-sub"
              style={{
                fontSize: 24,
                lineHeight: '34.8px',
                color: '#1d1d1d',
                marginBottom: 30,
              }}
            >
              Clean design, clever structure, and Framer that just works — that’s what I do best.
            </p>

            <RollingButton label="See My Works" to="#portfolio" height={57} />
          </div>
        </div>

        {/* Right Photo Half */}
        <div
          className="home2-hero-right"
          style={{
            position: 'relative',
            borderLeft: '1px solid #1d1d1d',
            minHeight: 741,
            backgroundColor: '#f7f7f7',
            overflow: 'hidden',
          }}
        >
          <img
            src="/assets/images/1C9goBob8jmjUEqTd1SnvyBvWI.jpg"
            alt="Meeko workspace"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />

          {/* Bottom-Left 98% HAPPY CLIENTS Pill */}
          <div
            className="home2-happy-pill"
            style={{
              position: 'absolute',
              left: 36,
              bottom: 31,
              height: 38,
              padding: '0 20px',
              backgroundColor: '#ffffff',
              border: '1px solid #1d1d1d',
              borderRadius: 20,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
            }}
          >
            <SvgIcon id="3517830682" width={19} height={19} />
            <span
              className="fvs-475"
              style={{
                fontSize: 15,
                lineHeight: '21px',
                color: '#1d1d1d',
              }}
            >
              98% HAPPY CLIENTS
            </span>
          </div>
        </div>
      </section>

      {/* =========================================================
          MY APPROACH BENTO SECTION (y=963)
          ========================================================= */}
      <section
        className="home2-section"
        style={{
          width: '100%',
          backgroundColor: '#ffffff',
          paddingTop: 160,
          paddingBottom: 160,
        }}
      >
        <div className="meeko-container">
          <div
            className="home2-section-header"
            style={{
              maxWidth: 600,
              margin: '0 auto 60px auto',
              textAlign: 'center',
            }}
          >
            <p
              className="fvs-475"
              style={{
                fontSize: 15,
                lineHeight: '21px',
                color: '#1d1d1d',
                marginBottom: 15,
              }}
            >
              MY APPROACH
            </p>
            <h2
              className="fvs-500 section-h2"
              style={{
                fontSize: 50,
                lineHeight: '56.25px',
                letterSpacing: '-2px',
                color: '#1d1d1d',
              }}
            >
              Ideas are just the beginning. I make them tangible.
            </h2>
          </div>

          {/* Bento Grid: 450px Left Image + 700px Right Cards */}
          <div
            className="home2-bento-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '450px 1fr',
              gap: 50,
              alignItems: 'flex-start',
            }}
          >
            {/* Left Portrait (450x600) */}
            <div
              className="home2-bento-portrait"
              style={{
                width: 450,
                height: 600,
                borderRadius: 20,
                border: '1px solid #1d1d1d',
                overflow: 'hidden',
              }}
            >
              <img
                src="/assets/images/jOmUKQsrLiNpYHd6QOBFVzfqcWU.jpg"
                alt="Meeko"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            </div>

            {/* Right Column */}
            <div
              className="home2-bento-right"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 35,
              }}
            >
              {/* Top Card: "Hey! That's me." */}
              <div
                className="home2-bento-card"
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #1d1d1d',
                  borderRadius: 20,
                  padding: 40,
                }}
              >
                <h2
                  className="fvs-500 home2-card-h2"
                  style={{
                    fontSize: 38,
                    lineHeight: '44.65px',
                    letterSpacing: '-1.14px',
                    color: '#1d1d1d',
                    marginBottom: 15,
                  }}
                >
                  Hey! That’s me.
                </h2>
                <p
                  className="fvs-375"
                  style={{
                    fontSize: 18,
                    lineHeight: '27.9px',
                    color: '#1d1d1d',
                    marginBottom: 25,
                  }}
                >
                  I’m Meeko, a multidisciplinary designer focused on creating thoughtful, well structured digital experiences. I approach each project with a balance of strategy, creativity, and efficiency, prioritizing clarity and results.
                </p>

                <div
                  className="home2-check-grid"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, 1fr)',
                    gap: '15px 30px',
                  }}
                >
                  {[
                    'Innovative Thinking',
                    'Rapid Solutions',
                    'Wholistic Approach',
                    'Talent-focused',
                  ].map((item) => (
                    <div
                      key={item}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                      }}
                    >
                      <SvgIcon id="svg717797307_586" width={14} height={12} />
                      <h5
                        className="fvs-500"
                        style={{
                          fontSize: 18,
                          lineHeight: '24px',
                          color: '#1d1d1d',
                        }}
                      >
                        {item}
                      </h5>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom 2 Cards: "10+ Design Awards" + "My Skills" */}
              <div
                className="home2-bento-subgrid"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 35,
                  flex: 1,
                }}
              >
                {/* 10+ Design Awards */}
                <div
                  className="home2-bento-card"
                  style={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #1d1d1d',
                    borderRadius: 20,
                    padding: 40,
                    minHeight: 320,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <p
                    className="stat-number-outlined"
                    style={{
                      fontSize: 54,
                      lineHeight: '54px',
                      color: '#e3e3ff',
                      marginBottom: 20,
                    }}
                  >
                    10+
                  </p>
                  <div>
                    <h3
                      className="fvs-500"
                      style={{
                        fontSize: 22,
                        lineHeight: '28px',
                        color: '#1d1d1d',
                        marginBottom: 10,
                      }}
                    >
                      Design Awards
                    </h3>
                    <p
                      className="fvs-375"
                      style={{
                        fontSize: 18,
                        lineHeight: '27.9px',
                        color: '#1d1d1d',
                      }}
                    >
                      Recognized through multiple awards for thoughtful, high quality design solutions.
                    </p>
                  </div>
                </div>

                {/* My Skills */}
                <div
                  className="home2-bento-card"
                  style={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #1d1d1d',
                    borderRadius: 20,
                    padding: 40,
                    minHeight: 320,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <h3
                    className="fvs-500"
                    style={{
                      fontSize: 22,
                      lineHeight: '28px',
                      color: '#1d1d1d',
                      marginBottom: 20,
                    }}
                  >
                    My Skills
                  </h3>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                    {[
                      { name: 'Framer', pct: 95, bg: '#e3f2ff' },
                      { name: 'Web Design', pct: 90, bg: '#dbf5f0' },
                      { name: 'Wordpress', pct: 85, bg: '#fbebea' },
                    ].map((s) => (
                      <div key={s.name}>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginBottom: 6,
                          }}
                        >
                          <span className="fvs-375" style={{ fontSize: 16 }}>
                            {s.name}
                          </span>
                          <span style={{ fontFamily: 'var(--font-urbanist)', fontSize: 16 }}>
                            {s.pct}%
                          </span>
                        </div>
                        <div
                          style={{
                            width: '100%',
                            height: 10,
                            border: '1px solid #1d1d1d',
                            borderRadius: 10,
                            overflow: 'hidden',
                          }}
                        >
                          <div
                            style={{
                              width: `${s.pct}%`,
                              height: '100%',
                              backgroundColor: s.bg,
                              borderRight: '1px solid #1d1d1d',
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          MY CAPABILITIES INTERACTIVE TABS (y=2008)
          ========================================================= */}
      <section
        className="home2-cap-section"
        style={{
          width: '100%',
          backgroundColor: '#ffffff',
          paddingBottom: 160,
        }}
      >
        <div className="meeko-container">
          <div
            className="home2-section-header"
            style={{
              maxWidth: 600,
              margin: '0 auto 55px auto',
              textAlign: 'center',
            }}
          >
            <p
              className="fvs-475"
              style={{
                fontSize: 15,
                lineHeight: '21px',
                color: '#1d1d1d',
                marginBottom: 15,
              }}
            >
              MY CAPABILITIES
            </p>
            <h2
              className="fvs-500 section-h2"
              style={{
                fontSize: 50,
                lineHeight: '56.25px',
                letterSpacing: '-2px',
                color: '#1d1d1d',
              }}
            >
              Where design meets ideas, real results follow.
            </h2>
          </div>

          {/* Top Folder Tabs */}
          <div
            className="home2-tabs-row"
            style={{
              display: 'flex',
              justifyContent: 'flex-start',
              paddingLeft: 15,
              gap: 10,
              marginBottom: -1,
              position: 'relative',
              zIndex: 2,
              flexWrap: 'wrap',
            }}
          >
            {HOME2_CAPABILITIES_TABS.map((t, idx) => {
              const isAct = idx === activeTab;
              const inactiveBgs = ['#fbebea', '#e3f2ff', '#e3e3ff'];
              return (
                <button
                  key={t.tab}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className={`fvs-500 home2-tab-btn ${isAct ? 'active-tab' : ''}`}
                  style={{
                    height: 56,
                    padding: '0 35px',
                    backgroundColor: isAct ? '#ffffff' : inactiveBgs[idx] || '#e3e3ff',
                    border: '1px solid #1d1d1d',
                    borderBottom: isAct ? '1px solid #ffffff' : '1px solid #1d1d1d',
                    borderRadius: '20px 20px 0 0',
                    fontSize: 20,
                    lineHeight: '26px',
                    color: '#1d1d1d',
                    cursor: 'pointer',
                  }}
                >
                  {t.tab}
                </button>
              );
            })}
          </div>

          {/* Main Tab Panel Card */}
          <div
            className="home2-cap-panel"
            style={{
              width: '100%',
              backgroundColor: '#ffffff',
              border: '1px solid #1d1d1d',
              borderRadius: 20,
              padding: 60,
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: 90,
            }}
          >
            {/* Left Summary (400px) */}
            <div style={{ maxWidth: 400, width: '100%' }}>
              <p
                className="fvs-375"
                style={{
                  fontSize: 18,
                  lineHeight: '27.9px',
                  color: '#1d1d1d',
                  marginBottom: 14,
                }}
              >
                ({currentCap.num})
              </p>
              <h2
                className="fvs-500 home2-card-h2"
                style={{
                  fontSize: 38,
                  lineHeight: '44.65px',
                  letterSpacing: '-1.14px',
                  color: '#1d1d1d',
                  marginBottom: 15,
                }}
              >
                {currentCap.title}
              </h2>
              <p
                className="fvs-375"
                style={{
                  fontSize: 18,
                  lineHeight: '27.9px',
                  color: '#1d1d1d',
                  marginBottom: 35,
                }}
              >
                {currentCap.description}
              </p>
              <RollingButton label="Learn More" to="/contact" height={54} />
            </div>

            {/* Right Sub-Items (590px) */}
            <div
              style={{
                maxWidth: 590,
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {currentCap.items.map((sub, i) => (
                <div
                  key={sub.title}
                  style={{
                    paddingTop: i === 0 ? 0 : 28,
                    paddingBottom: i === currentCap.items.length - 1 ? 0 : 28,
                    borderBottom:
                      i === currentCap.items.length - 1
                        ? 'none'
                        : '1px solid rgba(29, 29, 29, 0.2)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      marginBottom: 10,
                    }}
                  >
                    <SvgIcon id={sub.iconId} width={24} height={24} />
                    <h3
                      className="fvs-500"
                      style={{
                        fontSize: 22,
                        lineHeight: '28px',
                        color: '#1d1d1d',
                      }}
                    >
                      {sub.title}
                    </h3>
                  </div>
                  <p
                    className="fvs-375"
                    style={{
                      fontSize: 18,
                      lineHeight: '27.9px',
                      color: '#1d1d1d',
                    }}
                  >
                    {sub.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          DARK WORKS CAROUSEL & BRAND LOGOS (bg: #1d1d1d)
          ========================================================= */}
      <section
        id="portfolio"
        className="home2-section"
        style={{
          width: '100%',
          backgroundColor: '#1d1d1d',
          color: '#ffffff',
          paddingTop: 160,
          paddingBottom: 160,
          overflow: 'hidden',
        }}
      >
        <div className="meeko-container">
          <div
            className="home2-section-header"
            style={{
              maxWidth: 550,
              margin: '0 auto 60px auto',
              textAlign: 'center',
            }}
          >
            <p
              className="fvs-475"
              style={{
                fontSize: 15,
                lineHeight: '21px',
                color: '#ffffff',
                marginBottom: 15,
              }}
            >
              MY WORKS
            </p>
            <h2
              className="fvs-500 section-h2"
              style={{
                fontSize: 50,
                lineHeight: '56.25px',
                letterSpacing: '-2px',
                color: '#ffffff',
              }}
            >
              Transforming bold ideas into timeless designs.
            </h2>
          </div>
        </div>

        {/* 3-Card Browser Window Slideshow */}
        <div
          className="home2-carousel-track"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 30,
            marginBottom: 38,
          }}
        >
          {[prevProject, activeProject, nextProject].map((proj, idx) => (
            <Link
              key={`${proj.slug}-${idx}`}
              to={`/projects/${proj.slug}`}
              className={`hover-zoom-wrap home2-carousel-card ${idx === 1 ? 'active-slide' : 'side-slide'}`}
              style={{
                width: 800,
                flexShrink: 0,
                backgroundColor: '#ffffff',
                borderRadius: 20,
                border: '1px solid #1d1d1d',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Top Browser Window Bar */}
              <div
                className="home2-slide-bar"
                style={{
                  width: '100%',
                  height: 37,
                  backgroundColor: '#f7f7f7',
                  borderBottom: '1px solid #1d1d1d',
                  display: 'flex',
                  alignItems: 'center',
                  paddingLeft: 18,
                  gap: 4,
                  flexShrink: 0,
                }}
              >
                <span className="home2-slide-dot" style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#fc625d', display: 'inline-block' }} />
                <span className="home2-slide-dot" style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#fcbb40', display: 'inline-block' }} />
                <span className="home2-slide-dot" style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#4cb155', display: 'inline-block' }} />
              </div>
              <div className="home2-slide-img-wrap" style={{ width: '100%', height: 583, overflow: 'hidden' }}>
                <img
                  src={proj.gridImage}
                  alt={proj.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
              </div>
            </Link>
          ))}
        </div>

        {/* Carousel Prev / Next Controls */}
        <div
          className="home2-carousel-nav"
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 10,
            marginBottom: 115,
          }}
        >
          <button
            type="button"
            aria-label="Previous project"
            onClick={prevSlide}
            style={{
              width: 46,
              height: 46,
              borderRadius: 10,
              border: '1px solid #1d1d1d',
              backgroundColor: '#ffffff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <img
              src="/assets/images/Vm1hlk0qZd4gU3ULO6vNiwzZMQ.png"
              alt="Previous"
              style={{ width: 20, height: 20 }}
            />
          </button>
          <button
            type="button"
            aria-label="Next project"
            onClick={nextSlide}
            style={{
              width: 46,
              height: 46,
              borderRadius: 10,
              border: '1px solid #1d1d1d',
              backgroundColor: '#ffffff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <img
              src="/assets/images/dwG5WMBTBDjLSp7Yuy3wGnwg.png"
              alt="Next"
              style={{ width: 20, height: 20 }}
            />
          </button>
        </div>

        {/* Brands I Worked With (7 White SVG Logos) */}
        <div className="meeko-container" style={{ textAlign: 'center' }}>
          <p
            className="fvs-475"
            style={{
              fontSize: 15,
              lineHeight: '21px',
              color: '#ffffff',
              marginBottom: 40,
            }}
          >
            BRANDS I WORKED WITH
          </p>

          <div
            className="home2-brands-grid"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '45px 70px',
              maxWidth: 920,
              margin: '0 auto',
            }}
          >
            <SvgIcon id="svg543555115_7233" width={160} height={33} />
            <SvgIcon id="svg-1448392147_5334" width={140} height={38} />
            <SvgIcon id="svg1727909802_3739" width={159} height={26} />
            <SvgIcon id="svg-370464533_2303" width={116} height={33} />
            <SvgIcon id="svg2116849973_6291" width={159} height={29} />
            <SvgIcon id="svg1984172390_10661" width={155} height={30} />
            <SvgIcon id="svg2067161077_7936" width={159} height={30} />
          </div>
        </div>
      </section>

      {/* =========================================================
          HOW IT WORKS 4-CORNER DIAGRAM & TOOLS MARQUEE (bg: #f0f0ff)
          ========================================================= */}
      <section
        className="home2-section"
        style={{
          width: '100%',
          backgroundColor: '#f0f0ff',
          borderTop: '1px solid #1d1d1d',
          borderBottom: '1px solid #1d1d1d',
          paddingTop: 160,
          paddingBottom: 160,
          overflow: 'hidden',
        }}
      >
        <div className="meeko-container">
          <div
            className="home2-section-header"
            style={{
              maxWidth: 600,
              margin: '0 auto 60px auto',
              textAlign: 'center',
            }}
          >
            <p
              className="fvs-475"
              style={{
                fontSize: 15,
                lineHeight: '21px',
                color: '#1d1d1d',
                marginBottom: 15,
              }}
            >
              HOW IT WORKS?
            </p>
            <h2
              className="fvs-500 section-h2"
              style={{
                fontSize: 50,
                lineHeight: '56.25px',
                letterSpacing: '-2px',
                color: '#1d1d1d',
              }}
            >
              High-quality work with real value considered.
            </h2>
          </div>

          {/* 3-Column Cross Diagram with Curved Corner Lines */}
          <div
            className="home2-process-cross"
            style={{
              display: 'grid',
              gridTemplateColumns: '360px 370px 360px',
              justifyContent: 'space-between',
              gap: 55,
              alignItems: 'center',
              position: 'relative',
              marginBottom: 100,
            }}
          >
            {/* Left Column: (04) Polishing the Outcome */}
            <div className="home2-process-col-04" style={{ position: 'relative' }}>
              <div
                className="desktop-only"
                style={{
                  position: 'absolute',
                  right: -25,
                  top: -95,
                  width: 86,
                  height: 66,
                }}
              >
                <SvgIcon id="svg-1921017647_553" width={86} height={66} />
              </div>
              <div
                className="home2-process-card"
                style={{
                  backgroundColor: '#dbf5f0',
                  border: '1px solid #1d1d1d',
                  borderRadius: 20,
                  padding: 40,
                  minHeight: 334,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 30,
                  }}
                >
                  <div
                    style={{
                      width: 72,
                      height: 72,
                      borderRadius: '50%',
                      backgroundColor: '#ffffff',
                      border: '1px solid #1d1d1d',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <SvgIcon id="4100062102" width={44} height={44} />
                  </div>
                  <span className="fvs-375" style={{ fontSize: 18 }}>
                    (04)
                  </span>
                </div>
                <h3 className="fvs-500" style={{ fontSize: 22, marginBottom: 12 }}>
                  Polishing the Outcome
                </h3>
                <p className="fvs-375" style={{ fontSize: 18, lineHeight: '27.9px' }}>
                  Refining visuals and performance to prepare the product for a confident launch.
                </p>
              </div>
              <div
                className="desktop-only"
                style={{
                  position: 'absolute',
                  right: -25,
                  bottom: -90,
                  width: 85,
                  height: 60,
                }}
              >
                <SvgIcon id="svg1111503875_303" width={85} height={60} />
              </div>
            </div>

            {/* Center Column: (01) Problem Framing + (03) Testing the Experience */}
            <div className="home2-process-col-center" style={{ display: 'flex', flexDirection: 'column', gap: 60 }}>
              <div
                className="home2-process-card home2-process-card-01"
                style={{
                  backgroundColor: '#fbebea',
                  border: '1px solid #1d1d1d',
                  borderRadius: 20,
                  padding: 40,
                  minHeight: 334,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 30,
                  }}
                >
                  <div
                    style={{
                      width: 72,
                      height: 72,
                      borderRadius: '50%',
                      backgroundColor: '#ffffff',
                      border: '1px solid #1d1d1d',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <SvgIcon id="810259053" width={44} height={44} />
                  </div>
                  <span className="fvs-375" style={{ fontSize: 18 }}>
                    (01)
                  </span>
                </div>
                <h3 className="fvs-500" style={{ fontSize: 22, marginBottom: 12 }}>
                  Problem Framing
                </h3>
                <p className="fvs-375" style={{ fontSize: 18, lineHeight: '27.9px' }}>
                  Researching user needs and behaviors and defining clear directions before design begins.
                </p>
              </div>

              <div
                className="home2-process-card home2-process-card-03"
                style={{
                  backgroundColor: '#ffe3fb',
                  border: '1px solid #1d1d1d',
                  borderRadius: 20,
                  padding: 40,
                  minHeight: 334,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 30,
                  }}
                >
                  <div
                    style={{
                      width: 72,
                      height: 72,
                      borderRadius: '50%',
                      backgroundColor: '#ffffff',
                      border: '1px solid #1d1d1d',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <SvgIcon id="3256500994" width={44} height={44} />
                  </div>
                  <span className="fvs-375" style={{ fontSize: 18 }}>
                    (03)
                  </span>
                </div>
                <h3 className="fvs-500" style={{ fontSize: 22, marginBottom: 12 }}>
                  Testing the Experience
                </h3>
                <p className="fvs-375" style={{ fontSize: 18, lineHeight: '27.9px' }}>
                  Creating interactive prototypes to test ideas and refine usability through real feedback.
                </p>
              </div>
            </div>

            {/* Right Column: (02) Shaping the Idea */}
            <div className="home2-process-col-02" style={{ position: 'relative' }}>
              <div
                className="desktop-only"
                style={{
                  position: 'absolute',
                  left: -25,
                  top: -90,
                  width: 85,
                  height: 60,
                }}
              >
                <SvgIcon id="svg-299430846_303" width={85} height={60} />
              </div>
              <div
                className="home2-process-card"
                style={{
                  backgroundColor: '#e3f2ff',
                  border: '1px solid #1d1d1d',
                  borderRadius: 20,
                  padding: 40,
                  minHeight: 334,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 30,
                  }}
                >
                  <div
                    style={{
                      width: 72,
                      height: 72,
                      borderRadius: '50%',
                      backgroundColor: '#ffffff',
                      border: '1px solid #1d1d1d',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <SvgIcon id="1537280569" width={44} height={44} />
                  </div>
                  <span className="fvs-375" style={{ fontSize: 18 }}>
                    (02)
                  </span>
                </div>
                <h3 className="fvs-500" style={{ fontSize: 22, marginBottom: 12 }}>
                  Shaping the Idea
                </h3>
                <p className="fvs-375" style={{ fontSize: 18, lineHeight: '27.9px' }}>
                  Shaping ideas into concepts, structuring flows and features around real user goals.
                </p>
              </div>
              <div
                className="desktop-only"
                style={{
                  position: 'absolute',
                  left: -25,
                  bottom: -90,
                  width: 85,
                  height: 60,
                }}
              >
                <SvgIcon id="svg343127063_306" width={85} height={60} />
              </div>
            </div>
          </div>

          {/* Tools Behind The Work Marquee */}
          <div style={{ textAlign: 'center' }}>
            <p
              className="fvs-475"
              style={{
                fontSize: 15,
                lineHeight: '21px',
                color: '#1d1d1d',
                marginBottom: 35,
              }}
            >
              TOOLS BEHIND THE WORK
            </p>
          </div>
        </div>

        <div style={{ overflow: 'hidden', width: '100%' }}>
          <div className="marquee-track" style={{ gap: 20 }}>
            {[...TOOLS_TICKER_ITEMS, ...TOOLS_TICKER_ITEMS, ...TOOLS_TICKER_ITEMS].map(
              (tool, i) => (
                <div
                  key={`${tool.name}-${i}`}
                  style={{
                    height: 62,
                    padding: '0 25px',
                    backgroundColor: '#ffffff',
                    border: '1px solid #1d1d1d',
                    borderRadius: 30,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    marginRight: 20,
                  }}
                >
                  <SvgIcon id={tool.iconId} width={24} height={24} />
                  <span className="fvs-500" style={{ fontSize: 20, color: '#1d1d1d' }}>
                    {tool.name}
                  </span>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* =========================================================
          MY EXPERIENCES TIMELINE (bg: #ffffff)
          ========================================================= */}
      <section
        className="home2-section"
        style={{
          width: '100%',
          backgroundColor: '#ffffff',
          paddingTop: 160,
          paddingBottom: 160,
        }}
      >
        <div className="meeko-container">
          <div
            className="home2-section-header"
            style={{
              maxWidth: 600,
              margin: '0 auto 60px auto',
              textAlign: 'center',
            }}
          >
            <p
              className="fvs-475"
              style={{
                fontSize: 15,
                lineHeight: '21px',
                color: '#1d1d1d',
                marginBottom: 15,
              }}
            >
              MY EXPERIENCES
            </p>
            <h2
              className="fvs-500 section-h2"
              style={{
                fontSize: 50,
                lineHeight: '56.25px',
                letterSpacing: '-2px',
                color: '#1d1d1d',
              }}
            >
              Professional experience that defines my approach.
            </h2>
          </div>

          {/* Alternating Experience Cards */}
          <div
            className="home2-exp-list"
            style={{
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              gap: 30,
              paddingTop: 30,
              paddingBottom: 30,
              marginBottom: 60,
            }}
          >
            {/* Vertical Timeline Line (Center on Desktop, Left on Tablet) */}
            <div
              className="home2-exp-line"
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: '50%',
                width: 1,
                backgroundColor: '#1d1d1d',
              }}
            />

            {EXPERIENCES_TIMELINE.map((exp) => {
              const isRight = exp.side === 'right';
              return (
                <div
                  key={exp.role}
                  className={`home2-exp-row ${isRight ? 'row-right' : 'row-left'}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: isRight ? 'flex-end' : 'flex-start',
                    width: '100%',
                    position: 'relative',
                  }}
                >
                  {/* Timeline Connector & Dot Marker (Desktop & Tablet) */}
                  <div
                    className={`home2-exp-marker ${isRight ? 'marker-right' : 'marker-left'}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      flexDirection: isRight ? 'row' : 'row-reverse',
                      width: 60,
                      flexShrink: 0,
                    }}
                  >
                    <div
                      className="home2-exp-connector"
                      style={{
                        width: 50,
                        height: 1,
                        backgroundColor: '#1d1d1d',
                      }}
                    />
                    <div
                      className="home2-exp-dot"
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: '50%',
                        backgroundColor: exp.badgeBg,
                        border: '1px solid #1d1d1d',
                        flexShrink: 0,
                      }}
                    />
                  </div>

                  {/* Experience Card (540px on Desktop, 680px on Tablet, 100% on Mobile) */}
                  <div
                    className="home2-exp-card"
                    style={{
                      width: 540,
                      backgroundColor: '#ffffff',
                      border: '1px solid #1d1d1d',
                      borderRadius: 20,
                      padding: '60px 45px 45px 45px',
                      position: 'relative',
                    }}
                  >
                    {/* Overlapping Top Date Badge (top: -23px) */}
                    <div
                      className="fvs-475 home2-exp-badge"
                      style={{
                        position: 'absolute',
                        top: -23,
                        left: 45,
                        height: 46,
                        padding: '0 22px',
                        backgroundColor: exp.badgeBg,
                        border: '1px solid #1d1d1d',
                        borderRadius: 10,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 16,
                        lineHeight: '21px',
                        color: '#1d1d1d',
                      }}
                    >
                      {exp.period}
                    </div>

                    <h3 className="fvs-500" style={{ fontSize: 22, lineHeight: '28px', marginBottom: 10 }}>
                      {exp.role}
                    </h3>
                    <p
                      className="fvs-475"
                      style={{
                        fontSize: 15,
                        lineHeight: '21px',
                        color: '#1d1d1d',
                        marginBottom: 25,
                      }}
                    >
                      {exp.location}
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
                      {exp.bullets.map((b) => (
                        <div
                          key={b}
                          style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}
                        >
                          <div style={{ marginTop: 8, flexShrink: 0 }}>
                            <SvgIcon id="svg717797307_586" width={14} height={12} />
                          </div>
                          <p className="fvs-375" style={{ fontSize: 18, lineHeight: '27.9px' }}>
                            {b}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="home2-cv-wrap" style={{ display: 'flex', justifyContent: 'center' }}>
            <RollingButton label="Check my CV" href="https://www.linkedin.com/" height={54} />
          </div>
        </div>
      </section>

      {/* =========================================================
          FACTS 3-STAT CARD (Split Background: Top 50% #ffffff, Bottom 50% #f0f0ff)
          ========================================================= */}
      <div
        className="home2-facts-band"
        style={{
          width: '100%',
          position: 'relative',
          backgroundColor: '#f0f0ff',
          padding: '0 30px',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '50%',
            backgroundColor: '#ffffff',
            borderBottom: '1px solid #1d1d1d',
            zIndex: 0,
          }}
        />
        <div className="meeko-container" style={{ position: 'relative', zIndex: 2, padding: 0 }}>
          <div
            className="home2-three-stats"
            style={{
              maxWidth: 1040,
              margin: '0 auto',
              backgroundColor: '#ffffff',
              border: '1px solid #1d1d1d',
              borderRadius: 20,
              padding: 60,
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 60,
              textAlign: 'center',
            }}
          >
            {[
              {
                val: '15',
                fill: '#dbf5f0',
                title: 'Years Experience',
                sub: 'Over a decade building\nimpactful products.',
              },
              {
                val: '80+',
                fill: '#e3e3ff',
                title: 'Projects Done',
                sub: 'From concept to launch\nwith tangible impact.',
              },
              {
                val: '98%',
                fill: '#fbebea',
                title: 'Client Satisfaction',
                sub: 'Consistent quality that\nbuilds lasting trust.',
              },
            ].map((st, idx) => (
              <div
                key={st.title}
                className={`home2-stat-col ${idx > 0 ? 'has-divider' : ''}`}
                style={{
                  position: 'relative',
                }}
              >
                <p
                  className="stat-number-outlined"
                  style={{ color: st.fill, marginBottom: 14 }}
                >
                  {st.val}
                </p>
                <h3 className="fvs-500" style={{ fontSize: 22, marginBottom: 8 }}>
                  {st.title}
                </h3>
                <p
                  className="fvs-375"
                  style={{ fontSize: 18, lineHeight: '27.9px', whiteSpace: 'pre-line' }}
                >
                  {st.sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* =========================================================
          FAQ SECTION (bg: #f0f0ff)
          ========================================================= */}
      <section
        className="home2-section"
        style={{
          width: '100%',
          backgroundColor: '#f0f0ff',
          paddingTop: 160,
          paddingBottom: 160,
        }}
      >
        <div className="meeko-container">
          <div
            className="home2-section-header"
            style={{
              maxWidth: 600,
              margin: '0 auto 55px auto',
              textAlign: 'center',
            }}
          >
            <p
              className="fvs-475"
              style={{
                fontSize: 15,
                lineHeight: '21px',
                color: '#1d1d1d',
                marginBottom: 15,
              }}
            >
              FAQ
            </p>
            <h2
              className="fvs-500 section-h2"
              style={{
                fontSize: 50,
                lineHeight: '56.25px',
                letterSpacing: '-2px',
                color: '#1d1d1d',
              }}
            >
              Questions you might have before we begin.
            </h2>
          </div>

          <FaqAccordion />
        </div>
      </section>

      <Footer showTopBadge={true} badgeBg="#ffe7a9" />

      <style>{`
        .home2-exp-row.row-left {
          flex-direction: row-reverse;
        }
        .home2-stat-col.has-divider::before {
          content: '';
          position: absolute;
          left: -30px;
          top: 0;
          bottom: 0;
          width: 1px;
          background-color: #1d1d1d;
        }
        @media (max-width: 1299.98px) {
          .home2-hero-split {
            grid-template-columns: 1fr !important;
            min-height: auto !important;
          }
          .home2-hero-right {
            order: -1 !important;
            border-left: none !important;
            border-bottom: 1px solid #1d1d1d !important;
            height: 600px !important;
            min-height: 600px !important;
          }
          .home2-hero-left {
            padding: 120px 30px !important;
          }
          .home2-h1 {
            font-size: 64px !important;
            line-height: 1.025em !important;
            letter-spacing: -0.04em !important;
          }
          .home2-framer-pill-text {
            font-size: 58px !important;
          }
          .home2-hero-sub {
            font-size: 22px !important;
            line-height: 1.45em !important;
          }
          .home2-section {
            padding-top: 140px !important;
            padding-bottom: 140px !important;
          }
          .home2-cap-section {
            padding-bottom: 140px !important;
          }
          .home2-bento-grid {
            grid-template-columns: 1fr !important;
            gap: 35px !important;
          }
          .home2-bento-portrait {
            width: 450px !important;
            max-width: 100% !important;
            height: 600px !important;
            margin: 0 auto !important;
          }
          .home2-bento-right,
          .home2-bento-subgrid {
            gap: 35px !important;
          }
          .home2-card-h2 {
            font-size: 34px !important;
            line-height: 1.175em !important;
          }
          .home2-cap-panel {
            flex-direction: column !important;
            padding: 40px !important;
            gap: 60px !important;
          }
          .home2-carousel-track {
            gap: 30px !important;
          }
          .home2-carousel-card {
            width: 520px !important;
          }
          .home2-slide-bar {
            height: 24px !important;
          }
          .home2-slide-img-wrap {
            height: 379px !important;
          }
          .home2-carousel-nav {
            margin-bottom: 115px !important;
          }
          .home2-brands-grid {
            gap: 35px 50px !important;
          }
          .home2-process-cross {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 30px !important;
            margin-bottom: 80px !important;
          }
          .home2-process-col-center {
            display: contents !important;
          }
          .home2-process-card-01 {
            order: 1 !important;
          }
          .home2-process-col-02 {
            order: 2 !important;
          }
          .home2-process-card-03 {
            order: 3 !important;
          }
          .home2-process-col-04 {
            order: 4 !important;
          }
          .home2-exp-line {
            left: 0 !important;
          }
          .home2-exp-row,
          .home2-exp-row.row-left,
          .home2-exp-row.row-right {
            flex-direction: row !important;
            justify-content: flex-start !important;
          }
          .home2-exp-marker,
          .home2-exp-marker.marker-left,
          .home2-exp-marker.marker-right {
            flex-direction: row !important;
            width: 70px !important;
          }
          .home2-exp-card {
            width: calc(100% - 70px) !important;
            padding: 50px 35px 35px 35px !important;
          }
          .home2-exp-badge {
            left: 35px !important;
          }
          .home2-three-stats {
            padding: 50px 40px !important;
            gap: 40px !important;
          }
          .home2-stat-col.has-divider::before {
            left: -20px !important;
          }
        }
        @media (max-width: 809.98px) {
          .home2-hero-left {
            padding: 100px 20px !important;
          }
          .home2-kicker {
            font-size: 17px !important;
          }
          .home2-h1 {
            font-size: 50px !important;
            line-height: 1.05em !important;
            letter-spacing: -0.05em !important;
          }
          .home2-framer-pill {
            height: 63px !important;
            padding: 0 20px 2px 20px !important;
          }
          .home2-framer-pill-text {
            font-size: 46px !important;
            line-height: 44px !important;
          }
          .home2-hero-sub {
            font-size: 20px !important;
            line-height: 1.45em !important;
          }
          .home2-section {
            padding-top: 100px !important;
            padding-bottom: 100px !important;
          }
          .home2-cap-section {
            padding-bottom: 100px !important;
          }
          .home2-section-header {
            margin-bottom: 40px !important;
          }
          .section-h2 {
            font-size: 34px !important;
            line-height: 1.125em !important;
            letter-spacing: -0.04em !important;
          }
          .home2-bento-grid,
          .home2-bento-right {
            gap: 30px !important;
          }
          .home2-bento-portrait {
            width: 100% !important;
            height: 430px !important;
          }
          .home2-bento-card {
            padding: 30px !important;
            min-height: 0 !important;
          }
          .home2-card-h2 {
            font-size: 28px !important;
            line-height: 1.2em !important;
          }
          .home2-check-grid,
          .home2-bento-subgrid {
            grid-template-columns: 1fr !important;
          }
          .home2-tabs-row {
            flex-direction: column !important;
            padding-left: 0 !important;
            gap: 10px !important;
            margin-bottom: 30px !important;
          }
          .home2-tab-btn {
            width: 100% !important;
            height: 56px !important;
            padding: 0 35px !important;
            border-radius: 20px !important;
            border: 1px solid #1d1d1d !important;
            font-size: 20px !important;
          }
          .home2-cap-panel {
            padding: 30px !important;
            gap: 50px !important;
          }
          .home2-carousel-card {
            width: 330px !important;
          }
          .home2-slide-bar {
            height: 15px !important;
            padding-left: 10px !important;
          }
          .home2-slide-dot {
            width: 5px !important;
            height: 5px !important;
          }
          .home2-slide-img-wrap {
            height: 240px !important;
          }
          .home2-carousel-nav {
            margin-bottom: 80px !important;
          }
          .home2-brands-grid {
            gap: 30px 30px !important;
          }
          .home2-brands-grid svg {
            max-width: 130px !important;
            height: auto !important;
          }
          .home2-process-cross {
            grid-template-columns: 1fr !important;
          }
          .home2-process-card {
            padding: 40px !important;
            min-height: 0 !important;
          }
          .home2-exp-list {
            gap: 60px !important;
          }
          .home2-exp-line,
          .home2-exp-marker {
            display: none !important;
          }
          .home2-exp-card {
            width: 100% !important;
            padding: 50px 35px 35px 35px !important;
          }
          .home2-three-stats {
            grid-template-columns: 1fr !important;
            padding: 40px 30px !important;
            gap: 40px !important;
          }
          .home2-stat-col.has-divider::before {
            left: 0 !important;
            right: 0 !important;
            top: -20px !important;
            bottom: auto !important;
            width: 100% !important;
            height: 1px !important;
          }
        }
      `}</style>
    </div>
  );
};
