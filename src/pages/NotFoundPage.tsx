import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { RollingButton } from '../components/RollingButton';
import { SvgIcon } from '../components/SvgIcon';
import { FramerBadge } from '../components/FramerBadge';

export const NotFoundPage: React.FC = () => {
  return (
    <div style={{ minHeight: '100vh', background: '#ffffff', color: '#1d1d1d' }}>
      <Header variant="pill" />

      <section
        className="not-found-section"
        style={{
          width: '100%',
          padding: '240px 30px 120px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <div
          className="not-found-container"
          style={{
            width: '100%',
            maxWidth: 1200,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 35,
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 550,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 25,
            }}
          >
            {/* Desktop & Tablet 404 illustration */}
            <div className="not-found-svg-desktop" style={{ width: '100%', maxWidth: 550, height: 298 }}>
              <SvgIcon id="svg499673151_35010" width="100%" height="100%" />
            </div>

            {/* Mobile 404 illustration */}
            <div className="not-found-svg-mobile" style={{ width: 330, height: 205, display: 'none' }}>
              <SvgIcon id="svg643693567_34441" width={330} height={205} />
            </div>

            <div
              style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 20,
                textAlign: 'center',
              }}
            >
              <h1
                className="not-found-title"
                style={{
                  fontFamily: 'var(--font-primary)',
                  fontSize: 56,
                  fontWeight: 500,
                  lineHeight: '1.15em',
                  letterSpacing: '-0.04em',
                  color: '#1d1d1d',
                  margin: 0,
                  textAlign: 'center',
                }}
              >
                Page Not Found
              </h1>
              <p
                className="not-found-desc"
                style={{
                  fontFamily: 'var(--font-primary)',
                  fontSize: 26,
                  fontWeight: 350,
                  lineHeight: '1.4em',
                  letterSpacing: 0,
                  color: '#1d1d1d',
                  margin: 0,
                  textAlign: 'center',
                }}
              >
                The page you are looking for is not available or has been moved. Try a different page or go to homepage with the button below.
              </p>
            </div>
          </div>

          <RollingButton label="Button Text" to="/" bg="#ffffff" />
        </div>
      </section>

      <Footer showTopBadge={true} />
      <FramerBadge />

      <style>{`
        @media (min-width: 810px) and (max-width: 1319.98px) {
          .not-found-section {
            padding: 200px 30px 100px !important;
          }
          .not-found-container {
            max-width: 1040px !important;
          }
          .not-found-title {
            font-size: 46px !important;
          }
          .not-found-desc {
            font-size: 24px !important;
          }
        }
        @media (max-width: 809.98px) {
          .not-found-section {
            padding: 180px 30px 80px !important;
          }
          .not-found-svg-desktop {
            display: none !important;
          }
          .not-found-svg-mobile {
            display: block !important;
          }
          .not-found-title {
            font-size: 36px !important;
          }
          .not-found-desc {
            font-size: 22px !important;
          }
        }
      `}</style>
    </div>
  );
};
