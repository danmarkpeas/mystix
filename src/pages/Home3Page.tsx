import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { SvgIcon } from '../components/SvgIcon';
import { RollingButton } from '../components/RollingButton';
import { ProcessAndStats } from '../components/ProcessAndStats';
import {
  HOME3_VALUE_CARDS,
  PROJECTS_DATA,
  HOME3_TESTIMONIALS,
  BLOG_POSTS,
} from '../data/siteData';

const TICKER_WORDS = [
  'Art Direction',
  'UX & UI Design',
  'Print & Packaging',
  'Mobile Design',
  'No-code Design',
  'CMS Integration',
  'Custom Website',
  'Brand Strategy',
  'Visual Identity',
];

export const Home3Page: React.FC = () => {
  const [testiIdx, setTestiIdx] = useState(0);

  const visibleTestimonials = [
    HOME3_TESTIMONIALS[testiIdx % HOME3_TESTIMONIALS.length],
    HOME3_TESTIMONIALS[(testiIdx + 1) % HOME3_TESTIMONIALS.length],
    HOME3_TESTIMONIALS[(testiIdx + 2) % HOME3_TESTIMONIALS.length],
  ];

  const featuredBlog = BLOG_POSTS[0];
  const sideBlogs = BLOG_POSTS.slice(1, 4);

  return (
    <div style={{ width: '100%', minHeight: '100vh', backgroundColor: '#ffffff', overflowX: 'clip' }}>
      <Header variant="bar" />

      {/* =========================================================
          SPLIT HERO (Left White + Right Blush #fbebea)
          ========================================================= */}
      <section
        className="home3-hero-split"
        style={{
          width: '100%',
          minHeight: 707,
          borderBottom: '1px solid #1d1d1d',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
        }}
      >
        {/* Left White Half */}
        <div
          className="home3-hero-left"
          style={{
            backgroundColor: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '80px 40px',
          }}
        >
          <div
            style={{
              maxWidth: 440,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <p
              className="fvs-500 home3-kicker"
              style={{
                fontSize: 19,
                lineHeight: '25.65px',
                color: '#1d1d1d',
                marginBottom: 24,
              }}
            >
              HI! I’M MEEKO
            </p>
            <h1
              className="fvs-500 home3-h1"
              style={{
                fontSize: 68,
                lineHeight: '69.7px',
                letterSpacing: '-2.72px',
                color: '#1d1d1d',
                marginBottom: 18,
              }}
            >
              Turning bold
              <br />
              ideas forward
              <br />
              with
            </h1>

            {/* [impact] Pill Badge */}
            <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
              <div
                className="home3-impact-pill"
                style={{
                  height: 78,
                  padding: '0 32px 6px 32px',
                  backgroundColor: '#fbebea',
                  border: '1px solid #1d1d1d',
                  borderRadius: '60px 0px 80px 60px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <h2
                  className="fvs-400 home3-impact-pill-text"
                  style={{
                    fontSize: 62,
                    lineHeight: '55.8px',
                    letterSpacing: '-2.48px',
                    color: '#1d1d1d',
                  }}
                >
                  impact
                </h2>
              </div>
              <div
                style={{
                  position: 'absolute',
                  right: -24,
                  bottom: -6,
                  width: 27,
                  height: 32,
                }}
              >
                <SvgIcon id="svg-2142092261_420" width={27} height={32} />
              </div>
            </div>
          </div>
        </div>

        {/* Right Blush Half (#fbebea) */}
        <div
          className="home3-hero-right"
          style={{
            backgroundColor: '#fbebea',
            borderLeft: '1px solid #1d1d1d',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 60,
            position: 'relative',
            minWidth: 0,
          }}
        >
          <div
            className="home3-portrait-box"
            style={{ width: '100%', maxWidth: 480, aspectRatio: '1 / 1', position: 'relative' }}
          >
            {/* Top-Left Floating Pill: "Pixel Perfectish" */}
            <div
              className="home3-badge-left"
              style={{
                position: 'absolute',
                left: -10,
                top: -20,
                zIndex: 4,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: -16,
                  top: -24,
                  width: 33,
                  height: 40,
                }}
              >
                <SvgIcon id="svg99129484_813" width={33} height={40} />
              </div>
              <div
                style={{
                  padding: '12px 20px',
                  backgroundColor: '#e3e3ff',
                  border: '1px solid #1d1d1d',
                  borderRadius: 50,
                  transform: 'rotate(-12deg)',
                }}
              >
                <span className="fvs-500" style={{ fontSize: 16 }}>
                  Pixel Perfectish
                </span>
              </div>
            </div>

            {/* Scalloped Image + Scalloped Overlay */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                WebkitMaskImage: 'url(/assets/images/l4VPMjnVrts1LnZfu9b76lF7Cc.svg)',
                maskImage: 'url(/assets/images/l4VPMjnVrts1LnZfu9b76lF7Cc.svg)',
                WebkitMaskSize: 'cover',
                maskSize: 'cover',
                WebkitMaskPosition: 'center',
                maskPosition: 'center',
                WebkitMaskRepeat: 'no-repeat',
                maskRepeat: 'no-repeat',
              }}
            >
              <img
                src="/assets/images/c6LPNZN7EMBGfAw7HP9x2LHqY4.jpg"
                alt="Meeko"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <img
              src="/assets/images/MSKuXw5qR98nhhXXUauWSYxvlOw.svg"
              alt=""
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
              }}
            />

            {/* Right Floating Pill: "Less But Better" */}
            <div
              className="home3-badge-right"
              style={{
                position: 'absolute',
                right: -30,
                top: 130,
                zIndex: 4,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 16,
                  top: -18,
                  width: 21,
                  height: 26,
                  zIndex: 2,
                }}
              >
                <SvgIcon id="svg-924708034_2605" width={21} height={26} />
              </div>
              <div
                style={{
                  padding: '12px 20px',
                  backgroundColor: '#ffe3fb',
                  border: '1px solid #1d1d1d',
                  borderRadius: 50,
                  transform: 'rotate(12deg)',
                }}
              >
                <span className="fvs-500" style={{ fontSize: 16 }}>
                  Less But Better
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          CAPABILITIES MARQUEE BAR (height: 92px, bg: #e3f2ff)
          ========================================================= */}
      <div
        style={{
          width: '100%',
          height: 92,
          backgroundColor: '#e3f2ff',
          borderBottom: '1px solid #1d1d1d',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        <div className="marquee-track" style={{ alignItems: 'center' }}>
          {[...TICKER_WORDS, ...TICKER_WORDS, ...TICKER_WORDS].map((word, idx) => (
            <div
              key={`${word}-${idx}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 30,
                marginRight: 30,
              }}
            >
              <h3
                className="fvs-400"
                style={{
                  fontSize: 24,
                  lineHeight: '30.6px',
                  letterSpacing: '-0.48px',
                  color: '#1d1d1d',
                  whiteSpace: 'nowrap',
                }}
              >
                {word}
              </h3>
              <span className="fvs-400" style={{ fontSize: 24, color: '#1d1d1d' }}>
                –
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* =========================================================
          VALUE-FOCUSED WORK (3 Service Columns)
          ========================================================= */}
      <section
        className="home3-section"
        style={{
          width: '100%',
          backgroundColor: '#ffffff',
          paddingTop: 160,
          paddingBottom: 160,
        }}
      >
        <div className="meeko-container">
          <div
            className="home3-split-header"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 60,
              marginBottom: 60,
            }}
          >
            <h2
              className="fvs-500 section-h2"
              style={{
                maxWidth: 400,
                fontSize: 50,
                lineHeight: '56.25px',
                letterSpacing: '-2px',
                color: '#1d1d1d',
              }}
            >
              Value-focused work that delivers.
            </h2>
            <p
              className="fvs-350 home3-sub-p"
              style={{
                maxWidth: 550,
                fontSize: 24,
                lineHeight: '34.8px',
                color: '#1d1d1d',
              }}
            >
              The services I offer are meticulously crafted and carefully tailored to cater specifically to your{' '}
              <span className="bold-inline">unique needs</span> and{' '}
              <span className="bold-inline">requirements</span>.
            </p>
          </div>

          <div
            className="home3-value-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 40,
              marginBottom: 50,
            }}
          >
            {HOME3_VALUE_CARDS.map((card) => (
              <div
                key={card.badge}
                className="home3-value-card"
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #1d1d1d',
                  borderRadius: 20,
                  padding: 40,
                }}
              >
                <div
                  style={{
                    display: 'inline-block',
                    padding: '6px 16px',
                    backgroundColor: card.badgeBg,
                    border: '1px solid #1d1d1d',
                    borderRadius: 20,
                    marginBottom: 24,
                  }}
                >
                  <span className="fvs-500" style={{ fontSize: 15 }}>
                    {card.badge}
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {card.items.map((line) => (
                    <div
                      key={line}
                      style={{ display: 'flex', alignItems: 'center', gap: 10 }}
                    >
                      <SvgIcon id="svg627685471_717" width={8} height={9} />
                      <p className="fvs-375" style={{ fontSize: 18, lineHeight: '27.9px' }}>
                        {line}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 20,
            }}
          >
            <p className="fvs-350 home3-sub-p" style={{ fontSize: 24 }}>
              Let’s create results together.
            </p>
            <RollingButton label="Start a Project" to="/contact" width={156} height={54} />
          </div>
        </div>
      </section>

      {/* =========================================================
          DARK 2x2 WORKS GRID (bg: #1d1d1d)
          ========================================================= */}
      <section
        className="home3-section"
        style={{
          width: '100%',
          backgroundColor: '#1d1d1d',
          color: '#ffffff',
          paddingTop: 160,
          paddingBottom: 160,
        }}
      >
        <div className="meeko-container">
          <div
            className="home3-split-header"
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: 60,
              marginBottom: 60,
            }}
          >
            <h2
              className="fvs-500 section-h2"
              style={{
                maxWidth: 550,
                fontSize: 50,
                lineHeight: '56.25px',
                letterSpacing: '-2px',
                color: '#ffffff',
              }}
            >
              Transforming ideas into timeless designs.
            </h2>

            <div style={{ maxWidth: 570 }}>
              <p
                className="fvs-350 home3-sub-p"
                style={{
                  fontSize: 24,
                  lineHeight: '34.8px',
                  color: '#ffffff',
                  marginBottom: 24,
                }}
              >
                Driven by <span className="bold-inline">detail and clarity</span>, I design websites, products, and meaningful experiences.
              </p>
              <RollingButton label="See All Works" to="/projects" width={150} height={54} />
            </div>
          </div>

          {/* 2x2 Staggered Project Grid */}
          <div
            className="home3-works-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: 45,
            }}
          >
            {PROJECTS_DATA.slice(0, 4).map((proj, idx) => (
              <Link
                key={proj.slug}
                to={`/projects/${proj.slug}`}
                className="hover-zoom-wrap home3-work-card"
                style={{
                  borderRadius: 20,
                  border: '1px solid #1d1d1d',
                  overflow: 'hidden',
                  backgroundColor: '#ffffff',
                  marginTop: idx % 2 === 1 ? 35 : 0,
                  display: 'block',
                }}
              >
                <img
                  src={proj.gridImage}
                  alt={proj.title}
                  className="home3-work-img"
                  style={{ width: '100%', height: 417, objectFit: 'cover' }}
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          LIME BRAND TICKER BAR (bg: #e9fac0)
          ========================================================= */}
      <div
        style={{
          width: '100%',
          height: 110,
          backgroundColor: '#e9fac0',
          borderTop: '1px solid #1d1d1d',
          borderBottom: '1px solid #1d1d1d',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        <div className="marquee-track" style={{ alignItems: 'center', gap: 70 }}>
          {[1, 2, 3].map((round) => (
            <React.Fragment key={round}>
              <div style={{ marginRight: 70 }}>
                <SvgIcon id="svg2076461154_7218" width={160} height={33} />
              </div>
              <div style={{ marginRight: 70 }}>
                <SvgIcon id="svg-670000345_5322" width={140} height={38} />
              </div>
              <div style={{ marginRight: 70 }}>
                <SvgIcon id="svg147381854_3733" width={159} height={26} />
              </div>
              <div style={{ marginRight: 70 }}>
                <SvgIcon id="svg-2056770171_2297" width={116} height={33} />
              </div>
              <div style={{ marginRight: 70 }}>
                <SvgIcon id="svg1082197553_6285" width={159} height={29} />
              </div>
              <div style={{ marginRight: 70 }}>
                <SvgIcon id="svg-667892497_10658" width={155} height={30} />
              </div>
              <div style={{ marginRight: 70 }}>
                <SvgIcon id="svg1897663446_7921" width={159} height={30} />
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* =========================================================
          BLUSH STAR-RATED TESTIMONIALS CAROUSEL (bg: #fbebea)
          ========================================================= */}
      <section
        className="home3-testi-section"
        style={{
          width: '100%',
          backgroundColor: '#fbebea',
          borderBottom: '1px solid #1d1d1d',
          padding: '120px 0',
        }}
      >
        <div
          className="meeko-container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 24,
            position: 'relative',
          }}
        >
          <button
            type="button"
            aria-label="Previous testimonial"
            className="home3-testi-nav-btn prev"
            onClick={() =>
              setTestiIdx(
                (p) => (p - 1 + HOME3_TESTIMONIALS.length) % HOME3_TESTIMONIALS.length
              )
            }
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
              flexShrink: 0,
              zIndex: 2,
            }}
          >
            <img
              src="/assets/images/Vm1hlk0qZd4gU3ULO6vNiwzZMQ.png"
              alt="Prev"
              style={{ width: 20, height: 20 }}
            />
          </button>

          <div
            className="home3-testi-grid"
            style={{
              flex: 1,
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 30,
            }}
          >
            {visibleTestimonials.map((item) => (
              <div
                key={item.name}
                className="home3-testi-card"
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #1d1d1d',
                  borderRadius: 20,
                  padding: 36,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ display: 'flex', gap: 4, marginBottom: 24 }}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <SvgIcon key={star} id="3088489496" width={22} height={22} />
                    ))}
                  </div>
                  <p
                    className="fvs-375"
                    style={{
                      fontSize: 18,
                      lineHeight: '27.9px',
                      color: '#1d1d1d',
                      marginBottom: 24,
                    }}
                  >
                    {item.quote}
                  </p>
                </div>

                <div>
                  <h4 className="fvs-500" style={{ fontSize: 20, marginBottom: 4 }}>
                    {item.name}
                  </h4>
                  <p className="fvs-375" style={{ fontSize: 16, color: '#454545' }}>
                    {item.role}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            aria-label="Next testimonial"
            className="home3-testi-nav-btn next"
            onClick={() => setTestiIdx((p) => (p + 1) % HOME3_TESTIMONIALS.length)}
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
              flexShrink: 0,
              zIndex: 2,
            }}
          >
            <img
              src="/assets/images/dwG5WMBTBDjLSp7Yuy3wGnwg.png"
              alt="Next"
              style={{ width: 20, height: 20 }}
            />
          </button>
        </div>
      </section>

      {/* =========================================================
          WORKING PROCESS & STATS (White Variant)
          ========================================================= */}
      <ProcessAndStats variant="home3" />

      {/* =========================================================
          MY DESIGN BLOG (bg: #e3e3ff)
          ========================================================= */}
      <section
        className="home3-section"
        style={{
          width: '100%',
          backgroundColor: '#e3e3ff',
          borderTop: '1px solid #1d1d1d',
          paddingTop: 160,
          paddingBottom: 160,
        }}
      >
        <div className="meeko-container">
          <div
            className="home3-split-header"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 60,
              marginBottom: 60,
            }}
          >
            <h2
              className="fvs-500 section-h2"
              style={{
                maxWidth: 400,
                fontSize: 50,
                lineHeight: '56.25px',
                letterSpacing: '-2px',
                color: '#1d1d1d',
              }}
            >
              My design blog: creative trends.
            </h2>
            <p
              className="fvs-350 home3-sub-p"
              style={{
                maxWidth: 580,
                fontSize: 24,
                lineHeight: '34.8px',
                color: '#1d1d1d',
              }}
            >
              Here I share my insights as a freelancer, offering valuable{' '}
              <span className="bold-inline">tips, tricks</span>, and{' '}
              <span className="bold-inline">experiences</span> on navigating the freelancing landscape.
            </p>
          </div>

          {/* Desktop 1+3 Blog Split (>= 1300px) */}
          <div
            className="home3-blog-split"
            style={{
              display: 'grid',
              gridTemplateColumns: '580px 580px',
              justifyContent: 'space-between',
              gap: 40,
              marginBottom: 50,
            }}
          >
            {/* Left Featured Card */}
            <Link
              to={`/blog/${featuredBlog.slug}`}
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #1d1d1d',
                borderRadius: 20,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div className="hover-zoom-wrap" style={{ height: 384 }}>
                <img
                  src={featuredBlog.coverImage}
                  alt={featuredBlog.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div
                style={{
                  borderTop: '1px solid #1d1d1d',
                  padding: 35,
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <h3
                    className="fvs-500"
                    style={{
                      fontSize: 25,
                      lineHeight: '31.25px',
                      letterSpacing: '-0.75px',
                      marginBottom: 15,
                    }}
                  >
                    {featuredBlog.title}
                  </h3>
                  <p className="fvs-375" style={{ fontSize: 18, lineHeight: '27.9px' }}>
                    {featuredBlog.excerpt}
                  </p>
                </div>
                <div>
                  <div
                    style={{
                      height: 1,
                      backgroundColor: 'rgba(29,29,29,0.2)',
                      margin: '25px 0 18px',
                    }}
                  />
                  <div style={{ display: 'flex', gap: 14 }}>
                    <span className="fvs-475" style={{ fontSize: 15 }}>
                      {featuredBlog.date}
                    </span>
                    <span>•</span>
                    <span className="fvs-475" style={{ fontSize: 15 }}>
                      {featuredBlog.category}
                    </span>
                  </div>
                </div>
              </div>
            </Link>

            {/* Right 3 Horizontal Blog Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
              {sideBlogs.map((post) => (
                <Link
                  key={post.slug}
                  to={`/blog/${post.slug}`}
                  style={{
                    height: 195,
                    backgroundColor: '#ffffff',
                    border: '1px solid #1d1d1d',
                    borderRadius: 20,
                    overflow: 'hidden',
                    display: 'flex',
                  }}
                >
                  <div
                    className="hover-zoom-wrap"
                    style={{
                      width: 220,
                      height: '100%',
                      flexShrink: 0,
                      borderRight: '1px solid #1d1d1d',
                    }}
                  >
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <div
                    style={{
                      padding: '28px 30px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      gap: 12,
                    }}
                  >
                    <div style={{ display: 'flex', gap: 12 }}>
                      <span className="fvs-475" style={{ fontSize: 14 }}>
                        {post.date}
                      </span>
                      <span>•</span>
                      <span className="fvs-475" style={{ fontSize: 14 }}>
                        {post.category}
                      </span>
                    </div>
                    <h3
                      className="fvs-500"
                      style={{
                        fontSize: 22,
                        lineHeight: '28px',
                        letterSpacing: '-0.44px',
                      }}
                    >
                      {post.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Tablet & Mobile 2-Card Vertical Blog Grid (<= 1299.98px) */}
          <div
            className="home3-blog-responsive-grid"
            style={{
              display: 'none',
              gap: 30,
              marginBottom: 40,
            }}
          >
            {sideBlogs.slice(0, 2).map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #1d1d1d',
                  borderRadius: 20,
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div
                  className="hover-zoom-wrap"
                  style={{
                    width: '100%',
                    height: 250,
                    borderBottom: '1px solid #1d1d1d',
                  }}
                >
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div
                  style={{
                    padding: 30,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                  }}
                >
                  <div style={{ display: 'flex', gap: 12 }}>
                    <span className="fvs-475" style={{ fontSize: 15 }}>
                      {post.date}
                    </span>
                    <span>•</span>
                    <span className="fvs-475" style={{ fontSize: 15 }}>
                      {post.category}
                    </span>
                  </div>
                  <h3
                    className="fvs-500"
                    style={{
                      fontSize: 22,
                      lineHeight: '28px',
                      letterSpacing: '-0.44px',
                    }}
                  >
                    {post.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <RollingButton label="See All Posts" to="/blog" width={145} height={54} />
          </div>
        </div>
      </section>

      <Footer showTopBadge={true} badgeBg="#ffe7a9" />

      <style>{`
        @media (max-width: 1299.98px) {
          .home3-hero-split {
            grid-template-columns: 1fr !important;
            min-height: auto !important;
          }
          .home3-hero-right {
            order: -1 !important;
            border-left: none !important;
            border-top: none !important;
            border-bottom: 1px solid #1d1d1d !important;
            height: 600px !important;
            padding: 0 !important;
          }
          .home3-hero-left {
            padding: 120px 30px !important;
          }
          .home3-h1 {
            font-size: 64px !important;
            line-height: 1.025em !important;
            letter-spacing: -0.04em !important;
          }
          .home3-impact-pill-text {
            font-size: 58px !important;
          }
          .home3-section,
          .home3-testi-section {
            padding-top: 140px !important;
            padding-bottom: 140px !important;
          }
          .home3-split-header {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 15px !important;
          }
          .home3-value-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 30px !important;
          }
          .home3-value-card:nth-child(3) {
            grid-column: span 2 !important;
          }
          .home3-works-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 30px !important;
          }
          .home3-work-card {
            margin-top: 0 !important;
          }
          .home3-work-img {
            height: auto !important;
            aspect-ratio: 2400 / 1740 !important;
          }
          .home3-testi-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .home3-testi-card:nth-child(3) {
            display: none !important;
          }
          .home3-testi-nav-btn.prev {
            position: absolute !important;
            left: 5px !important;
          }
          .home3-testi-nav-btn.next {
            position: absolute !important;
            right: 5px !important;
          }
          .home3-blog-split {
            display: none !important;
          }
          .home3-blog-responsive-grid {
            display: grid !important;
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 809.98px) {
          .home3-hero-left {
            padding: 100px 30px !important;
          }
          .home3-kicker {
            font-size: 17px !important;
          }
          .home3-h1 {
            font-size: 50px !important;
            line-height: 1.05em !important;
            letter-spacing: -0.05em !important;
          }
          .home3-impact-pill {
            width: auto !important;
            height: 65px !important;
            padding: 0 22px 4px 22px !important;
          }
          .home3-impact-pill-text {
            font-size: 48px !important;
            line-height: 44px !important;
          }
          .home3-hero-right {
            height: 530px !important;
            padding: 0 !important;
          }
          .home3-portrait-box {
            width: 330px !important;
            max-width: 330px !important;
            height: 330px !important;
          }
          .home3-badge-right {
            top: auto !important;
            bottom: -7px !important;
            right: -10px !important;
          }
          .home3-section,
          .home3-testi-section {
            padding-top: 100px !important;
            padding-bottom: 100px !important;
          }
          .home3-split-header {
            margin-bottom: 40px !important;
          }
          .section-h2 {
            font-size: 34px !important;
            line-height: 1.125em !important;
            letter-spacing: -0.04em !important;
          }
          .home3-sub-p {
            font-size: 20px !important;
            line-height: 1.45em !important;
          }
          .home3-value-grid {
            grid-template-columns: 1fr !important;
            margin-bottom: 40px !important;
          }
          .home3-value-card {
            padding: 30px !important;
          }
          .home3-value-card:nth-child(3) {
            grid-column: auto !important;
          }
          .home3-works-grid {
            grid-template-columns: 1fr !important;
          }
          .home3-testi-grid {
            grid-template-columns: 1fr !important;
          }
          .home3-testi-card {
            padding: 30px !important;
          }
          .home3-testi-card:nth-child(2) {
            display: none !important;
          }
          .home3-blog-responsive-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
