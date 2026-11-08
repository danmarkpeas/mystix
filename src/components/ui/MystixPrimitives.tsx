import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Sparkles,
  Box,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  Cookie,
} from 'lucide-react';
import { useMystixStore } from '../../store/useMystixStore';

export const AnimatedLogo: React.FC<{ compact?: boolean; className?: string }> = ({
  compact = false,
  className = '',
}) => {
  return (
    <Link
      to="/"
      className={`group inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#33D9FF] rounded-lg transition-transform duration-200 group-hover:scale-[1.02] active:scale-[0.98] ${className}`}
      aria-label="MYSTIX - Mystery Box Experience Home"
    >
      <img
        src="/assets/mystix/mystix-brand-logo.png"
        alt="MYSTIX - Mystery Box Experience"
        className="h-8 sm:h-9 md:h-10 lg:h-11 w-auto object-contain filter drop-shadow-[0_0_14px_rgba(184,41,255,0.4)] transition-all duration-300 group-hover:brightness-110 group-hover:drop-shadow-[0_0_20px_rgba(0,229,255,0.55)]"
      />
    </Link>
  );
};

interface NeonButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'cyan' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  icon?: React.ReactNode;
}

export const NeonButton: React.FC<NeonButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  icon,
  className = '',
  ...props
}) => {
  const baseStyles =
    'relative inline-flex items-center justify-center gap-2 font-display font-semibold tracking-wider uppercase rounded-lg transition-all duration-200 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#33D9FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080A12] active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none';

  const sizeStyles = {
    sm: 'px-3.5 py-2 text-xs',
    md: 'px-5 py-2.5 text-xs sm:text-sm',
    lg: 'px-7 py-3.5 text-sm sm:text-base',
  }[size];

  const variantStyles = {
    primary:
      'bg-gradient-to-r from-[#B829FF] via-[#9333EA] to-[#D946EF] text-[#F9F6FF] border border-[#F3C178]/55 shadow-neon-violet hover:brightness-110 hover:shadow-[0_0_38px_-2px_rgba(217,70,239,0.85)] mystix-light-sweep',
    cyan:
      'bg-gradient-to-r from-[#00B8D9] via-[#00E5FF] to-[#33D9FF] text-[#06020E] font-bold border border-[#A5F3FC]/75 shadow-neon-cyan hover:brightness-110',
    secondary:
      'bg-[#160B30]/90 text-[#F9F6FF] border border-[#E5A95E]/50 hover:border-[#00F0FF] hover:bg-[#211045] hover:shadow-neon-cyan',
    ghost:
      'bg-transparent text-[#B8A9D9] border border-[rgba(184,41,255,0.28)] hover:text-[#F9F6FF] hover:border-[#D946EF]/65 hover:bg-[#120829]',
    danger:
      'bg-[#FF36D9]/15 text-[#FF36D9] border border-[#FF36D9]/45 hover:bg-[#FF36D9]/25',
  }[variant];

  return (
    <button
      disabled={disabled || loading}
      className={`${baseStyles} ${sizeStyles} ${variantStyles} ${className}`}
      {...props}
    >
      {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : icon}
      <span>{children}</span>
    </button>
  );
};

export const GlowingCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
  accent?: 'violet' | 'cyan' | 'green' | 'pink';
}> = ({ children, className = '', interactive = true, accent = 'violet' }) => {
  const accentBorder = {
    violet: 'hover:border-[#8656FF]/55',
    cyan: 'hover:border-[#33D9FF]/55',
    green: 'hover:border-[#42E8AB]/55',
    pink: 'hover:border-[#FF4DD8]/55',
  }[accent];

  return (
    <div
      className={`rounded-2xl p-6 ${
        interactive ? `mystix-panel-interactive ${accentBorder}` : 'mystix-panel'
      } ${className}`}
    >
      {children}
    </div>
  );
};

export const StockIndicator: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const edition = useMystixStore((s) => s.edition);
  const pctRemaining = Math.round((edition.availableUnits / edition.totalCapacity) * 100);

  return (
    <div className="rounded-xl bg-[#111525]/95 border border-[rgba(160,170,210,0.18)] p-4">
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#42E8AB] animate-pulse" />
          <span className="font-mono text-xs uppercase tracking-wider text-[#F7F8FC] font-semibold">
            {edition.code} EDITION CAPACITY
          </span>
        </div>
        <span className="font-mono text-xs text-[#33D9FF] font-bold">
          {edition.availableUnits} / {edition.totalCapacity} REMAINING
        </span>
      </div>
      <div className="w-full h-2 rounded-full bg-[#080A12] overflow-hidden border border-[rgba(160,170,210,0.14)]">
        <div
          className="h-full bg-gradient-to-r from-[#8656FF] via-[#33D9FF] to-[#42E8AB] transition-all duration-500"
          style={{ width: `${pctRemaining}%` }}
        />
      </div>
      {!compact && (
        <div className="mt-2.5 flex flex-wrap items-center justify-between text-[11px] text-[#A6AEC8] font-mono gap-2">
          <span>Reserved in Checkout: {edition.reservedUnits}</span>
          <span>Fulfilled / Demo Committed: {edition.soldUnits}</span>
          <span>Collector Series: #001 – #500</span>
        </div>
      )}
    </div>
  );
};

export const GuaranteeCard: React.FC<{ compact?: boolean; className?: string }> = ({ compact = false, className = '' }) => {
  return (
    <div className={`rounded-2xl bg-gradient-to-br from-[#171B2C] via-[#131829] to-[#0D1120] border border-[#42E8AB]/35 p-6 shadow-neon-green relative overflow-hidden ${className}`}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#42E8AB]/15 border border-[#42E8AB]/40 flex items-center justify-center shrink-0 text-[#42E8AB]">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#42E8AB]/15 border border-[#42E8AB]/30 text-[#42E8AB] font-mono text-[10px] uppercase tracking-widest mb-2">
              <CheckCircle2 className="w-3 h-3" /> VERIFIED RETAIL VALUE FLOOR
            </div>
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#F7F8FC]">
              ₹1,999 IN. ₹1,999+ IN MERCHANDISE VALUE.
            </h3>
            <p className="text-xs sm:text-sm text-[#A6AEC8] mt-1.5 max-w-2xl leading-relaxed">
              Every fulfilled Tech Mystery Box contains authentic physical hardware with a combined
              contemporaneous retail selling value of <strong className="text-[#F7F8FC]">at least ₹1,999</strong> (excluding ₹99 shipping),
              calculated strictly from verified Indian retail selling prices — never inflated package MRP.
            </p>
          </div>
        </div>
        {compact ? (
          <div className="shrink-0 mt-2 md:mt-0">
            <Link
              to="/guarantee"
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#42E8AB]/15 border border-[#42E8AB]/45 text-[#42E8AB] font-mono text-xs font-semibold hover:bg-[#42E8AB]/25 transition-colors"
            >
              View Our Guarantee →
            </Link>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row md:flex-col gap-2 shrink-0">
            <Link
              to="/guarantee"
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#42E8AB]/15 border border-[#42E8AB]/45 text-[#42E8AB] font-mono text-xs font-semibold hover:bg-[#42E8AB]/25 transition-colors"
            >
              View Our Guarantee →
            </Link>
            <Link
              to="/rules"
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#111525] border border-[rgba(160,170,210,0.2)] text-[#A6AEC8] font-mono text-xs hover:text-white transition-colors"
            >
              ALLOCATION RULES
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export const EmptyState: React.FC<{
  title: string;
  description: string;
  actionLabel?: string;
  actionTo?: string;
}> = ({ title, description, actionLabel = 'EXPLORE THE TECH BOX', actionTo = '/boxes/tech-mystery-box' }) => (
  <div className="mystix-panel rounded-2xl p-10 text-center max-w-lg mx-auto my-8">
    <div className="w-16 h-16 rounded-2xl bg-[#8656FF]/15 border border-[#8656FF]/40 flex items-center justify-center mx-auto mb-4 text-[#33D9FF]">
      <Box className="w-8 h-8" />
    </div>
    <h3 className="font-display text-xl font-bold text-[#F7F8FC] mb-2">{title}</h3>
    <p className="text-sm text-[#A6AEC8] mb-6 leading-relaxed">{description}</p>
    <Link to={actionTo}>
      <NeonButton variant="primary">{actionLabel}</NeonButton>
    </Link>
  </div>
);

export const ErrorState: React.FC<{ title: string; message: string; onRetry?: () => void }> = ({
  title,
  message,
  onRetry,
}) => (
  <div className="rounded-2xl bg-[#171B2C] border border-[#FF4DD8]/40 p-6 text-center max-w-md mx-auto">
    <AlertTriangle className="w-8 h-8 text-[#FF4DD8] mx-auto mb-3" />
    <h4 className="font-display font-bold text-base text-[#F7F8FC] mb-1">{title}</h4>
    <p className="text-xs text-[#A6AEC8] mb-4">{message}</p>
    {onRetry && (
      <NeonButton variant="secondary" size="sm" onClick={onRetry}>
        Retry Action
      </NeonButton>
    )}
  </div>
);

export const LoadingSkeleton: React.FC<{ lines?: number }> = ({ lines = 3 }) => (
  <div className="mystix-panel rounded-2xl p-6 animate-pulse space-y-3">
    <div className="h-5 w-1/3 bg-[#1E243B] rounded" />
    {Array.from({ length: lines }).map((_, idx) => (
      <div key={idx} className="h-3.5 w-full bg-[#151A2C] rounded" />
    ))}
  </div>
);

export const CookieConsent: React.FC = () => {
  const cookieConsent = useMystixStore((s) => s.cookieConsent);
  const setCookieConsent = useMystixStore((s) => s.setCookieConsent);

  if (cookieConsent !== 'UNDETERMINED') return null;

  return (
    <div
      role="region"
      aria-label="Privacy & Analytics Consent"
      className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-50 mystix-panel rounded-2xl p-4 border border-[#8656FF]/45 shadow-2xl"
    >
      <div className="flex items-start gap-3">
        <Cookie className="w-5 h-5 text-[#33D9FF] shrink-0 mt-0.5" />
        <div className="text-xs text-[#A6AEC8] leading-relaxed">
          <p className="font-semibold text-[#F7F8FC] mb-1">
            Privacy-First Telemetry & Cookie Preferences
          </p>
          We use essential session storage for your cart and optional consent-gated analytics to
          measure catalog engagement. No third-party ad trackers are loaded without consent.
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setCookieConsent('ACCEPTED_ALL')}
              className="px-3 py-1.5 rounded-lg bg-[#8656FF] text-white font-mono text-[11px] font-semibold hover:brightness-110"
            >
              Accept Analytics
            </button>
            <button
              type="button"
              onClick={() => setCookieConsent('ESSENTIAL_ONLY')}
              className="px-3 py-1.5 rounded-lg bg-[#111525] border border-[rgba(160,170,210,0.25)] text-[#A6AEC8] font-mono text-[11px] hover:text-white"
            >
              Essential Only
            </button>
            <Link to="/privacy" className="text-[11px] text-[#33D9FF] underline ml-auto">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export const SectionHeader: React.FC<{
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}> = ({ eyebrow, title, subtitle, align = 'center' }) => (
  <div className={align === 'center' ? 'text-center max-w-3xl mx-auto mb-12' : 'mb-10'}>
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8656FF]/15 border border-[#8656FF]/35 text-[#33D9FF] font-mono text-xs uppercase tracking-[0.2em] mb-3">
      <Sparkles className="w-3.5 h-3.5" />
      <span>{eyebrow}</span>
    </div>
    <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#F7F8FC] tracking-tight">
      {title}
    </h2>
    {subtitle && (
      <p className="text-sm sm:text-base text-[#A6AEC8] mt-3 leading-relaxed">{subtitle}</p>
    )}
  </div>
);
