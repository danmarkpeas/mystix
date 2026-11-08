import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { RollingButton } from '../components/RollingButton';
import { PROJECTS_DATA } from '../data/siteData';

export const Projects2Page: React.FC = () => {
  const [visibleCount, setVisibleCount] = useState(4);
  const displayedProjects = PROJECTS_DATA.slice(0, visibleCount);
  const hasMore = visibleCount < PROJECTS_DATA.length;

  return (
    <div style={{ width: '100%', minHeight: '100vh', backgroundColor: '#ffffff' }}>
      <div
        className="projects2-page-wrap"
        style={{
          width: '100%',
          position: 'relative',
          paddingBottom: 160,
        }}
      >
        {/* Top Sky Background (#eef7ff) extending down 760px */}
        <div
          className="projects2-top-bg"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 760,
            backgroundColor: '#eef7ff',
            borderBottom: '1px solid #1d1d1d',
            zIndex: 0,
          }}
        />

        <div style={{ position: 'relative', zIndex: 2 }}>
          <Header variant="pill" bg="transparent" />

          <section className="projects2-hero-sec" style={{ paddingTop: 124 }}>
            <div className="meeko-container">
              {/* Page Title & Intro */}
              <div
                className="projects2-hero-header"
                style={{
                  maxWidth: 650,
                  margin: '0 auto 75px auto',
                  textAlign: 'center',
                }}
              >
                <h1
                  className="fvs-500 page-h1"
                  style={{
                    fontSize: 55,
                    lineHeight: '60.5px',
                    letterSpacing: '-2.2px',
                    color: '#1d1d1d',
                    marginBottom: 18,
                  }}
                >
                  My selected works
                </h1>
                <p
                  className="fvs-350 page-sub-p"
                  style={{
                    fontSize: 24,
                    lineHeight: '34.8px',
                    color: '#1d1d1d',
                  }}
                >
                  Discover my remarkable impressive projects with innovative ideas. See for yourself exactly why I stand out different.
                </p>
              </div>

              {/* Wide Project Cards Stack */}
              <div className="projects2-cards-list" style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
                {displayedProjects.map((proj) => (
                  <div
                    key={proj.slug}
                    className="project-wide-card"
                    style={{
                      width: '100%',
                      minHeight: 560,
                      backgroundColor: '#ffffff',
                      border: '1px solid #1d1d1d',
                      borderRadius: 20,
                      padding: 60,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 60,
                    }}
                  >
                    <div
                      className="project-wide-card-left"
                      style={{
                        width: 360,
                        flexShrink: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                      }}
                    >
                      <h2
                        className="fvs-500 project-card-h2"
                        style={{
                          fontSize: 38,
                          lineHeight: '44.65px',
                          letterSpacing: '-1.14px',
                          color: '#1d1d1d',
                          marginBottom: 15,
                        }}
                      >
                        {proj.title}
                      </h2>
                      <p
                        className="fvs-475"
                        style={{
                          fontSize: 15,
                          lineHeight: '21px',
                          color: '#1d1d1d',
                          textTransform: 'uppercase',
                          marginBottom: 25,
                        }}
                      >
                        {proj.categoryUpper}
                      </p>
                      <p
                        className="fvs-375"
                        style={{
                          fontSize: 18,
                          lineHeight: '27.9px',
                          color: '#1d1d1d',
                          marginBottom: 35,
                        }}
                      >
                        {proj.description}
                      </p>
                      <RollingButton
                        label="View Project"
                        to={`/projects/${proj.slug}`}
                        width={142}
                        height={54}
                      />
                    </div>

                    <Link
                      to={`/projects/${proj.slug}`}
                      className="project-wide-card-img hover-zoom-wrap"
                      style={{
                        width: 600,
                        height: 440,
                        borderRadius: 20,
                        border: '1px solid #1d1d1d',
                        flexShrink: 0,
                        display: 'block',
                      }}
                    >
                      <img
                        src={proj.cardImage}
                        alt={proj.title}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                        }}
                      />
                    </Link>
                  </div>
                ))}
              </div>

              {/* Load More Button */}
              {hasMore && (
                <div
                  style={{
                    marginTop: 50,
                    display: 'flex',
                    justifyContent: 'center',
                  }}
                >
                  <RollingButton
                    label="Load More"
                    onClick={() => setVisibleCount(PROJECTS_DATA.length)}
                    width={131}
                    height={54}
                  />
                </div>
              )}
            </div>
          </section>
        </div>
      </div>

      <Footer showTopBadge={true} badgeBg="#ffe7a9" />

      <style>{`
        @media (max-width: 1299.98px) {
          .projects2-page-wrap {
            padding-bottom: 140px !important;
          }
          .projects2-top-bg {
            height: 797px !important;
          }
          .projects2-hero-sec {
            padding-top: 104px !important;
          }
          .projects2-hero-header {
            margin-bottom: 100px !important;
          }
          .page-h1 {
            font-size: 50px !important;
            line-height: 1.1em !important;
            letter-spacing: -0.04em !important;
          }
          .page-sub-p {
            font-size: 24px !important;
            line-height: 1.4em !important;
          }
          .project-wide-card {
            flex-direction: column-reverse !important;
            padding: 0 0 50px 0 !important;
            gap: 40px !important;
            overflow: hidden !important;
            min-height: auto !important;
          }
          .project-wide-card-left {
            width: 100% !important;
            padding: 0 40px !important;
          }
          .project-card-h2 {
            font-size: 34px !important;
            line-height: 1.175em !important;
          }
          .project-wide-card-img {
            width: 100% !important;
            height: auto !important;
            aspect-ratio: 1.363636 / 1 !important;
            border: none !important;
            border-bottom: 1px solid #1d1d1d !important;
            border-radius: 0 !important;
          }
        }
        @media (max-width: 809.98px) {
          .projects2-page-wrap {
            padding-bottom: 100px !important;
          }
          .projects2-top-bg {
            height: 701px !important;
          }
          .projects2-hero-sec {
            padding-top: 84px !important;
          }
          .projects2-hero-header {
            margin-bottom: 80px !important;
          }
          .page-h1 {
            font-size: 38px !important;
            line-height: 1.1em !important;
            letter-spacing: -0.04em !important;
          }
          .page-sub-p {
            font-size: 22px !important;
            line-height: 1.4em !important;
          }
          .projects2-cards-list {
            gap: 30px !important;
          }
          .project-wide-card {
            padding: 0 0 30px 0 !important;
            gap: 30px !important;
          }
          .project-wide-card-left {
            padding: 0 30px !important;
          }
          .project-card-h2 {
            font-size: 28px !important;
            line-height: 1.2em !important;
          }
        }
      `}</style>
    </div>
  );
};
