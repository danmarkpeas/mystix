import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 1);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  return (
    <header anim-hero-nav="" className={`header${isScrolled ? ' is-scrolled' : ''}`}>
      <div
        ref={navRef}
        data-animation="default"
        className="nav w-nav"
        data-collapse="all"
        role="banner"
      >
        <div className="nav-overlay" />
        <div className="container nav-container">
          <Link
            to="/"
            aria-label="Big Stars logo"
            className={`brand w-nav-brand${pathname === '/' ? ' w--current' : ''}`}
          >
            <img
              width={46}
              height={45}
              alt="Logo"
              src="/logo-symbol.svg"
              loading="lazy"
              data-logo="main"
              className="nav-logo-img"
            />
          </Link>

          <nav
            role="navigation"
            className={`nav-menu-wrap w-nav-menu${menuOpen ? ' is-open' : ''}`}
            {...(menuOpen ? { 'data-nav-menu-open': '' } : {})}
          >
            <div className="nav-menu">
              <div className="nav-menu-links">
                <Link
                  to="/about"
                  className={`nav-menu-link${pathname === '/about' ? ' w--current' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  about us
                </Link>
                <Link
                  to="/careers"
                  className={`nav-menu-link is-2${pathname === '/careers' ? ' w--current' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  careers
                </Link>
              </div>
              <img
                loading="lazy"
                src="/logo-symbol.svg"
                alt="Logo"
                className="nav-menu-txt-img"
                style={{ width: '6rem' }}
              />
              <div className="nav-menu-socials-wr">
                <a
                  href="http://instagram.com/beamingcircle/"
                  target="_blank"
                  rel="noreferrer"
                  className="w-inline-block"
                  aria-label="Instagram"
                >
                  <div className="socials-icon is-nav w-embed">
                    <svg width="100%" height="100%" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <g clipPath="url(#clip0_nav_ig)">
                        <path
                          d="M10 1.8025C12.67 1.8025 12.9867 1.8125 14.0417 1.86083C16.7517 1.98417 18.0175 3.27 18.1408 5.96C18.1892 7.01417 18.1983 7.33083 18.1983 10.0008C18.1983 12.6717 18.1883 12.9875 18.1408 14.0417C18.0167 16.7292 16.7542 18.0175 14.0417 18.1408C12.9867 18.1892 12.6717 18.1992 10 18.1992C7.33 18.1992 7.01333 18.1892 5.95917 18.1408C3.2425 18.0167 1.98333 16.725 1.86 14.0408C1.81167 12.9867 1.80167 12.6708 1.80167 10C1.80167 7.33 1.8125 7.01417 1.86 5.95917C1.98417 3.27 3.24667 1.98333 5.95917 1.86C7.01417 1.8125 7.33 1.8025 10 1.8025ZM10 0C7.28417 0 6.94417 0.0116667 5.8775 0.06C2.24583 0.226667 0.2275 2.24167 0.0608333 5.87667C0.0116667 6.94417 0 7.28417 0 10C0 12.7158 0.0116667 13.0567 0.06 14.1233C0.226667 17.755 2.24167 19.7733 5.87667 19.94C6.94417 19.9883 7.28417 20 10 20C12.7158 20 13.0567 19.9883 14.1233 19.94C17.7517 19.7733 19.775 17.7583 19.9392 14.1233C19.9883 13.0567 20 12.7158 20 10C20 7.28417 19.9883 6.94417 19.94 5.8775C19.7767 2.24917 17.7592 0.2275 14.1242 0.0608333C13.0567 0.0116667 12.7158 0 10 0ZM10 4.865C7.16417 4.865 4.865 7.16417 4.865 10C4.865 12.8358 7.16417 15.1358 10 15.1358C12.8358 15.1358 15.135 12.8367 15.135 10C15.135 7.16417 12.8358 4.865 10 4.865ZM10 13.3333C8.15917 13.3333 6.66667 11.8417 6.66667 10C6.66667 8.15917 8.15917 6.66667 10 6.66667C11.8408 6.66667 13.3333 8.15917 13.3333 10C13.3333 11.8417 11.8408 13.3333 10 13.3333ZM15.3383 3.4625C14.675 3.4625 14.1375 4 14.1375 4.6625C14.1375 5.325 14.675 5.8625 15.3383 5.8625C16.0008 5.8625 16.5375 5.325 16.5375 4.6625C16.5375 4 16.0008 3.4625 15.3383 3.4625Z"
                          fill="currentColor"
                        />
                      </g>
                    </svg>
                  </div>
                </a>
                <a
                  href="https://www.linkedin.com/company/beaming-circle/"
                  target="_blank"
                  rel="noreferrer"
                  className="w-inline-block"
                  aria-label="LinkedIn"
                >
                  <div className="socials-icon is-nav w-embed">
                    <svg width="100%" height="100%" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <g clipPath="url(#clip0_nav_li)">
                        <path
                          d="M2.16344 0.015625C0.967892 0.015625 0.000193424 0.985064 0 2.17791C0 3.37191 0.967698 4.34116 2.16364 4.34116C3.35629 4.34116 4.32534 3.37191 4.32534 2.17791C4.32534 0.98487 3.35609 0.015625 2.16344 0.015625Z"
                          fill="currentColor"
                        />
                        <path d="M4.02744 5.98193H0.296875V17.9846H4.02744V5.98193Z" fill="currentColor" />
                        <path
                          d="M13.5248 5.68359C11.7101 5.68359 10.4933 6.67856 9.99523 7.62208H9.94533V5.98205H6.36738H6.36719V17.9846H10.0945V12.0468C10.0945 10.4815 10.3925 8.96522 12.3333 8.96522C14.2463 8.96522 14.2718 10.7555 14.2718 12.1472V17.9844H17.9997V11.401C17.9997 8.16947 17.3024 5.68359 13.5248 5.68359Z"
                          fill="currentColor"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_nav_li">
                          <rect width="18" height="18" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  </div>
                </a>
              </div>
            </div>
          </nav>

          <div className="nav-right-wr">
            <Link
              to="/contact"
              className={`button is-nav w-button${pathname === '/contact' ? ' w--current' : ''}`}
            >
              Contact us
            </Link>
            <button
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className={`burger w-nav-button${menuOpen ? ' w--open' : ''}`}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <div className="burger-box">
                <img
                  loading="lazy"
                  src="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a2a782a3ba1b34afc431749_menu-open2.svg"
                  alt=""
                  className="burger-open"
                />
                <img
                  loading="lazy"
                  src="https://cdn.prod.website-files.com/6a21dc7485319748e7e5968f/6a2a782a95a96da6015acc6a_menu-close.svg"
                  alt=""
                  className="burger-close"
                />
              </div>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
