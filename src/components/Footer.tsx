import React from 'react';
import { Link } from 'react-router-dom';
import { SvgIcon, FreelanceBadge } from './SvgIcon';
import { RollingButton } from './RollingButton';

interface FooterProps {
  showTopBadge?: boolean;
  badgeBg?: string;
}

export const Footer: React.FC<FooterProps> = ({
  showTopBadge = true,
  badgeBg = '#ffe7a9',
}) => {
  return (
    <footer
      className="meeko-footer"
      style={{
        width: '100%',
        backgroundColor: '#1d1d1d',
        color: '#ffffff',
        position: 'relative',
        paddingTop: 160,
      }}
    >
      {/* Top-Right Rotating Freelance Badge straddling top edge of Footer */}
      {showTopBadge && (
        <div
          className="meeko-container footer-top-badge-wrap"
          style={{
            position: 'absolute',
            top: -65,
            left: 0,
            right: 0,
            pointerEvents: 'none',
            display: 'flex',
            justifyContent: 'flex-end',
            paddingRight: 30,
          }}
        >
          <div className="footer-top-badge-inner" style={{ pointerEvents: 'auto' }}>
            <FreelanceBadge bg={badgeBg} size={130} />
          </div>
        </div>
      )}

      <div className="meeko-container">
        {/* Main CTA Block */}
        <div
          className="footer-cta-block"
          style={{
            maxWidth: 600,
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            paddingBottom: 171,
            position: 'relative',
          }}
        >
          {/* Speech Bubble Icon (79x61) */}
          <div className="footer-bubble-icon" style={{ width: 79, height: 61, marginBottom: 45 }}>
            <SvgIcon id="svg2040741665_3928" width="100%" height="100%" />
          </div>

          {/* 90px Heading */}
          <h2
            className="fvs-500 footer-cta-heading"
            style={{
              fontSize: 90,
              lineHeight: '94.5px',
              letterSpacing: '-4.5px',
              color: '#ffffff',
              marginBottom: 40,
            }}
          >
            Let&apos;s talk about your project.
          </h2>

          {/* 26px Supporting Text */}
          <p
            className="fvs-350 footer-cta-sub"
            style={{
              fontSize: 26,
              lineHeight: '36.4px',
              color: '#ffffff',
              marginBottom: 49,
            }}
          >
            Got a project in mind? Let&apos;s create something great. We can transform that idea into real product.
          </p>

          {/* Get in Touch Button + Decorative Curved Arrow & Caveat Note */}
          <div
            style={{
              position: 'relative',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <RollingButton label="Get in Touch" to="/contact" width={144} height={54} />

            {/* Decorative Arrow + "and make it real together" */}
            <div
              className="footer-handwriting-note"
              style={{
                position: 'absolute',
                left: 'calc(100% + 21px)',
                top: 14,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                width: 150,
                pointerEvents: 'none',
              }}
            >
              <div className="footer-arrow-icon" style={{ width: 46, height: 51, marginLeft: 0 }}>
                <SvgIcon id="svg-275253321_737" width="100%" height="100%" />
              </div>
              <p
                className="footer-caveat-text"
                style={{
                  fontFamily: 'var(--font-caveat)',
                  fontSize: 24,
                  fontWeight: 400,
                  lineHeight: '21.6px',
                  color: '#ffffff',
                  transform: 'rotate(-8deg)',
                  marginTop: 6,
                  marginLeft: -10,
                  textAlign: 'center',
                }}
              >
                and make it
                <br />
                real together
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Footer Links Bar (1200x108) */}
        <div
          className="footer-bottom-bar"
          style={{
            width: '100%',
            minHeight: 108,
            borderTop: '1px solid #ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 20,
            padding: '28px 0',
          }}
        >
          <p
            className="fvs-375"
            style={{
              fontSize: 18,
              lineHeight: '27.9px',
              color: '#ffffff',
            }}
          >
            © Meeko by{' '}
            <a
              href="https://framer.link/a3IT8z9"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                textDecoration: 'underline',
                textUnderlineOffset: '3px',
                color: '#ffffff',
              }}
            >
              elemis
            </a>
            . Powered by Framer.
          </p>

          <div
            className="footer-nav-links"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 39,
            }}
          >
            <Link to="/projects" className="rolling-nav-link light">
              <span>Portfolio</span>
              <span aria-hidden="true">Portfolio</span>
            </Link>
            <Link to="/#about" className="rolling-nav-link light">
              <span>About Me</span>
              <span aria-hidden="true">About Me</span>
            </Link>
            <Link to="/blog" className="rolling-nav-link light">
              <span>Blog</span>
              <span aria-hidden="true">Blog</span>
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 810px) and (max-width: 1299.98px) {
          .meeko-footer {
            padding-top: 140px !important;
          }
          .footer-cta-block {
            padding-bottom: 160px !important;
          }
          .footer-cta-heading {
            font-size: 84px !important;
            line-height: 1.05em !important;
            letter-spacing: -0.05em !important;
          }
          .footer-cta-sub {
            font-size: 24px !important;
            line-height: 1.4em !important;
          }
        }
        @media (max-width: 809.98px) {
          .meeko-footer {
            padding-top: 130px !important;
          }
          .footer-top-badge-wrap {
            top: -52px !important;
            padding-right: 30px !important;
          }
          .footer-top-badge-inner {
            transform: scale(0.8077);
            transform-origin: top right;
          }
          .footer-cta-block {
            padding-bottom: 140px !important;
          }
          .footer-bubble-icon {
            width: 71px !important;
            height: 54px !important;
            margin-bottom: 30px !important;
          }
          .footer-cta-heading {
            font-size: 50px !important;
            line-height: 1.05em !important;
            letter-spacing: -0.05em !important;
            margin-bottom: 30px !important;
          }
          .footer-cta-sub {
            font-size: 22px !important;
            line-height: 1.4em !important;
            margin-bottom: 40px !important;
          }
          .footer-handwriting-note {
            left: calc(100% + 12px) !important;
            top: 12px !important;
            width: 100px !important;
          }
          .footer-arrow-icon {
            width: 43px !important;
            height: 47px !important;
          }
          .footer-caveat-text {
            font-size: 21px !important;
            line-height: 19px !important;
          }
          .footer-bottom-bar {
            flex-direction: column !important;
            align-items: center !important;
            justify-content: center !important;
            text-align: center !important;
            gap: 20px !important;
          }
          .footer-nav-links {
            gap: 30px !important;
          }
        }
      `}</style>
    </footer>
  );
};
