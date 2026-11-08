import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  User,
  Menu,
  X,
  ShieldCheck,
  Sparkles,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Globe,
  EyeOff,
  Settings,
  Truck,
} from 'lucide-react';
import { useMystixStore } from '../../store/useMystixStore';
import { HINDI_UI_DICTIONARY } from '../../data/mystixCatalogData';
import { AnimatedLogo, NeonButton } from '../ui/MystixPrimitives';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'The Box', to: '/boxes/tech-mystery-box' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Unboxings', to: '/unboxings' },
];

export const AnnouncementBar: React.FC = () => {
  const locale = useMystixStore((s) => s.locale);
  const setLocale = useMystixStore((s) => s.setLocale);
  const reducedMotion = useMystixStore((s) => s.reducedMotion);
  const setReducedMotion = useMystixStore((s) => s.setReducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      document.documentElement.classList.add('reduce-motion');
    } else {
      document.documentElement.classList.remove('reduce-motion');
    }
  }, [reducedMotion]);

  return (
    <div className="bg-gradient-to-r from-[#0B041A] via-[#1E0B3B] to-[#0B041A] border-b border-[#E5A95E]/30 px-3 sm:px-6 py-2 text-[11px] font-mono text-[#FDF8FF]">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 truncate">
          <Sparkles className="w-3.5 h-3.5 text-[#E5A95E] shrink-0" />
          <span className="tracking-wider truncate">
            {HINDI_UI_DICTIONARY.announcement[locale]}
          </span>
        </div>

        <div className="flex items-center gap-3 ml-auto shrink-0">
          <Link
            to="/track-order"
            className="hidden md:inline-flex items-center gap-1 text-[#C4B5E3] hover:text-[#00F0FF] transition-colors"
          >
            <Truck className="w-3 h-3" />
            <span>TRACK ORDER</span>
          </Link>

          <button
            type="button"
            onClick={() => setLocale(locale === 'en' ? 'hi' : 'en')}
            aria-label="Switch language between English and Hindi"
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#160B30] border border-[#D946EF]/35 text-[#00F0FF] hover:border-[#00F0FF]"
          >
            <Globe className="w-3 h-3" />
            <span>{locale === 'en' ? 'EN / हिंदी' : 'हिंदी / EN'}</span>
          </button>

          <button
            type="button"
            onClick={() => setReducedMotion(!reducedMotion)}
            aria-pressed={reducedMotion}
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border transition-colors ${
              reducedMotion
                ? 'bg-[#34D399]/20 border-[#34D399] text-[#34D399]'
                : 'bg-[#160B30] border-[#D946EF]/35 text-[#C4B5E3] hover:text-white'
            }`}
            title="Toggle Reduced Motion Mode"
          >
            <EyeOff className="w-3 h-3" />
            <span className="hidden sm:inline">
              {reducedMotion ? 'LOW MOTION: ON' : 'LOW MOTION'}
            </span>
          </button>

          <Link
            to="/admin"
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#B829FF]/25 border border-[#E5A95E]/50 text-[#FDF8FF] hover:bg-[#B829FF]/40"
          >
            <Settings className="w-3 h-3 text-[#E5A95E]" />
            <span>ADMIN</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export const GlobalHeader: React.FC = () => {
  const location = useLocation();
  const cartQuantity = useMystixStore((s) => s.cartQuantity);
  const setCartDrawerOpen = useMystixStore((s) => s.setCartDrawerOpen);
  const currentUser = useMystixStore((s) => s.currentUser);
  const trackEvent = useMystixStore((s) => s.trackEvent);

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    trackEvent('page_view', location.pathname);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  // Keyboard accessibility: close mobile menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      <AnnouncementBar />
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#06020E]/92 backdrop-blur-xl border-b border-[#D946EF]/30 shadow-[0_10px_30px_rgba(3,1,9,0.85)] py-2.5 sm:py-3'
            : 'bg-[#06020E]/75 backdrop-blur-md border-b border-[#D946EF]/15 py-3 sm:py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* LEFT: MYSTIX Logo */}
          <div className="flex items-center shrink-0">
            <AnimatedLogo />
          </div>

          {/* CENTER: Desktop Navigation (Home | The Box | How It Works | Unboxings) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 bg-[#0F0722]/90 border border-[#D946EF]/30 rounded-xl p-1 shadow-inner shadow-purple-950/40"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg text-xs font-display font-semibold tracking-wider uppercase transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#8B2BFF] to-[#D946EF] text-white border border-[#E5A95E]/60 shadow-neon-violet'
                      : 'text-[#C4B5E3] hover:text-white hover:bg-[#160B30] hover:shadow-[0_0_12px_rgba(184,41,255,0.25)]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* RIGHT: User Account | Shopping Cart (+ Mobile Hamburger) */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <Link
              to={currentUser ? '/account' : '/login'}
              aria-label={currentUser ? 'Account Dashboard' : 'Login or Register'}
              className="inline-flex items-center gap-2 px-2.5 sm:px-3 py-2 rounded-xl bg-[#0F0722] border border-[#D946EF]/35 text-xs font-mono text-[#FDF8FF] hover:border-[#00F0FF] hover:shadow-[0_0_12px_rgba(0,240,255,0.3)] transition-all"
            >
              <User className="w-4 h-4 text-[#00F0FF]" />
              <span className="hidden sm:inline">
                {currentUser ? currentUser.fullName.split(' ')[0] : 'LOGIN'}
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              aria-label={`Open shopping cart (${cartQuantity} items)`}
              className="relative inline-flex items-center gap-2 px-3 sm:px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#B829FF]/30 to-[#00F0FF]/20 border border-[#E5A95E]/55 text-xs font-mono font-semibold text-[#FDF8FF] hover:border-[#00F0FF] hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all"
            >
              <ShoppingBag className="w-4 h-4 text-[#E5A95E]" />
              <span className="hidden sm:inline">CART</span>
              <span className="px-1.5 py-0.5 rounded-full bg-[#00F0FF] text-[#06020E] font-bold text-[11px] leading-none">
                {cartQuantity}
              </span>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-panel"
              aria-label="Toggle mobile navigation menu"
              className="md:hidden p-2 rounded-xl bg-[#111525] border border-[rgba(160,170,210,0.2)] text-[#F7F8FC] hover:border-[#33D9FF] hover:text-[#33D9FF] transition-all"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-Out Navigation */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation-panel"
            role="region"
            aria-label="Mobile Navigation"
            className="md:hidden border-t border-[rgba(160,170,210,0.16)] bg-[#080A12]/98 backdrop-blur-2xl px-4 pt-4 pb-6 mt-3 space-y-3 animate-fadeIn"
          >
            <div className="grid grid-cols-1 gap-2">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl font-display text-sm font-semibold uppercase tracking-wider flex items-center justify-between transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-[#8B2BFF] to-[#D946EF] text-white border border-[#E5A95E]/50 shadow-neon-violet'
                        : 'bg-[#111525]/80 text-[#F7F8FC] hover:bg-[#171B2C] border border-[rgba(160,170,210,0.12)]'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-4 h-4 opacity-70" />
                </NavLink>
              ))}
            </div>

            <div className="pt-3 border-t border-[rgba(160,170,210,0.14)] grid grid-cols-2 gap-2 text-xs font-mono">
              <Link
                to="/track-order"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl bg-[#111525] border border-[rgba(160,170,210,0.16)] text-center text-[#33D9FF] hover:border-[#33D9FF]"
              >
                Track Order
              </Link>
              <Link
                to="/rules"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl bg-[#111525] border border-[rgba(160,170,210,0.16)] text-center text-[#A6AEC8] hover:text-white"
              >
                Official Rules
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export const CartDrawer: React.FC = () => {
  const navigate = useNavigate();
  const open = useMystixStore((s) => s.cartDrawerOpen);
  const setOpen = useMystixStore((s) => s.setCartDrawerOpen);
  const cartQuantity = useMystixStore((s) => s.cartQuantity);
  const updateCartQuantity = useMystixStore((s) => s.updateCartQuantity);
  const edition = useMystixStore((s) => s.edition);

  if (!open) return null;

  const subtotal = edition.priceInr * cartQuantity;
  const taxableValue = edition.baseTaxableInr * cartQuantity;
  const gstAmount = edition.gstAmountInr * cartQuantity;
  const shipping = cartQuantity > 0 ? edition.standardShippingInr : 0;
  const totalPayable = subtotal + shipping;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="MYSTIX Shopping Cart Drawer"
      className="fixed inset-0 z-50 flex justify-end bg-[#080A12]/80 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-md bg-[#111525] border-l border-[rgba(160,170,210,0.2)] h-full flex flex-col justify-between shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="p-5 border-b border-[rgba(160,170,210,0.16)] flex items-center justify-between bg-[#080A12]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#33D9FF]" />
            <h2 className="font-display text-lg font-bold tracking-wider uppercase text-[#F7F8FC]">
              YOUR MYSTIX CART ({cartQuantity})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close cart drawer"
            className="p-1.5 rounded-lg text-[#A6AEC8] hover:text-white hover:bg-[#171B2C]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Body */}
        <div className="p-5 overflow-y-auto flex-1 space-y-5">
          {cartQuantity === 0 ? (
            <div className="text-center py-14 space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-[#171B2C] border border-[#8656FF]/40 flex items-center justify-center mx-auto text-[#33D9FF]">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#F7F8FC]">
                Your MYSTIX Cart Is Empty
              </h3>
              <p className="text-xs text-[#A6AEC8] max-w-xs mx-auto leading-relaxed">
                Explore Drop 001 — The Tech Mystery Box backed by a verified minimum retail
                merchandise value of ₹1,999.
              </p>
              <NeonButton
                variant="primary"
                size="sm"
                onClick={() => {
                  updateCartQuantity(1);
                }}
              >
                ADD TECH MYSTERY BOX (₹1,999)
              </NeonButton>
            </div>
          ) : (
            <>
              {/* Item Card */}
              <div className="rounded-xl bg-[#171B2C] border border-[#8656FF]/40 p-4 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-[10px] text-[#33D9FF] uppercase tracking-widest">
                      {edition.code} • COLLECTOR SERIES
                    </span>
                    <h3 className="font-display text-base font-bold text-[#F7F8FC]">
                      {edition.name}
                    </h3>
                    <p className="text-xs text-[#A6AEC8] mt-0.5">
                      2 Physical Tech Items • Guaranteed Value &gt;= ₹1,999/box
                    </p>
                  </div>
                  <div className="text-right font-display font-bold text-base text-[#33D9FF]">
                    ₹{subtotal.toLocaleString('en-IN')}
                  </div>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center justify-between pt-2 border-t border-[rgba(160,170,210,0.14)]">
                  <div className="inline-flex items-center gap-2 bg-[#080A12] rounded-lg border border-[rgba(160,170,210,0.2)] p-1">
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(cartQuantity - 1)}
                      aria-label="Decrease quantity"
                      className="p-1.5 rounded hover:bg-[#171B2C] text-[#A6AEC8] hover:text-white"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-2 font-mono text-xs font-bold text-[#F7F8FC]">
                      {cartQuantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(cartQuantity + 1)}
                      disabled={cartQuantity >= edition.maxPerOrder}
                      aria-label="Increase quantity"
                      className="p-1.5 rounded hover:bg-[#171B2C] text-[#A6AEC8] hover:text-white disabled:opacity-40"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <span className="font-mono text-[10px] text-[#A6AEC8]">
                    Max {edition.maxPerOrder} boxes/order ({edition.availableUnits} in stock)
                  </span>

                  <button
                    type="button"
                    onClick={() => updateCartQuantity(0)}
                    aria-label="Remove item from cart"
                    className="p-1.5 text-[#FF4DD8] hover:bg-[#FF4DD8]/15 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Guarantee & Transparent Fee Breakdown */}
              <div className="rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.16)] p-4 space-y-2 text-xs">
                <div className="flex justify-between text-[#A6AEC8]">
                  <span>Base Merchandise Taxable Value</span>
                  <span className="font-mono">₹{taxableValue.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-[#A6AEC8]">
                  <span>Integrated GST (18% Included in ₹1,999)</span>
                  <span className="font-mono">₹{gstAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-[#F7F8FC] font-medium pt-1 border-t border-[rgba(160,170,210,0.12)]">
                  <span>Box Subtotal ({cartQuantity}x)</span>
                  <span className="font-mono">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-[#A6AEC8]">
                  <span>Standard Tracked Pan-India Shipping</span>
                  <span className="font-mono">₹{shipping.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm font-display font-bold text-[#33D9FF] pt-2 border-t border-[rgba(160,170,210,0.18)]">
                  <span>Final Payable Total</span>
                  <span>₹{totalPayable.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="rounded-xl bg-[#42E8AB]/10 border border-[#42E8AB]/30 p-3 flex items-start gap-2.5 text-[11px] text-[#A6AEC8]">
                <ShieldCheck className="w-4 h-4 text-[#42E8AB] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#42E8AB]">Guaranteed Minimum Value:</strong> At least{' '}
                  <strong>₹{(edition.guaranteedMinValueInr * cartQuantity).toLocaleString('en-IN')}</strong>{' '}
                  in contemporaneous verified retail selling value. Zero forced add-ons.
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-5 border-t border-[rgba(160,170,210,0.16)] bg-[#080A12] space-y-2.5">
          {cartQuantity > 0 && (
            <>
              <NeonButton
                variant="primary"
                className="w-full"
                onClick={() => {
                  setOpen(false);
                  navigate('/checkout');
                }}
              >
                PROCEED TO CHECKOUT (DEMO / WAITLIST)
              </NeonButton>
              <Link
                to="/cart"
                onClick={() => setOpen(false)}
                className="block text-center py-2 text-xs font-mono text-[#33D9FF] hover:underline"
              >
                OPEN FULL CART PAGE (/cart)
              </Link>
            </>
          )}
          <NeonButton
            variant="ghost"
            size="sm"
            className="w-full"
            onClick={() => setOpen(false)}
          >
            CONTINUE SHOPPING
          </NeonButton>
        </div>
      </div>
    </div>
  );
};
