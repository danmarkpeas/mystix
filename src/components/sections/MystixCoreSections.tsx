import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  FileCheck2,
  ShoppingBag,
  PackageCheck,
  Sparkles,
  ChevronDown,
  ShieldCheck,
  CheckCircle2,
  Eye,
  Calendar,
  Truck,
  Award,
  AlertCircle,
} from 'lucide-react';
import { useMystixStore } from '../../store/useMystixStore';
import { MYSTIX_FAQS, MystixFaqItem } from '../../data/mystixCatalogData';
import { ProductHardwareVisual } from '../ProductHardwareVisual';
import {
  GlowingCard,
  NeonButton,
  SectionHeader,
  StockIndicator,
} from '../ui/MystixPrimitives';

const FIVE_STEPS = [
  {
    step: '01',
    title: 'EXPLORE',
    subtitle: 'Review the collection and guarantee.',
    detail:
      'Inspect every eligible SKU in our Drop 001 catalog, check verified Indian retail reference prices, and explore the 3D chest preview.',
    icon: Search,
    accent: '#8656FF',
  },
  {
    step: '02',
    title: 'CHECK THE RULES',
    subtitle: 'Understand categories, valuation, delivery & refunds.',
    detail:
      'Read our transparent multi-item bundle architecture, contemporaneous retail valuation policy (zero inflated MRP), and DOA protection rules.',
    icon: FileCheck2,
    accent: '#33D9FF',
  },
  {
    step: '03',
    title: 'PLACE YOUR ORDER',
    subtitle: 'Complete an ordinary merchandise checkout.',
    detail:
      'Verify your 6-digit Indian PIN code, review the exact GST & ₹99 shipping breakdown, and acknowledge the pre-purchase disclosures.',
    icon: ShoppingBag,
    accent: '#42E8AB',
  },
  {
    step: '04',
    title: 'WE PACK & SHIP',
    subtitle: 'Receive confirmation and shipment tracking.',
    detail:
      'Every box is scanned against our server-side >= ₹1,999 valuation check, sealed with a numbered Collector Card (001–500), and dispatched.',
    icon: PackageCheck,
    accent: '#33D9FF',
  },
  {
    step: '05',
    title: 'UNBOX YOUR SURPRISE',
    subtitle: 'Open the physical package and share your experience.',
    detail:
      'Verify your printed Valuation Certificate inside the box and submit your verified order unboxing photo or video to /unboxings.',
    icon: Sparkles,
    accent: '#FF4DD8',
  },
];

export const HowItWorksTimelineSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 relative overflow-hidden border-t border-[rgba(160,170,210,0.12)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="TRANSPARENT 5-STEP PROCESS"
          title="HOW MYSTIX WORKS"
          subtitle="A straightforward physical merchandise purchase — engineered with verifiable value guarantees from catalog inspection to doorstep delivery."
        />

        {/* Connected Light Trail Bar on Desktop */}
        <div className="relative">
          <div className="hidden lg:block absolute top-14 left-10 right-10 h-0.5 bg-gradient-to-r from-[#8656FF] via-[#33D9FF] to-[#42E8AB] opacity-40 pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 relative z-10">
            {FIVE_STEPS.map((item) => {
              const IconComp = item.icon;
              return (
                <GlowingCard
                  key={item.step}
                  className="flex flex-col justify-between h-full group hover:-translate-y-1.5"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center border transition-transform duration-300 group-hover:scale-110"
                        style={{
                          backgroundColor: `${item.accent}18`,
                          borderColor: `${item.accent}66`,
                          color: item.accent,
                        }}
                      >
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-[#080A12] border border-[rgba(160,170,210,0.2)] text-[#33D9FF]">
                        STEP {item.step}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-[#F7F8FC] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#33D9FF] mb-2.5">
                      {item.subtitle}
                    </p>
                    <p className="text-xs text-[#A6AEC8] leading-relaxed">{item.detail}</p>
                  </div>
                </GlowingCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export const FirstDropLimitedSection: React.FC = () => {
  const edition = useMystixStore((s) => s.edition);
  const packedBoxes = useMystixStore((s) => s.packedBoxes);
  const joinWaitlist = useMystixStore((s) => s.joinWaitlist);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [whatsappOptIn, setWhatsappOptIn] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleWaitlist = (e: React.FormEvent) => {
    e.preventDefault();
    const res = joinWaitlist({
      fullName: fullName.trim() || 'Collector',
      email,
      phone,
      pinCode,
      interestedCategory: 'Drop 001 First 500',
      whatsappOptIn,
    });
    setFeedback(res.message);
    setFullName('');
    setEmail('');
    setPhone('');
    setPinCode('');
  };

  return (
    <section className="py-16 sm:py-24 bg-[#0B0E1A] border-t border-[rgba(160,170,210,0.14)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="LIMITED EDITION COLLECTOR LAUNCH"
          title="DROP 001 — THE FIRST 500"
          subtitle="Strictly 500 physical Tech Mystery Boxes for our inaugural India edition. Every box includes a serialized metallic Collector Card (#001 to #500) and a printed Valuation Audit Certificate."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Real Database-Driven Inventory Telemetry & Pre-Audited Box Archetypes */}
          <div className="lg:col-span-7 space-y-6">
            <StockIndicator />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="mystix-panel rounded-xl p-4">
                <div className="flex items-center gap-2 text-xs font-mono text-[#33D9FF] mb-1">
                  <Calendar className="w-4 h-4" />
                  <span>RELEASE SCHEDULE</span>
                </div>
                <div className="font-display text-base font-bold text-[#F7F8FC]">
                  15 Nov 2026
                </div>
                <div className="text-[11px] text-[#A6AEC8] mt-0.5">
                  Subject to Final Legal Sign-Off
                </div>
              </div>

              <div className="mystix-panel rounded-xl p-4">
                <div className="flex items-center gap-2 text-xs font-mono text-[#42E8AB] mb-1">
                  <Truck className="w-4 h-4" />
                  <span>DISPATCH WINDOW</span>
                </div>
                <div className="font-display text-base font-bold text-[#F7F8FC]">
                  18 Nov 2026
                </div>
                <div className="text-[11px] text-[#A6AEC8] mt-0.5">
                  24–48h Tracked Surface/Air
                </div>
              </div>

              <div className="mystix-panel rounded-xl p-4">
                <div className="flex items-center gap-2 text-xs font-mono text-[#8656FF] mb-1">
                  <Award className="w-4 h-4" />
                  <span>COLLECTOR SERIES</span>
                </div>
                <div className="font-display text-base font-bold text-[#F7F8FC]">
                  Cards #001 – #500
                </div>
                <div className="text-[11px] text-[#A6AEC8] mt-0.5">
                  Serialized Per Physical Box
                </div>
              </div>
            </div>

            {/* Sample Pre-Audited Box Configurations */}
            <div className="mystix-panel rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-sm sm:text-base font-bold text-[#F7F8FC] uppercase tracking-wider">
                  Sample Pre-Audited Box Configurations (All &gt;= ₹1,999)
                </h3>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#42E8AB]/15 text-[#42E8AB]">
                  SERVER VALIDATED
                </span>
              </div>
              <p className="text-xs text-[#A6AEC8]">
                Each Drop 001 box is packed using a 2-item hardware pairing (1 Primary Anchor Device +
                1 Companion Accessory) so the combined contemporaneous retail value always exceeds
                ₹1,999:
              </p>
              <div className="space-y-2 pt-1">
                {packedBoxes.slice(0, 3).map((box) => (
                  <div
                    key={box.id}
                    className="rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.16)] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                  >
                    <div>
                      <div className="font-mono text-[11px] text-[#33D9FF] font-semibold">
                        {box.uniqueBoxCode} • {box.bundleArchetypeName}
                      </div>
                      <div className="text-[#A6AEC8] text-[11px] mt-0.5">
                        {box.items
                          .map((i) => `${i.productName} (₹${i.referenceRetailValueInr})`)
                          .join(' + ')}
                      </div>
                    </div>
                    <div className="shrink-0 font-mono text-xs font-bold text-[#42E8AB] bg-[#42E8AB]/10 border border-[#42E8AB]/30 px-2.5 py-1 rounded-lg">
                      Verified: ₹{box.totalVerifiedMerchandiseValueInr.toLocaleString('en-IN')}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Waitlist Registration Card */}
          <div className="lg:col-span-5 mystix-panel rounded-2xl p-6 border border-[#8656FF]/45 shadow-neon-violet">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#8656FF]/20 text-[#33D9FF] font-mono text-[10px] uppercase tracking-widest mb-3">
              <Sparkles className="w-3 h-3" /> PRIORITY LAUNCH NOTIFICATION
            </div>
            <h3 className="font-display text-xl font-bold text-[#F7F8FC] mb-1">
              Reserve Your Drop 001 Alert
            </h3>
            <p className="text-xs text-[#A6AEC8] mb-5 leading-relaxed">
              Monetary checkout is currently disabled pending final pre-launch sign-off. Join the
              official waitlist to receive an instant alert when collector boxes #001–#500 open.
            </p>

            <form onSubmit={handleWaitlist} className="space-y-3.5">
              <div>
                <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g., Priya Nair"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC] focus:outline-none focus:border-[#33D9FF]"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="priya@example.in"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC] focus:outline-none focus:border-[#33D9FF]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
                    Mobile (India)
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC] focus:outline-none focus:border-[#33D9FF]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
                    6-Digit PIN Code
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={pinCode}
                    onChange={(e) => setPinCode(e.target.value)}
                    placeholder="560001"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC] focus:outline-none focus:border-[#33D9FF]"
                  />
                </div>
              </div>

              <label className="flex items-start gap-2.5 text-xs text-[#A6AEC8] cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={whatsappOptIn}
                  onChange={(e) => setWhatsappOptIn(e.target.checked)}
                  className="mt-0.5 accent-[#8656FF]"
                />
                <span>
                  Opt in to transactional WhatsApp launch alerts (requires authorized provider;
                  zero spam).
                </span>
              </label>

              <NeonButton type="submit" variant="primary" className="w-full">
                JOIN DROP 001 WAITLIST
              </NeonButton>

              {feedback && (
                <div className="rounded-xl bg-[#42E8AB]/15 border border-[#42E8AB]/40 p-3 text-xs text-[#42E8AB] font-mono">
                  {feedback}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export const EligibleCatalogShowcaseSection: React.FC = () => {
  const products = useMystixStore((s) => s.products);
  const setSelectedProductModal = useMystixStore((s) => s.setSelectedProductModal);

  const eligibleProducts = products.filter((p) => p.inclusionStatus === 'INCLUDED_CORE');
  const futureProducts = products.filter((p) => p.inclusionStatus === 'FUTURE_COLLECTION_ONLY');

  return (
    <section className="py-16 sm:py-24 border-t border-[rgba(160,170,210,0.12)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <SectionHeader
          eyebrow="VERIFIED HARDWARE ASSORTMENT"
          title="ELIGIBLE PRODUCTS IN DROP 001"
          subtitle="Every Tech Mystery Box is fulfilled exclusively from our documented Drop 001 catalog below. Click any product to inspect its verified selling price, specifications, BIS compliance, and 12-month warranty."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {eligibleProducts.map((product) => (
            <GlowingCard
              key={product.id}
              className="flex flex-col justify-between h-full p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2 py-0.5 rounded bg-[#42E8AB]/15 border border-[#42E8AB]/35 text-[#42E8AB] font-mono text-[10px] font-semibold">
                    {product.condition.replace(/_/g, ' ')}
                  </span>
                  <span className="font-mono text-[10px] text-[#A6AEC8]">{product.category}</span>
                </div>

                <div className="h-36 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.14)] p-3 mb-4 flex items-center justify-center">
                  <ProductHardwareVisual
                    type={product.svgIllustrationType}
                    accentColor={product.heroOrbitPosition?.accentColor || '#8656FF'}
                  />
                </div>

                <div className="font-mono text-[10px] text-[#33D9FF] uppercase tracking-wider">
                  {product.brand}
                </div>
                <h3 className="font-display text-base font-bold text-[#F7F8FC] mt-0.5 mb-1.5">
                  {product.name}
                </h3>
                <p className="text-xs text-[#A6AEC8] line-clamp-2 mb-4">
                  {product.shortDescription}
                </p>
              </div>

              <div className="pt-3 border-t border-[rgba(160,170,210,0.14)] space-y-3">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[10px] text-[#A6AEC8] uppercase">
                    Verified Ref. Value
                  </span>
                  <span className="font-display text-lg font-bold text-[#42E8AB]">
                    ₹{product.referenceSellingPriceInr.toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProductModal(product)}
                    className="flex-1 py-2 px-3 rounded-lg bg-[#111525] border border-[#8656FF]/40 text-xs font-mono text-[#F7F8FC] hover:border-[#33D9FF] hover:text-[#33D9FF] transition-colors inline-flex items-center justify-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>QUICK SPEC</span>
                  </button>
                  <Link
                    to={`/products/${product.slug}`}
                    className="py-2 px-3 rounded-lg bg-[#8656FF]/20 border border-[#8656FF]/40 text-xs font-mono text-[#33D9FF] hover:bg-[#8656FF]/35 transition-colors"
                  >
                    PAGE →
                  </Link>
                </div>
              </div>
            </GlowingCard>
          ))}
        </div>

        {/* PRODUCT HONESTY SECTION: Future Collections Explicitly Separated */}
        <div className="rounded-2xl bg-[#111525]/90 border border-[#FF4DD8]/35 p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-6">
            <div className="space-y-1.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-[#FF4DD8]/15 border border-[#FF4DD8]/40 text-[#FF4DD8] font-mono text-[10px] uppercase tracking-widest">
                <AlertCircle className="w-3.5 h-3.5" /> PRODUCT HONESTY DISCLOSURE
              </div>
              <h3 className="font-display text-xl font-bold text-[#F7F8FC]">
                Future Collector Tiers — Not Included in Drop 001 (₹1,999 Box)
              </h3>
              <p className="text-xs sm:text-sm text-[#A6AEC8] leading-relaxed">
                Unlike sites that dangle flagship smartphones or gaming consoles on ₹1,999 boxes
                with undisclosed near-zero odds, MYSTIX strictly segregates future high-ticket
                concepts from our active Drop 001 offering.
              </p>
            </div>
            <Link to="/products">
              <NeonButton variant="secondary" size="sm">
                BROWSE FULL CATALOG DIRECTORY
              </NeonButton>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {futureProducts.map((fp) => (
              <div
                key={fp.id}
                className="rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.16)] p-4 flex items-center gap-4"
              >
                <div className="w-20 h-20 rounded-lg bg-[#111525] p-2 shrink-0">
                  <ProductHardwareVisual
                    type={fp.svgIllustrationType}
                    accentColor="#FF4DD8"
                    compact
                  />
                </div>
                <div className="space-y-1">
                  <span className="font-mono text-[10px] text-[#FF4DD8] uppercase">
                    NOT ELIGIBLE IN DROP 001 • ROADMAP CONCEPT
                  </span>
                  <h4 className="font-display text-sm font-bold text-[#F7F8FC]">{fp.name}</h4>
                  <p className="text-xs text-[#A6AEC8]">{fp.shortDescription}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export const FAQAccordionSection: React.FC<{ limit?: number }> = ({ limit }) => {
  const [openId, setOpenId] = useState<number | null>(1);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Overview',
    'Valuation & Guarantee',
    'Products & Eligibility',
    'Shipping & Returns',
    'Legal & Support',
  ];

  const filteredFaqs = MYSTIX_FAQS.filter(
    (f) => selectedCategory === 'All' || f.category === selectedCategory
  );
  const displayedFaqs = limit ? filteredFaqs.slice(0, limit) : filteredFaqs;

  return (
    <section className="py-16 sm:py-24 border-t border-[rgba(160,170,210,0.12)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="20 VERIFIED POLICY ANSWERS"
          title="FREQUENTLY ASKED QUESTIONS"
          subtitle="Clear, accurate answers governed by our published valuation methodology, product eligibility rules, and consumer protection policies."
        />

        {!limit && (
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full font-mono text-xs transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#8656FF] text-white shadow-neon-violet'
                    : 'bg-[#111525] text-[#A6AEC8] border border-[rgba(160,170,210,0.18)] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        <div className="space-y-3">
          {displayedFaqs.map((faq: MystixFaqItem) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-xl border transition-all ${
                  isOpen
                    ? 'bg-[#171B2C] border-[#8656FF]/60 shadow-neon-violet'
                    : 'bg-[#111525]/85 border-[rgba(160,170,210,0.16)] hover:border-[rgba(160,170,210,0.35)]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[#33D9FF] font-bold">
                      Q{String(faq.id).padStart(2, '0')}
                    </span>
                    <span className="font-display text-sm sm:text-base font-bold text-[#F7F8FC]">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-[#33D9FF] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-[#A6AEC8] leading-relaxed border-t border-[rgba(160,170,210,0.12)]">
                    <div className="mb-1.5 font-mono text-[10px] text-[#42E8AB] uppercase">
                      Policy Category: {faq.category}
                    </div>
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {limit && (
          <div className="mt-8 text-center">
            <Link to="/faq">
              <NeonButton variant="secondary">
                READ ALL 20 TRANSPARENCY FAQs →
              </NeonButton>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};
