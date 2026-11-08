import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SvgIcon, SocialIcon } from './SvgIcon';

interface HeaderProps {
  variant?: 'pill' | 'bar';
  bg?: string;
}

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Home II', to: '/home-2' },
  { label: 'Home III', to: '/home-3' },
  { label: 'Work I', to: '/projects' },
  { label: 'Work II', to: '/projects-2' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

export const Header: React.FC<HeaderProps> = ({ variant = 'pill', bg = 'transparent' }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const isBar = variant === 'bar';

  return (
    <header
      className={isBar ? 'meeko-header-bar' : 'meeko-header-pill'}
      style={{
        width: '100%',
        backgroundColor: isBar ? '#ffffff' : bg,
        borderBottom: isBar ? '1px solid #1d1d1d' : 'none',
        paddingTop: isBar ? 0 : 40,
        position: 'relative',
        zIndex: 50,
      }}
    >
      <style>{`
        @media (max-width: 1299.98px) {
          .meeko-header-pill {
            padding-top: 20px !important;
          }
          .meeko-header-bar .meeko-container {
            height: 76px !important;
          }
        }
      `}</style>
      <div
        className="meeko-container"
        style={{
          height: isBar ? 96 : 76,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: '100%',
            height: isBar ? 38 : 76,
            backgroundColor: isBar ? 'transparent' : '#ffffff',
            border: isBar ? 'none' : '1px solid #1d1d1d',
            borderRadius: isBar ? 0 : 20,
            padding: isBar ? 0 : '0 30px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'relative',
          }}
        >
          {/* Left Logo (90x23) */}
          <div style={{ width: 279, display: 'flex', alignItems: 'center' }}>
            <Link
              to="/"
              aria-label="Meeko Home"
              style={{
                display: 'inline-flex',
                width: 90,
                height: 23,
                alignItems: 'center',
              }}
            >
              <SvgIcon id="svg-1842929610_3697" width={90} height={23} />
            </Link>
          </div>

          {/* Center Navigation Links (Desktop) */}
          <nav
            aria-label="Main Navigation"
            className="desktop-only"
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              gap: 35,
            }}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="rolling-nav-link"
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Social Icons (Desktop) */}
          <div
            className="desktop-only"
            style={{
              width: 279,
              alignItems: 'center',
              justifyContent: 'flex-end',
              gap: 10,
            }}
          >
            <a
              href="https://x.com/elemisthemes"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (Twitter)"
              className="social-btn"
            >
              <SocialIcon type="x" />
            </a>
            <a
              href="https://dribbble.com/elemis"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Dribbble"
              className="social-btn"
            >
              <SocialIcon type="dribbble" />
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="social-btn"
            >
              <SocialIcon type="instagram" />
            </a>
          </div>

          {/* Mobile / Tablet Hamburger Toggle (38x38) */}
          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="mobile-tablet-only"
            style={{
              width: 38,
              height: 38,
              backgroundColor: '#ffffff',
              border: '1px solid #1d1d1d',
              borderRadius: 10,
              boxShadow: 'inset 0px -4px 0px 0px rgba(29, 29, 29, 0.15)',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              paddingBottom: 2,
            }}
          >
            <div
              style={{
                width: 18,
                height: 10,
                 position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <span
                style={{
                  display: 'block',
                  width: 18,
                  height: 2,
                  backgroundColor: '#1d1d1d',
                  borderRadius: 2,
                  transition: 'transform 0.25s ease',
                  transform: menuOpen ? 'translateY(4px) rotate(45deg)' : 'none',
                }}
              />
              <span
                style={{
                  display: 'block',
                  width: 18,
                  height: 2,
                  backgroundColor: '#1d1d1d',
                  borderRadius: 2,
                  transition: 'transform 0.25s ease',
                  transform: menuOpen ? 'translateY(-4px) rotate(-45deg)' : 'none',
                }}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Expanded Menu Drawer */}
      {menuOpen && (
        <div
          className="mobile-tablet-only"
          style={{
            position: 'absolute',
            top: isBar ? 96 : 124,
            left: 20,
            right: 20,
            backgroundColor: '#ffffff',
            border: '1px solid #1d1d1d',
            borderRadius: 20,
            padding: '28px 30px',
            flexDirection: 'column',
            gap: 18,
            boxShadow: '0 12px 32px rgba(29, 29, 29, 0.12)',
            zIndex: 100,
          }}
        >
          <nav
            aria-label="Mobile Navigation"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className="fvs-525"
                style={{
                  fontSize: 20,
                  lineHeight: '26px',
                  letterSpacing: '-0.4px',
                  color: '#1d1d1d',
                }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              paddingTop: 12,
              borderTop: '1px solid rgba(29, 29, 29, 0.12)',
            }}
          >
            <a
              href="https://x.com/elemisthemes"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (Twitter)"
              className="social-btn"
            >
              <SocialIcon type="x" />
            </a>
            <a
              href="https://dribbble.com/elemis"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Dribbble"
              className="social-btn"
            >
              <SocialIcon type="dribbble" />
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="social-btn"
            >
              <SocialIcon type="instagram" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
