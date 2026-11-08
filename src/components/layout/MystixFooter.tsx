import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, CheckCircle2, Lock, Sparkles, ArrowUpRight } from 'lucide-react';
import { AnimatedLogo, NeonButton } from '../ui/MystixPrimitives';
import { useMystixStore } from '../../store/useMystixStore';

export const MystixFooter: React.FC = () => {
  const joinWaitlist = useMystixStore((s) => s.joinWaitlist);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setStatusMsg('Please enter a valid email address.');
      return;
    }
    const res = joinWaitlist({
      fullName: name.trim() || 'MYSTIX Insider',
      email,
      interestedCategory: 'All Tech Drops',
      whatsappOptIn: false,
    });
    setStatusMsg(res.message);
    setEmail('');
    setName('');
  };

  return (
    <footer className="bg-[#04010A] border-t border-[#D946EF]/25 text-[#C4B5E3] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Guarantee Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-[#0F0722] via-[#1C0D38] to-[#0F0722] border border-[#E5A95E]/45 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-neon-violet">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#E5A95E]">
              <Sparkles className="w-3.5 h-3.5 text-[#00F0FF]" />
              <span>JOIN THE DROP 001 LAUNCH WAITLIST</span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#FDF8FF]">
              Be First in Line for the First 500 Physical Tech Boxes.
            </h3>
            <p className="text-xs sm:text-sm text-[#C4B5E3]">
              Real-money payments remain safely disabled until pre-launch legal and processor
              approvals are complete. Register for early collector access.
            </p>
          </div>

          <form
            onSubmit={handleNewsletterSubmit}
            className="flex flex-col sm:flex-row gap-2.5 w-full lg:w-auto"
          >
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              aria-label="Your Name for Waitlist"
              className="px-4 py-2.5 rounded-xl bg-[#06020E] border border-[#D946EF]/35 text-xs text-[#FDF8FF] focus:outline-none focus:border-[#00F0FF]"
            />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.in"
              aria-label="Email Address for Waitlist"
              className="px-4 py-2.5 rounded-xl bg-[#06020E] border border-[#D946EF]/35 text-xs text-[#FDF8FF] focus:outline-none focus:border-[#00F0FF] min-w-[220px]"
            />
            <NeonButton type="submit" variant="primary" size="md">
              JOIN WAITLIST
            </NeonButton>
          </form>
        </div>

        {statusMsg && (
          <div className="rounded-xl bg-[#42E8AB]/15 border border-[#42E8AB]/40 px-4 py-2.5 text-xs text-[#42E8AB] font-mono">
            {statusMsg}
          </div>
        )}

        {/* Multi-Column Sitemap */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <AnimatedLogo />
            <p className="text-xs leading-relaxed max-w-sm text-[#A6AEC8]">
              MYSTIX is a physical consumer electronics mystery-box e-commerce platform built for
              India. Every ₹1,999 box is backed by a verified minimum retail merchandise value of
              ₹1,999. Zero prize wheels, zero wagering, 100% physical hardware.
            </p>
            <div className="flex flex-wrap gap-2 pt-1 font-mono text-[10px]">
              <span className="px-2.5 py-1 rounded bg-[#111525] border border-[rgba(160,170,210,0.16)] text-[#42E8AB] inline-flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> VALUE FLOOR &gt;= ₹1,999
              </span>
              <span className="px-2.5 py-1 rounded bg-[#111525] border border-[rgba(160,170,210,0.16)] text-[#33D9FF] inline-flex items-center gap-1">
                <Lock className="w-3 h-3" /> NO WAGERING OR SLOTS
              </span>
            </div>
          </div>

          {/* Group 1: EXPLORE */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#F7F8FC] font-bold mb-3.5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF]" />
              <span>EXPLORE</span>
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/boxes/tech-mystery-box" className="hover:text-[#33D9FF] transition-colors">
                  The Box
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="hover:text-[#33D9FF] transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/unboxings" className="hover:text-[#33D9FF] transition-colors">
                  Unboxings
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#33D9FF] transition-colors">
                  FAQs
                </Link>
              </li>
              <li className="pt-2 border-t border-[rgba(160,170,210,0.1)]">
                <Link to="/products" className="text-[#A6AEC8] hover:text-[#33D9FF] transition-colors">
                  Eligible Product Catalog
                </Link>
              </li>
            </ul>
          </div>

          {/* Group 2: TRUST & SUPPORT */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#F7F8FC] font-bold mb-3.5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#42E8AB]" />
              <span>TRUST & SUPPORT</span>
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/guarantee" className="text-[#42E8AB] hover:underline inline-flex items-center gap-1">
                  <span>Our Guarantee</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
              <li>
                <Link to="/rules" className="hover:text-[#33D9FF] transition-colors">
                  Terms & Rules
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="hover:text-[#33D9FF] transition-colors">
                  Shipping & Returns
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#33D9FF] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-[#33D9FF] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li className="pt-2 border-t border-[rgba(160,170,210,0.1)]">
                <Link to="/track-order" className="text-[#A6AEC8] hover:text-[#33D9FF] transition-colors">
                  Order & Shipment Tracking
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Pre-Launch Disclosure Bar */}
        <div className="pt-8 border-t border-[rgba(160,170,210,0.12)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] font-mono text-[#A6AEC8]/80">
          <div>
            © {new Date().getFullYear()} MYSTIX INDIA (PRE-LAUNCH DEMO ENVIRONMENT). ALL PRICES IN INR (₹).
          </div>
          <div className="flex items-center gap-2 text-[#42E8AB]">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>PHYSICAL E-COMMERCE • MONETARY CHECKOUT LOCKED UNTIL APPROVAL</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
