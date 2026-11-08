import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { RollingButton } from '../components/RollingButton';
import { BLOG_POSTS } from '../data/siteData';

export const BlogPage: React.FC = () => {
  const [loadedAll, setLoadedAll] = useState(false);

  return (
    <div style={{ width: '100%', minHeight: '100vh', backgroundColor: '#ffffff' }}>
      <div
        className="blog-page-wrap"
        style={{
          width: '100%',
          position: 'relative',
          paddingBottom: 160,
        }}
      >
        {/* Top Lavender Background (#e3e3ff) extending down 736px */}
        <div
          className="blog-top-bg"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 736,
            backgroundColor: '#e3e3ff',
            borderBottom: '1px solid #1d1d1d',
            zIndex: 0,
          }}
        />

        <div style={{ position: 'relative', zIndex: 2 }}>
          <Header variant="pill" bg="transparent" />

          <section className="blog-hero-sec" style={{ paddingTop: 124 }}>
            <div className="meeko-container">
              {/* Page Title & Intro */}
              <div
                className="blog-hero-header"
                style={{
                  maxWidth: 720,
                  margin: '0 auto 119px auto',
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
                  My design journal
                </h1>
                <p
                  className="fvs-350 page-sub-p"
                  style={{
                    fontSize: 26,
                    lineHeight: '36.4px',
                    color: '#1d1d1d',
                  }}
                >
                  Here I share my insights as a freelancer, offering valuable{' '}
                  <span className="bold-inline">tips, tricks</span>, and{' '}
                  <span className="bold-inline">experiences</span> on navigating the freelancing landscape.
                </p>
              </div>

              {/* 2x3 Grid of Blog Post Cards (1040px centered, 500x613 each) */}
              <div
                className="blog-two-col-grid"
                style={{
                  maxWidth: 1040,
                  margin: '0 auto',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 500px)',
                  justifyContent: 'space-between',
                  gap: 40,
                }}
              >
                {BLOG_POSTS.map((post) => (
                  <Link
                    key={post.slug}
                    to={`/blog/${post.slug}`}
                    className="blog-card-item"
                    style={{
                      width: 500,
                      minHeight: 613,
                      backgroundColor: '#ffffff',
                      border: '1px solid #1d1d1d',
                      borderRadius: 20,
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    <div
                      className="hover-zoom-wrap blog-card-img"
                      style={{
                        width: '100%',
                        height: 331,
                        flexShrink: 0,
                      }}
                    >
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                        }}
                      />
                    </div>

                    <div
                      className="blog-card-body"
                      style={{
                        flex: 1,
                        borderTop: '1px solid #1d1d1d',
                        padding: 35,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div>
                        <h3
                          className="fvs-500 blog-card-h3"
                          style={{
                            fontSize: 25,
                            lineHeight: '31.25px',
                            letterSpacing: '-0.75px',
                            color: '#1d1d1d',
                            marginBottom: 15,
                          }}
                        >
                          {post.title}
                        </h3>
                        <p
                          className="fvs-375"
                          style={{
                            fontSize: 18,
                            lineHeight: '27.9px',
                            color: '#1d1d1d',
                          }}
                        >
                          {post.excerpt}
                        </p>
                      </div>

                      <div>
                        <div
                          style={{
                            width: '100%',
                            height: 1,
                            backgroundColor: '#1d1d1d',
                            margin: '25px 0 18px 0',
                          }}
                        />
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 15,
                          }}
                        >
                          <span
                            className="fvs-475"
                            style={{
                              fontSize: 15,
                              lineHeight: '21px',
                              color: '#1d1d1d',
                            }}
                          >
                            {post.date}
                          </span>
                          <span style={{ color: '#1d1d1d', fontSize: 12 }}>•</span>
                          <span
                            className="fvs-475"
                            style={{
                              fontSize: 15,
                              lineHeight: '21px',
                              color: '#1d1d1d',
                            }}
                          >
                            {post.category}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Load More Control */}
              {!loadedAll && (
                <div
                  style={{
                    marginTop: 50,
                    display: 'flex',
                    justifyContent: 'center',
                  }}
                >
                  <RollingButton
                    label="Load More"
                    onClick={() => setLoadedAll(true)}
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
          .blog-page-wrap {
            padding-bottom: 140px !important;
          }
          .blog-top-bg {
            height: 648px !important;
          }
          .blog-hero-sec {
            padding-top: 104px !important;
          }
          .blog-hero-header {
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
          .blog-two-col-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            max-width: 100% !important;
            gap: 30px !important;
          }
          .blog-card-item {
            width: 100% !important;
            min-height: auto !important;
          }
          .blog-card-img {
            height: 250px !important;
          }
        }
        @media (max-width: 809.98px) {
          .blog-page-wrap {
            padding-bottom: 100px !important;
          }
          .blog-top-bg {
            height: 683px !important;
          }
          .blog-hero-sec {
            padding-top: 84px !important;
          }
          .blog-hero-header {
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
          .blog-two-col-grid {
            grid-template-columns: 1fr !important;
          }
          .blog-card-img {
            height: 219px !important;
          }
          .blog-card-body {
            padding: 30px !important;
          }
          .blog-card-h3 {
            font-size: 22px !important;
            line-height: 1.25em !important;
          }
        }
      `}</style>
    </div>
  );
};
