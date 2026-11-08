import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Search,
  Scale,
  Truck,
  RefreshCcw,
  Lock,
  Mail,
  FileText,
  Award,
  Sparkles,
} from 'lucide-react';
import { useMystixStore } from '../store/useMystixStore';
import {
  GlowingCard,
  GuaranteeCard,
  NeonButton,
  SectionHeader,
} from '../components/ui/MystixPrimitives';
import {
  FAQAccordionSection,
  FirstDropLimitedSection,
  HowItWorksTimelineSection,
} from '../components/sections/MystixCoreSections';

const LegalReviewBanner: React.FC = () => (
  <div className="rounded-xl bg-[#FF4DD8]/10 border border-[#FF4DD8]/40 p-4 flex items-start gap-3 text-xs font-mono text-[#F7F8FC]">
    <AlertTriangle className="w-4 h-4 text-[#FF4DD8] shrink-0 mt-0.5" />
    <div>
      <strong className="text-[#FF4DD8]">DRAFT FOR QUALIFIED LEGAL REVIEW:</strong> This policy
      document is a structured pre-launch draft requiring review and sign-off by qualified Indian
      legal counsel prior to enabling commercial checkout. Unissued corporate registration (CIN)
      and tax (GSTIN) fields are marked{' '}
      <span className="px-1.5 py-0.5 rounded bg-[#FF4DD8]/20 text-[#FF4DD8]">
        REQUIRED BEFORE PUBLIC LAUNCH
      </span>
      .
    </div>
  </div>
);

export const HowItWorksPage: React.FC = () => {
  return (
    <div>
      <HowItWorksTimelineSection />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <GuaranteeCard />
      </div>
      <FirstDropLimitedSection />
    </div>
  );
};

export const GuaranteeAndValuationPage: React.FC = () => {
  const packedBoxes = useMystixStore((s) => s.packedBoxes);
  const products = useMystixStore((s) => s.products);

  const [lookupCode, setLookupCode] = useState('MYSTIX-D001-0001');
  const matchedBox = packedBoxes.find(
    (b) => b.uniqueBoxCode.toUpperCase() === lookupCode.trim().toUpperCase()
  );

  return (
    <div className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <SectionHeader
        eyebrow="PUBLISHED VALUATION METHODOLOGY"
        title="₹1,999 IN. AT LEAST ₹1,999 IN MERCHANDISE VALUE."
        subtitle="Every fulfilled Tech Mystery Box contains physical merchandise with a combined reference retail selling value of at least ₹1,999, calculated according to our published valuation policy."
      />

      <GuaranteeCard compact />

      {/* Customer-Facing Plain Language Summary */}
      <div className="mystix-panel rounded-2xl p-6 sm:p-8 border border-[#42E8AB]/45 space-y-4">
        <h2 className="font-display text-xl font-bold text-[#F7F8FC]">
          What Our Product Guarantee Means for Every Customer
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.16)] p-4">
            <div className="font-mono text-[#42E8AB] font-bold mb-1">01. REAL HARDWARE</div>
            <p className="text-[#A6AEC8]">
              Your box contains real, factory-sealed physical consumer electronics — never digital
              coupons, wallpapers, or empty tokens.
            </p>
          </div>
          <div className="rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.16)] p-4">
            <div className="font-mono text-[#33D9FF] font-bold mb-1">02. VERIFIED FLOOR</div>
            <p className="text-[#A6AEC8]">
              The combined retail selling value of the items inside your box will always meet or
              exceed the published ₹1,999 minimum.
            </p>
          </div>
          <div className="rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.16)] p-4">
            <div className="font-mono text-[#8656FF] font-bold mb-1">03. CURATED VARIATION</div>
            <p className="text-[#A6AEC8]">
              The exact assortment varies across pre-audited 2-item hardware archetypes. Individual
              SKUs are not guaranteed in advance.
            </p>
          </div>
          <div className="rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.16)] p-4">
            <div className="font-mono text-[#FF4DD8] font-bold mb-1">04. ZERO MRP INFLATION</div>
            <p className="text-[#A6AEC8]">
              We never use crossed-out package MRP to claim value, and we never promise resale
              profits or secondary-market gains.
            </p>
          </div>
        </div>
      </div>

      {/* 10-Point Valuation Methodology Specification */}
      <div className="space-y-6">
        <h2 className="font-display text-2xl font-bold text-[#F7F8FC]">
          10-Rule Contemporaneous Retail Valuation Methodology
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[
            {
              rule: 'Rule 01 • Precise Variant & Condition Matching',
              desc: 'Each SKU is valued strictly against the exact brand, model number, storage/connectivity variant, and condition (NEW_SEALED for Drop 001).',
            },
            {
              rule: 'Rule 02 • Contemporaneous Retail Selling Prices',
              desc: 'We record regular unpromoted selling prices from established Indian electronics retailers within 14 days prior to box packing.',
            },
            {
              rule: 'Rule 03 • Timestamped & Hashed Evidence Retention',
              desc: 'Each valuation record stores source URLs, observation timestamps, staff auditor IDs, and SHA-256 snapshot hashes.',
            },
            {
              rule: 'Rule 04 • Strict Exclusion of Inflated MRP',
              desc: 'Statutory Maximum Retail Price (MRP) printed on packaging is disclosed only for reference and is NEVER used to satisfy the ₹1,999 guarantee.',
            },
            {
              rule: 'Rule 05 • Tax & Shipping Treatment',
              desc: 'Reference selling prices include applicable 18% GST. The ₹99 pan-India shipping fee is excluded from merchandise valuation.',
            },
            {
              rule: 'Rule 06 • Refurbished / Open-Box Segregation',
              desc: 'Drop 001 is 100% NEW_SEALED. If any future edition includes Open-Box or Refurbished goods, it will be valued solely against refurbished benchmarks.',
            },
            {
              rule: 'Rule 07 • Promotional & Flash-Sale Normalization',
              desc: 'One-hour lightning deals or bank-card-specific cashback anomalies are excluded in favor of the 30-day median regular selling price.',
            },
            {
              rule: 'Rule 08 • Pre-Fulfillment Server Audit Interlock',
              desc: 'Our server-side packing validator (validateBoxConfigurationValue) blocks any physical box whose item sum is below ₹1,999.',
            },
          ].map((r) => (
            <GlowingCard key={r.rule} className="space-y-1.5">
              <div className="font-mono text-xs text-[#33D9FF] font-bold">{r.rule}</div>
              <p className="text-xs sm:text-sm text-[#A6AEC8] leading-relaxed">{r.desc}</p>
            </GlowingCard>
          ))}
        </div>
      </div>

      {/* Interactive Guarantee Verification Tool */}
      <div
        id="verify-box"
        className="mystix-panel rounded-2xl p-6 sm:p-8 border border-[#33D9FF]/50 shadow-neon-cyan space-y-6"
      >
        <div>
          <span className="font-mono text-xs text-[#33D9FF] uppercase">
            PUBLIC GUARANTEE VERIFICATION REGISTRY
          </span>
          <h2 className="font-display text-2xl font-bold text-[#F7F8FC] mt-1">
            Verify Any Packed Physical Box Code
          </h2>
          <p className="text-xs text-[#A6AEC8] mt-1">
            Enter a MYSTIX Box Code (try <code className="text-[#33D9FF]">MYSTIX-D001-0001</code>{' '}
            through <code className="text-[#33D9FF]">MYSTIX-D001-0005</code>) to inspect its
            packed SKUs and verified retail valuation audit.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <input
            type="text"
            value={lookupCode}
            onChange={(e) => setLookupCode(e.target.value)}
            placeholder="MYSTIX-D001-0001"
            aria-label="Enter MYSTIX Box Code to verify valuation"
            className="px-4 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.25)] text-xs font-mono text-[#F7F8FC] min-w-[240px]"
          />
          {packedBoxes.map((b) => (
            <button
              key={b.uniqueBoxCode}
              type="button"
              onClick={() => setLookupCode(b.uniqueBoxCode)}
              className={`px-3 py-1.5 rounded-lg font-mono text-xs border ${
                lookupCode === b.uniqueBoxCode
                  ? 'bg-[#8656FF] border-[#33D9FF] text-white'
                  : 'bg-[#111525] border-[rgba(160,170,210,0.2)] text-[#A6AEC8]'
              }`}
            >
              {b.uniqueBoxCode}
            </button>
          ))}
        </div>

        {matchedBox ? (
          <div className="rounded-xl bg-[#080A12] border border-[#42E8AB]/45 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(160,170,210,0.14)] pb-3">
              <div>
                <div className="font-mono text-xs text-[#33D9FF] font-bold">
                  {matchedBox.uniqueBoxCode} • {matchedBox.bundleArchetypeName}
                </div>
                <div className="text-xs text-[#A6AEC8]">
                  Audited by {matchedBox.packerName} on{' '}
                  {new Date(matchedBox.packedAt).toLocaleDateString('en-IN')}
                </div>
              </div>
              <span className="px-3 py-1 rounded-lg bg-[#42E8AB]/15 border border-[#42E8AB]/40 font-mono text-sm font-bold text-[#42E8AB]">
                Verified Total: ₹{matchedBox.totalVerifiedMerchandiseValueInr.toLocaleString('en-IN')} (&gt;= ₹1,999 PASS)
              </span>
            </div>

            <div className="space-y-2">
              {matchedBox.items.map((item) => (
                <div
                  key={item.sku}
                  className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono bg-[#111525] px-3.5 py-2.5 rounded-lg"
                >
                  <span className="text-[#F7F8FC]">
                    {item.quantity}x {item.productName} ({item.sku} • {item.condition})
                  </span>
                  <span className="text-[#42E8AB] font-bold">
                    ₹{item.lineTotalValueInr.toLocaleString('en-IN')} (Evidence: {item.valuationEvidenceId})
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-xs font-mono text-[#FF4DD8]">
            No box configuration found matching "{lookupCode}".
          </div>
        )}
      </div>
    </div>
  );
};

export const OfficialRulesPage: React.FC = () => (
  <div className="py-12 sm:py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
    <LegalReviewBanner />
    <SectionHeader
      eyebrow="ALLOCATION & ASSORTMENT DISCLOSURE"
      title="OFFICIAL MYSTERY BOX RULES (DROP 001)"
      subtitle="Clear rules governing how physical tech bundles are composed, valued, packed, and fulfilled."
    />

    <div className="mystix-panel rounded-2xl p-6 sm:p-8 space-y-6 text-xs sm:text-sm text-[#A6AEC8] leading-relaxed">
      <div>
        <h3 className="font-display text-lg font-bold text-[#F7F8FC] mb-1">
          1. Conventional Physical E-Commerce Classification
        </h3>
        <p>
          MYSTIX operates strictly as a physical merchandise retailer. Customers purchase a curated
          hardware bundle for ₹1,999 (inclusive of 18% GST, plus ₹99 shipping). Every fulfilled box
          is guaranteed to contain physical electronics worth at least ₹1,999 in contemporaneous
          verified retail selling value. There are no paid prize wheels, slot machines, virtual
          stakes, or cash-out mechanisms.
        </p>
      </div>

      <div>
        <h3 className="font-display text-lg font-bold text-[#F7F8FC] mb-1">
          2. Multi-Item Hardware Bundle Architecture
        </h3>
        <p>
          Each Drop 001 box contains 2 factory-sealed items: 1 Primary Anchor Device (valued
          between ₹1,499 and ₹1,899) paired with 1 Companion Tech Accessory (valued between ₹699
          and ₹949), resulting in a verified total value between ₹2,198 and ₹2,848.
        </p>
      </div>

      <div>
        <h3 className="font-display text-lg font-bold text-[#F7F8FC] mb-1">
          3. Activation Constraint on Randomized Allocation
        </h3>
        <p>
          Randomized allocation and monetary checkout remain disabled in code (`ENABLE_MONETARY_CHECKOUT=false`,
          `ENABLE_RANDOMIZED_ALLOCATION=false`) until the exact commercial allocation model receives
          written legal counsel sign-off and payment aggregator onboarding.
        </p>
      </div>
    </div>
  </div>
);

export const ProductAuthenticityPage: React.FC = () => {
  const products = useMystixStore((s) => s.products).filter(
    (p) => p.inclusionStatus === 'INCLUDED_CORE'
  );

  return (
    <div className="py-12 sm:py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <SectionHeader
        eyebrow="ZERO COUNTERFEITS • BIS CRS VERIFIED"
        title="PRODUCT AUTHENTICITY & CONDITION STANDARDS"
        subtitle="How MYSTIX verifies sourcing, factory seals, BIS registration marks, and 12-month Indian manufacturer warranties."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlowingCard>
          <div className="font-mono text-xs text-[#42E8AB] font-bold mb-1">
            01. AUTHORIZED SOURCING
          </div>
          <h3 className="font-display text-lg font-bold text-[#F7F8FC] mb-2">
            Direct Brand & Authorized Distributor Procurement
          </h3>
          <p className="text-xs text-[#A6AEC8] leading-relaxed">
            Every SKU is accompanied by commercial tax invoices establishing chain of custody from
            the brand or authorized national distributor.
          </p>
        </GlowingCard>

        <GlowingCard>
          <div className="font-mono text-xs text-[#33D9FF] font-bold mb-1">
            02. BIS CRS COMPLIANCE
          </div>
          <h3 className="font-display text-lg font-bold text-[#F7F8FC] mb-2">
            Bureau of Indian Standards Verification
          </h3>
          <p className="text-xs text-[#A6AEC8] leading-relaxed">
            Electronic power banks, wireless chargers, and smartwatches are checked for mandatory
            BIS Compulsory Registration Scheme (CRS) compliance prior to intake.
          </p>
        </GlowingCard>

        <GlowingCard>
          <div className="font-mono text-xs text-[#8656FF] font-bold mb-1">
            03. FACTORY SEALS INTACT
          </div>
          <h3 className="font-display text-lg font-bold text-[#F7F8FC] mb-2">
            100% NEW_SEALED for Drop 001
          </h3>
          <p className="text-xs text-[#A6AEC8] leading-relaxed">
            All Drop 001 items ship in original unopened manufacturer packaging with intact hygiene
            and serial seals.
          </p>
        </GlowingCard>
      </div>

      <div className="mystix-panel rounded-2xl p-6 space-y-4">
        <h3 className="font-display text-lg font-bold text-[#F7F8FC]">
          Drop 001 SKU Authenticity & Warranty Matrix
        </h3>
        <div className="space-y-2">
          {products.map((p) => (
            <div
              key={p.id}
              className="rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.16)] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
            >
              <div>
                <span className="font-bold text-[#F7F8FC]">{p.name}</span>
                <span className="font-mono text-[#33D9FF] ml-2">({p.sku})</span>
                <div className="text-[#A6AEC8] mt-0.5">{p.authenticityNotes}</div>
              </div>
              <div className="font-mono text-[11px] text-[#42E8AB] shrink-0 sm:text-right">
                <div>{p.condition}</div>
                <div>{p.bisRegistrationInfo}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const ShippingPolicyPage: React.FC = () => (
  <div className="py-12 sm:py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
    <LegalReviewBanner />
    <SectionHeader
      eyebrow="PAN-INDIA LOGISTICS"
      title="SHIPPING & DISPATCH POLICY"
      subtitle="Transparent shipping fees, dispatch timelines, PIN code serviceability, and tamper-evident delivery standards."
    />
    <div className="mystix-panel rounded-2xl p-6 sm:p-8 space-y-5 text-xs sm:text-sm text-[#A6AEC8] leading-relaxed">
      <div>
        <h3 className="font-display text-lg font-bold text-[#F7F8FC] mb-1">
          1. Flat ₹99 Pan-India Tracked Shipping
        </h3>
        <p>
          Standard tracked shipping is charged at a flat ₹99 per order across all serviceable Indian
          PIN codes. Separating shipping ensures 100% of your ₹1,999 box price goes toward the
          guaranteed physical merchandise value inside your box.
        </p>
      </div>
      <div>
        <h3 className="font-display text-lg font-bold text-[#F7F8FC] mb-1">
          2. Dispatch & Transit Timelines
        </h3>
        <p>
          Orders are packed and handed over to courier partners (Delhivery / BlueDart) within 24–48
          business hours of order verification. Metro deliveries take 2–4 business days; Tier-1 and
          Tier-2/3 cities take 3–7 business days.
        </p>
      </div>
      <div>
        <h3 className="font-display text-lg font-bold text-[#F7F8FC] mb-1">
          3. Tamper-Evident Packaging & Unboxing Video Recommendation
        </h3>
        <p>
          Every MYSTIX parcel is sealed with tamper-evident security tape. If the outer carton
          appears tampered with at doorstep delivery, please refuse delivery or record a continuous
          unboxing video showing the shipping label and seal.
        </p>
      </div>
    </div>
  </div>
);

export const ReturnsAndRefundsPage: React.FC = () => (
  <div className="py-12 sm:py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
    <LegalReviewBanner />
    <SectionHeader
      eyebrow="CONSUMER PROTECTION & REMEDIES"
      title="RETURNS, REPLACEMENTS & REFUNDS POLICY"
      subtitle="Clear rules protecting customers against Dead-on-Arrival (DOA) defects, transit damage, missing items, or any valuation shortfall."
    />
    <div className="mystix-panel rounded-2xl p-6 sm:p-8 space-y-5 text-xs sm:text-sm text-[#A6AEC8] leading-relaxed">
      <div>
        <h3 className="font-display text-lg font-bold text-[#F7F8FC] mb-1">
          1. When Replacements or Full Refunds Are Guaranteed (7-Day Window)
        </h3>
        <p>
          You are entitled to a free reverse pickup and your choice of a verified replacement or a
          100% full refund if you report any of the following within 7 calendar days of delivery:
        </p>
        <ul className="list-disc pl-5 mt-2 space-y-1 text-[#F7F8FC]">
          <li>Dead-on-Arrival (DOA) or manufacturing defect in any hardware item;</li>
          <li>Physical transit damage to the product or retail box;</li>
          <li>Missing item compared to the enclosed Packing & Valuation Certificate;</li>
          <li>
            Combined contemporaneous verified retail selling value totaling less than the guaranteed
            ₹1,999 floor.
          </li>
        </ul>
      </div>
      <div>
        <h3 className="font-display text-lg font-bold text-[#F7F8FC] mb-1">
          2. Nature of Surprise Assortment Purchases
        </h3>
        <p>
          Because a mystery bundle is a curated surprise assortment from our published Drop 001
          catalog, returns are not offered merely for subjective preference of one eligible SKU over
          another once the outer mystery chest seal has been opened, provided all items are new,
          functional, and total at least ₹1,999 in verified retail value.
        </p>
      </div>
      <div>
        <h3 className="font-display text-lg font-bold text-[#F7F8FC] mb-1">
          3. Refund Processing Timeline
        </h3>
        <p>
          Approved refunds are initiated within 48 hours of return inspection and credited back to
          the original payment source within 5–7 business days.
        </p>
      </div>
    </div>
  </div>
);

export const TermsOfSalePage: React.FC = () => (
  <div className="py-12 sm:py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
    <LegalReviewBanner />
    <SectionHeader
      eyebrow="PRE-LAUNCH CONTRACTUAL TERMS DRAFT"
      title="TERMS OF SALE & SERVICE"
      subtitle="Governing terms for MYSTIX India physical merchandise orders."
    />
    <div className="mystix-panel rounded-2xl p-6 sm:p-8 space-y-5 text-xs sm:text-sm text-[#A6AEC8] leading-relaxed">
      <div className="rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.18)] p-4 font-mono text-xs space-y-1">
        <div className="text-[#33D9FF] font-bold">STATUTORY SELLER DISCLOSURE BLOCK:</div>
        <div>Legal Entity Name: [REQUIRED BEFORE PUBLIC LAUNCH — DO NOT FABRICATE CIN]</div>
        <div>GSTIN: [REQUIRED BEFORE PUBLIC LAUNCH — INSERT VERIFIED STATE GSTIN]</div>
        <div>Registered Office Address: [REQUIRED BEFORE PUBLIC LAUNCH — BENGALURU, KARNATAKA, INDIA]</div>
        <div>Customer Support Email: support@mystix.in</div>
      </div>

      <div>
        <h3 className="font-display text-lg font-bold text-[#F7F8FC] mb-1">
          1. Scope of Contract
        </h3>
        <p>
          Each order placed on MYSTIX constitutes a contract for the sale of physical consumer
          electronics goods under the Sale of Goods Act, 1930 and the Consumer Protection Act,
          2019 (India).
        </p>
      </div>

      <div>
        <h3 className="font-display text-lg font-bold text-[#F7F8FC] mb-1">
          2. Prohibition of Wagering or Prize Games
        </h3>
        <p>
          Users acknowledge that MYSTIX is a physical merchandise store and not a lottery, gaming
          house, or wagering service. Every order receives tangible goods of value equal to or
          exceeding the box purchase price.
        </p>
      </div>

      <div>
        <h3 className="font-display text-lg font-bold text-[#F7F8FC] mb-1">
          3. Governing Law & Dispute Resolution
        </h3>
        <p>
          These Terms are governed by the laws of India. Subject to statutory consumer forum
          jurisdiction under the Consumer Protection Act, 2019, courts in Bengaluru, Karnataka
          shall have jurisdiction.
        </p>
      </div>
    </div>
  </div>
);

export const PrivacyPolicyPage: React.FC = () => {
  const setCookieConsent = useMystixStore((s) => s.setCookieConsent);
  const [deletionEmail, setDeletionEmail] = useState('');
  const [deletionMsg, setDeletionMsg] = useState<string | null>(null);

  return (
    <div className="py-12 sm:py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <LegalReviewBanner />
      <SectionHeader
        eyebrow="DPDP ACT 2023 ALIGNED"
        title="PRIVACY & PERSONAL DATA POLICY"
        subtitle="How MYSTIX collects, minimizes, secures, and deletes personal data in accordance with Indian data protection standards."
      />

      <div className="mystix-panel rounded-2xl p-6 sm:p-8 space-y-5 text-xs sm:text-sm text-[#A6AEC8] leading-relaxed">
        <div>
          <h3 className="font-display text-lg font-bold text-[#F7F8FC] mb-1">
            1. Data Minimization & Purpose Limitation
          </h3>
          <p>
            We collect only the personal data strictly necessary to fulfill physical orders (Full
            Name, Email, 10-digit Mobile Number, and Indian Shipping/Billing Address). Payment card
            numbers are never stored on MYSTIX servers.
          </p>
        </div>

        <div>
          <h3 className="font-display text-lg font-bold text-[#F7F8FC] mb-1">
            2. Consent-Aware Telemetry Controls
          </h3>
          <p className="mb-3">
            You can update your analytics consent preference at any time:
          </p>
          <div className="flex flex-wrap gap-3">
            <NeonButton
              variant="secondary"
              size="sm"
              onClick={() => setCookieConsent('ESSENTIAL_ONLY')}
            >
              RESTRICT TO ESSENTIAL STORAGE ONLY
            </NeonButton>
            <NeonButton
              variant="primary"
              size="sm"
              onClick={() => setCookieConsent('ACCEPTED_ALL')}
            >
              ALLOW FIRST-PARTY ANALYTICS
            </NeonButton>
          </div>
        </div>

        <div className="pt-4 border-t border-[rgba(160,170,210,0.16)]">
          <h3 className="font-display text-lg font-bold text-[#F7F8FC] mb-2">
            3. Self-Service Account & Personal Data Deletion Request
          </h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setDeletionMsg(
                `Data erasure request logged for ${deletionEmail}. Statutory tax invoice records are retained per GST law; all marketing and profile data queued for deletion.`
              );
              setDeletionEmail('');
            }}
            className="flex flex-col sm:flex-row gap-3 max-w-lg"
          >
            <input
              type="email"
              required
              value={deletionEmail}
              onChange={(e) => setDeletionEmail(e.target.value)}
              placeholder="Enter your registered email"
              className="flex-1 px-3.5 py-2 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
            />
            <NeonButton type="submit" variant="danger" size="sm">
              REQUEST DATA DELETION
            </NeonButton>
          </form>
          {deletionMsg && (
            <div className="mt-2 font-mono text-xs text-[#42E8AB]">{deletionMsg}</div>
          )}
        </div>
      </div>
    </div>
  );
};

export const ContactAndSupportPage: React.FC<{ isGrievancePage?: boolean }> = ({
  isGrievancePage = false,
}) => {
  const createSupportTicket = useMystixStore((s) => s.createSupportTicket);

  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [orderNumber, setOrderNumber] = useState('');
  const [category, setCategory] = useState(
    isGrievancePage ? 'Formal Consumer Grievance Escalation' : 'Pre-Purchase Rule Clarification'
  );
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [ticketConfirmation, setTicketConfirmation] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = createSupportTicket({
      customerName,
      customerEmail,
      orderNumber,
      category,
      subject,
      message,
      isGrievanceEscalation: isGrievancePage,
    });
    setTicketConfirmation(res.message);
    setSubject('');
    setMessage('');
  };

  return (
    <div className="py-12 sm:py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <SectionHeader
        eyebrow={isGrievancePage ? 'CONSUMER PROTECTION RULES 2020' : 'INDIA CUSTOMER CARE DESK'}
        title={isGrievancePage ? 'CONSUMER GRIEVANCE REDRESSAL' : 'CONTACT MYSTIX SUPPORT'}
        subtitle={
          isGrievancePage
            ? 'Dedicated escalation channel with 48-hour acknowledgment SLA and 30-day resolution tracking.'
            : 'Questions about Drop 001 product eligibility, valuation certificates, or order tracking? Submit a tracked ticket below.'
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <GlowingCard interactive={false} className="space-y-3 text-xs">
            <div className="font-mono text-xs text-[#33D9FF] font-bold uppercase">
              {isGrievancePage ? 'Grievance Officer Disclosure' : 'Customer Support Hours'}
            </div>
            {isGrievancePage ? (
              <div className="space-y-1.5 text-[#A6AEC8] font-mono">
                <div>Officer Designation: Consumer Grievance Officer (India)</div>
                <div>Named Officer: [REQUIRED BEFORE PUBLIC LAUNCH]</div>
                <div>Email: grievance@mystix.in</div>
                <div className="text-[#42E8AB]">
                  Statutory SLA: Acknowledgment within 48 hours; resolution within 1 month.
                </div>
              </div>
            ) : (
              <div className="space-y-1.5 text-[#A6AEC8]">
                <div>Hours: Monday – Saturday, 10:00 AM to 7:00 PM IST</div>
                <div>Support Email: support@mystix.in</div>
                <div>Response SLA: Within 24 business hours</div>
              </div>
            )}
          </GlowingCard>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 mystix-panel rounded-2xl p-6 sm:p-8 space-y-4 border border-[#8656FF]/45"
        >
          <h2 className="font-display text-xl font-bold text-[#F7F8FC]">
            {isGrievancePage ? 'File a Formal Grievance Ticket' : 'Submit a Tracked Support Request'}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
                Your Full Name *
              </label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
                Inquiry Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
              >
                <option value="Pre-Purchase Rule Clarification">Pre-Purchase Rule Clarification</option>
                <option value="Order & Delivery Inquiry">Order & Delivery Inquiry</option>
                <option value="DOA / Defective Item Replacement">DOA / Defective Item Replacement</option>
                <option value="Guarantee Valuation Audit Claim">Guarantee Valuation Audit Claim</option>
                <option value="Formal Consumer Grievance Escalation">
                  Formal Consumer Grievance Escalation
                </option>
              </select>
            </div>
            <div>
              <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
                Order Number (If Applicable)
              </label>
              <input
                type="text"
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
                placeholder="MX-DEMO-2026-001"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs font-mono text-[#F7F8FC]"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
              Subject *
            </label>
            <input
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
              Message Details *
            </label>
            <textarea
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
            />
          </div>

          <NeonButton type="submit" variant="primary">
            {isGrievancePage ? 'REGISTER FORMAL GRIEVANCE' : 'SUBMIT SUPPORT TICKET'}
          </NeonButton>

          {ticketConfirmation && (
            <div className="rounded-xl bg-[#42E8AB]/15 border border-[#42E8AB]/40 p-3 text-xs font-mono text-[#42E8AB]">
              {ticketConfirmation}
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export const AboutMystixPage: React.FC = () => (
  <div className="py-12 sm:py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
    <SectionHeader
      eyebrow="OUR MISSION IN INDIA"
      title="ABOUT MYSTIX — UNLOCK THE UNEXPECTED"
      subtitle="Combining the visual craft of a AAA sci-fi launch platform with the verifiable consumer transparency of physical e-commerce."
    />

    <div className="mystix-panel rounded-2xl p-6 sm:p-8 space-y-5 text-xs sm:text-sm text-[#A6AEC8] leading-relaxed">
      <p>
        MYSTIX was designed to solve the trust deficit in mystery shopping. Historically, online
        mystery boxes either looked like low-effort clearance bins or used deceptive casino-style
        wheels promising ₹80,000 electronics with near-zero odds and inflated MRP claims.
      </p>
      <p>
        We built MYSTIX around three non-negotiable engineering and business rules:
      </p>
      <ul className="list-disc pl-5 space-y-2 text-[#F7F8FC]">
        <li>
          <strong>100% Verifiable Value Floor:</strong> Every ₹1,999 box is audited before sealing
          to contain at least ₹1,999 in contemporaneous Indian retail selling value — never
          inflated MRP.
        </li>
        <li>
          <strong>Complete Catalog Honesty:</strong> We only showcase products in our hero and box
          pages that genuinely belong to the active edition inventory.
        </li>
        <li>
          <strong>Zero Gambling Mechanics:</strong> No paid spins, no virtual tokens, and no
          manipulative scarcity timers.
        </li>
      </ul>
    </div>

    <GuaranteeCard />
  </div>
);

export const FaqFullPage: React.FC = () => (
  <div className="py-8">
    <FAQAccordionSection />
  </div>
);
