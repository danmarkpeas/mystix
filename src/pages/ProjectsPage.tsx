import React from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { PROJECTS_DATA } from '../data/siteData';

export const ProjectsPage: React.FC = () => {
  return (
    <div style={{ width: '100%', minHeight: '100vh', backgroundColor: '#ffffff' }}>
      <div
        className="projects-page-wrap"
        style={{
          width: '100%',
          position: 'relative',
          paddingBottom: 160,
        }}
      >
        {/* Top Blush Background (#fdf3f2) extending behind header and top of first row */}
        <div
          className="projects-top-bg"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 738,
            backgroundColor: '#fdf3f2',
            borderBottom: '1px solid #1d1d1d',
            zIndex: 0,
          }}
        />

        <div style={{ position: 'relative', zIndex: 2 }}>
          <Header variant="pill" bg="transparent" />

          <section className="projects-hero-sec" style={{ paddingTop: 124 }}>
            <div className="meeko-container">
              {/* Page Title & Intro */}
              <div
                className="projects-hero-header"
                style={{
                  maxWidth: 750,
                  margin: '0 auto 120px auto',
                  textAlign: 'center',
                }}
              >
                <h1
                  className="fvs-500 page-h1"
                  style={{
                    fontSize: 56,
                    lineHeight: '61.6px',
                    letterSpacing: '-2.24px',
                    color: '#1d1d1d',
                    marginBottom: 20,
                  }}
                >
                  My selected works
                </h1>
                <p
                  className="fvs-350 page-sub-p"
                  style={{
                    fontSize: 26,
                    lineHeight: '36.4px',
                    color: '#1d1d1d',
                  }}
                >
                  Discover my remarkable impressive projects with innovative ideas. See for yourself exactly why I stand out different.
                </p>
              </div>

              {/* 2x3 Project Thumbnail Grid (575x417 each, gap 50px) */}
              <div
                className="projects-two-col-grid"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 575px)',
                  justifyContent: 'space-between',
                  rowGap: 50,
                  columnGap: 50,
                }}
              >
                {PROJECTS_DATA.map((proj) => (
                  <Link
                    key={proj.slug}
                    to={`/projects/${proj.slug}`}
                    className="projects-grid-card hover-zoom-wrap"
                    style={{
                      width: 575,
                      height: 417,
                      backgroundColor: '#ffffff',
                      border: '1px solid #1d1d1d',
                      borderRadius: 20,
                      overflow: 'hidden',
                      display: 'block',
                    }}
                  >
                    <img
                      src={proj.gridImage}
                      alt={proj.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      }}
                    />
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>

      <Footer showTopBadge={true} badgeBg="#ffe7a9" />

      <style>{`
        @media (max-width: 1299.98px) {
          .projects-page-wrap {
            padding-bottom: 140px !important;
          }
          .projects-top-bg {
            height: 597px !important;
          }
          .projects-hero-sec {
            padding-top: 104px !important;
          }
          .projects-hero-header {
            max-width: 650px !important;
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
          .projects-two-col-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 30px !important;
          }
          .projects-grid-card {
            width: 100% !important;
            height: auto !important;
            aspect-ratio: 2400 / 1740 !important;
          }
        }
        @media (max-width: 809.98px) {
          .projects-page-wrap {
            padding-bottom: 100px !important;
          }
          .projects-top-bg {
            height: 621px !important;
          }
          .projects-hero-sec {
            padding-top: 84px !important;
          }
          .projects-hero-header {
            max-width: 100% !important;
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
          .projects-two-col-grid {
            grid-template-columns: 1fr !important;
            gap: 30px !important;
          }
        }
      `}</style>
    </div>
  );
};
