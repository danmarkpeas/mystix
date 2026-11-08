import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  CheckCircle2,
  Truck,
  Award,
  Sparkles,
  Play,
  Plus,
  Minus,
  ShoppingBag,
  Lock,
  Layers,
  RefreshCcw,
  FileText,
  MapPin,
  Eye,
} from 'lucide-react';
import { useMystixStore } from '../store/useMystixStore';
import { checkPinCodeServiceability, PinCodeServiceability } from '../server/adapters';
import { ProductHardwareVisual } from '../components/ProductHardwareVisual';
import { MysticChest3D } from '../components/chest/MysticChest3D';
import {
  GlowingCard,
  GuaranteeCard,
  NeonButton,
  SectionHeader,
  StockIndicator,
} from '../components/ui/MystixPrimitives';
import { FAQAccordionSection } from '../components/sections/MystixCoreSections';

export const BoxesDirectoryPage: React.FC = () => {
  const edition = useMystixStore((s) => s.edition);

  return (
    <div className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <SectionHeader
        eyebrow="MYSTIX PHYSICAL EDITIONS"
        title="MYSTERY BOX COLLECTIONS"
        subtitle="Every MYSTIX edition is a physical hardware bundle with a documented product catalog and a server-verified minimum retail selling value guarantee."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 mystix-panel rounded-2xl p-6 sm:p-8 border border-[#8656FF]/50 shadow-neon-violet flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full bg-[#8656FF]/20 border border-[#8656FF]/50 text-[#33D9FF] font-mono text-xs font-semibold">
                {edition.code} • ACTIVE FLAGSHIP EDITION
              </span>
              <span className="font-mono text-xs text-[#42E8AB]">
                {edition.availableUnits} / {edition.totalCapacity} Units Remaining
              </span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F7F8FC]">
              {edition.name}
            </h2>
            <p className="text-sm text-[#A6AEC8] leading-relaxed">
              {edition.allocationMethodology}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.16)] p-3">
                <div className="font-mono text-[10px] text-[#A6AEC8]">BOX PRICE</div>
                <div className="font-display text-xl font-bold text-[#33D9FF]">
                  ₹{edition.priceInr.toLocaleString('en-IN')}
                </div>
              </div>
              <div className="rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.16)] p-3">
                <div className="font-mono text-[10px] text-[#A6AEC8]">GUARANTEED VALUE</div>
                <div className="font-display text-xl font-bold text-[#42E8AB]">
                  &gt;= ₹{edition.guaranteedMinValueInr.toLocaleString('en-IN')}
                </div>
              </div>
              <div className="rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.16)] p-3 col-span-2 sm:col-span-1">
                <div className="font-mono text-[10px] text-[#A6AEC8]">COLLECTOR SERIES</div>
                <div className="font-display text-xl font-bold text-[#F7F8FC]">
                  #001 – #500
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[rgba(160,170,210,0.16)] flex flex-wrap items-center justify-between gap-3">
            <Link to="/boxes/tech-mystery-box">
              <NeonButton variant="primary">OPEN INTERACTIVE BOX PAGE →</NeonButton>
            </Link>
            <Link to="/guarantee" className="font-mono text-xs text-[#33D9FF] hover:underline">
              READ VALUATION METHODOLOGY
            </Link>
          </div>
        </div>

        <div className="lg:col-span-4 mystix-panel rounded-2xl p-6 border border-[rgba(160,170,210,0.18)] flex flex-col justify-between">
          <div className="space-y-3">
            <span className="px-2.5 py-0.5 rounded bg-[#FF4DD8]/15 border border-[#FF4DD8]/40 text-[#FF4DD8] font-mono text-[10px] uppercase">
              FUTURE ROADMAP • NOT PURCHASABLE
            </span>
            <h3 className="font-display text-xl font-bold text-[#F7F8FC]">
              DROP 002 — PRO CREATOR & CONSOLE TIER
            </h3>
            <p className="text-xs text-[#A6AEC8] leading-relaxed">
              Planned future collector edition for high-ticket hardware. Kept strictly separate
              from Drop 001 so customers never face misleading prize expectations on our ₹1,999
              Tech Mystery Box.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[rgba(160,170,210,0.14)] text-xs font-mono text-[#A6AEC8]">
            Status: Specification & Legal Review Phase
          </div>
        </div>
      </div>
    </div>
  );
};

export const InteractiveBoxDetailsPage: React.FC = () => {
  const navigate = useNavigate();
  const edition = useMystixStore((s) => s.edition);
  const products = useMystixStore((s) => s.products);
  const packedBoxes = useMystixStore((s) => s.packedBoxes);
  const addToCart = useMystixStore((s) => s.addToCart);
  const updateCartQuantity = useMystixStore((s) => s.updateCartQuantity);
  const setUnboxingPreviewOpen = useMystixStore((s) => s.setUnboxingPreviewOpen);
  const setSelectedProductModal = useMystixStore((s) => s.setSelectedProductModal);

  const [selectedQty, setSelectedQty] = useState(1);
  const [pinInput, setPinInput] = useState('560038');
  const [pinResult, setPinResult] = useState<PinCodeServiceability | null>(() =>
    checkPinCodeServiceability('560038')
  );
  const [chestLidPreview, setChestLidPreview] = useState(false);
  const [actionToast, setActionToast] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const eligibleProducts = products.filter((p) => p.inclusionStatus === 'INCLUDED_CORE');
  const displayedProducts =
    selectedCategory === 'ALL'
      ? eligibleProducts
      : eligibleProducts.filter((p) => p.category.toLowerCase() === selectedCategory.toLowerCase());

  const handleCheckPin = (e: React.FormEvent) => {
    e.preventDefault();
    setPinResult(checkPinCodeServiceability(pinInput));
  };

  const handleAddToCart = () => {
    updateCartQuantity(selectedQty);
    const res = addToCart(0);
    setActionToast(res.message);
  };

  return (
    <div className="pb-24">
      {/* Breadcrumb Bar */}
      <div className="bg-[#0B0E1A] border-b border-[rgba(160,170,210,0.12)] py-3 px-4 sm:px-6 lg:px-8 text-xs font-mono text-[#A6AEC8]">
        <div className="max-w-7xl mx-auto flex items-center gap-2">
          <Link to="/" className="hover:text-white">Home</Link>
          <span>/</span>
          <Link to="/boxes" className="hover:text-white">Mystery Boxes</Link>
          <span>/</span>
          <span className="text-[#33D9FF]">{edition.name}</span>
        </div>
      </div>

      {/* Top Split Layout: Left Interactive Chest Visualization | Right Purchase Information Panel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT COLUMN: Interactive 3D <MysticChest3D /> Visualization & Category Orbit */}
          <div className="lg:col-span-6 space-y-5 lg:sticky lg:top-24">
            <div className="mystix-panel rounded-2xl p-5 sm:p-6 border border-[#D58B50]/50 relative overflow-hidden bg-[#080A12] shadow-neon-violet">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="px-2.5 py-1 rounded-full bg-[#171628] border border-[#D58B50]/60 font-mono text-[10px] text-[#F5B96D] uppercase tracking-widest">
                  INTERACTIVE 3D ASSET • &lt;MysticChest3D /&gt;
                </span>
                <button
                  type="button"
                  onClick={() => setChestLidPreview((p) => !p)}
                  className="px-3 py-1 rounded-lg bg-[#171628] border border-[#13CFFF]/50 font-mono text-[11px] text-[#13CFFF] hover:bg-[#13CFFF]/15 transition-colors"
                >
                  {chestLidPreview ? 'CLOSE 3D CHEST' : 'OPEN 3D CHEST (4.0s)'}
                </button>
              </div>

              {/* Real-Time 3D <MysticChest3D /> Component */}
              <MysticChest3D
                autoRotate
                floating
                glowIntensity={1.05}
                particleIntensity={1.0}
                interactive
                isOpen={chestLidPreview}
                showGroundHalo
                showControls
              />

              {/* Action Bar Below Chest */}
              <div className="pt-4 mt-2 border-t border-[#D58B50]/25 flex flex-wrap items-center justify-between gap-3">
                <NeonButton
                  variant="cyan"
                  size="sm"
                  onClick={() => setUnboxingPreviewOpen(true)}
                  icon={<Play className="w-3.5 h-3.5 fill-current" />}
                >
                  PREVIEW THE UNBOXING
                </NeonButton>
                <span className="font-mono text-[10px] text-[#A6AEC8]">
                  Visual preview only • Contents vary by published assortment
                </span>
              </div>
            </div>

            {/* Eligible Hardware Thumbnail Strip */}
            <div className="mystix-panel rounded-2xl p-4">
              <div className="text-xs font-mono uppercase tracking-wider text-[#A6AEC8] mb-3">
                Eligible Hardware Pool in Drop 001 (Click to Inspect Specs & Valuation):
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {eligibleProducts.slice(0, 6).map((prod) => (
                  <button
                    key={prod.id}
                    type="button"
                    onClick={() => setSelectedProductModal(prod)}
                    className="rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.18)] hover:border-[#33D9FF] p-2 text-center transition-all group"
                  >
                    <div className="h-12 w-full">
                      <ProductHardwareVisual type={prod.svgIllustrationType} compact />
                    </div>
                    <div className="font-mono text-[9px] text-[#42E8AB] mt-1 font-bold">
                      ₹{prod.referenceSellingPriceInr}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Purchase Information Panel */}
          <div className="lg:col-span-6 space-y-6">
            <div className="mystix-panel rounded-2xl p-6 sm:p-8 border border-[rgba(160,170,210,0.2)] space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded bg-[#42E8AB]/15 border border-[#42E8AB]/40 text-[#42E8AB] font-mono text-[10px] font-semibold">
                    100% NEW_SEALED HARDWARE
                  </span>
                  <span className="px-2.5 py-0.5 rounded bg-[#8656FF]/20 border border-[#8656FF]/40 text-[#33D9FF] font-mono text-[10px]">
                    DROP 001 • FIRST 500 EDITION
                  </span>
                </div>

                <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#F7F8FC]">
                  {edition.name}
                </h1>
                <p className="text-xs sm:text-sm text-[#A6AEC8] mt-1.5">
                  {edition.tagline} — Pre-audited 2-item consumer electronics mystery bundle.
                </p>
              </div>

              {/* Price & Guarantee Callout */}
              <div className="rounded-xl bg-[#080A12] border border-[#8656FF]/40 p-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#A6AEC8]">
                    Selling Price (Incl. 18% GST)
                  </div>
                  <div className="font-display text-3xl font-extrabold text-[#33D9FF]">
                    ₹{edition.priceInr.toLocaleString('en-IN')}
                    <span className="text-xs font-mono font-normal text-[#A6AEC8] ml-2">
                      + ₹{edition.standardShippingInr} Shipping
                    </span>
                  </div>
                </div>
                <div className="text-left sm:text-right">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#42E8AB]">
                    Verified Merchandise Floor
                  </div>
                  <div className="font-display text-lg font-bold text-[#42E8AB] flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4" />
                    <span>At Least ₹{edition.guaranteedMinValueInr.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              {/* Real Database Stock Indicator */}
              <StockIndicator />

              {/* PIN Code Serviceability & Delivery Estimate */}
              <div className="rounded-xl bg-[#111525] border border-[rgba(160,170,210,0.18)] p-4 space-y-3">
                <form onSubmit={handleCheckPin} className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#33D9FF] shrink-0" />
                  <input
                    type="text"
                    maxLength={6}
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    placeholder="Enter 6-digit India PIN code"
                    aria-label="Enter 6-digit India PIN code"
                    className="flex-1 px-3 py-1.5 rounded-lg bg-[#080A12] border border-[rgba(160,170,210,0.2)] text-xs font-mono text-[#F7F8FC] focus:outline-none focus:border-[#33D9FF]"
                  />
                  <NeonButton type="submit" variant="secondary" size="sm">
                    CHECK PIN
                  </NeonButton>
                </form>
                {pinResult && (
                  <div className="text-xs font-mono">
                    {pinResult.serviceable ? (
                      <span className="text-[#42E8AB]">
                        ✓ Serviceable to {pinResult.city}, {pinResult.state} ({pinResult.zone}) • Est.{' '}
                        {pinResult.estimatedDaysMin}–{pinResult.estimatedDaysMax} business days after dispatch • Shipping ₹{pinResult.shippingFeeInr}
                      </span>
                    ) : (
                      <span className="text-[#FF4DD8]">
                        ✗ Please enter a valid 6-digit serviceable Indian PIN code.
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Quantity Selector & Primary CTAs */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#A6AEC8] uppercase">
                    Select Quantity (Max {edition.maxPerOrder} per order):
                  </span>
                  <div className="inline-flex items-center gap-3 bg-[#080A12] border border-[rgba(160,170,210,0.22)] rounded-xl p-1">
                    <button
                      type="button"
                      onClick={() => setSelectedQty(Math.max(1, selectedQty - 1))}
                      aria-label="Decrease box quantity"
                      className="p-2 rounded-lg hover:bg-[#171B2C] text-[#F7F8FC]"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 font-mono text-sm font-bold text-[#33D9FF]">
                      {selectedQty}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedQty(Math.min(edition.maxPerOrder, selectedQty + 1))
                      }
                      aria-label="Increase box quantity"
                      className="p-2 rounded-lg hover:bg-[#171B2C] text-[#F7F8FC]"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <NeonButton
                    variant="primary"
                    size="lg"
                    onClick={handleAddToCart}
                    icon={<ShoppingBag className="w-4 h-4" />}
                    className="w-full"
                  >
                    ADD TO CART (₹{(edition.priceInr * selectedQty).toLocaleString('en-IN')})
                  </NeonButton>

                  <NeonButton
                    variant="secondary"
                    size="lg"
                    onClick={() => {
                      updateCartQuantity(selectedQty);
                      navigate('/checkout');
                    }}
                    icon={<Lock className="w-4 h-4 text-[#33D9FF]" />}
                    className="w-full"
                  >
                    TEST CHECKOUT / WAITLIST
                  </NeonButton>
                </div>

                {actionToast && (
                  <div className="rounded-lg bg-[#42E8AB]/15 border border-[#42E8AB]/40 px-3 py-2 text-xs font-mono text-[#42E8AB]">
                    {actionToast}
                  </div>
                )}

                <div className="rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.16)] p-3 text-[11px] text-[#A6AEC8] font-mono">
                  <strong className="text-[#33D9FF]">Activation Status:</strong> Real-money payment
                  capture is disabled until final legal & processor sign-off. You can test the
                  complete non-monetary checkout flow or join the Drop 001 launch waitlist.
                </div>
              </div>

              {/* Key Pre-Purchase Disclosures */}
              <div className="pt-4 border-t border-[rgba(160,170,210,0.16)] grid grid-cols-2 gap-3 text-xs">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#42E8AB] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#F7F8FC]">Condition: NEW_SEALED</div>
                    <div className="text-[#A6AEC8]">Factory-sealed units with 12-month warranty</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <RefreshCcw className="w-4 h-4 text-[#33D9FF] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#F7F8FC]">7-Day DOA & Shortfall Guard</div>
                    <div className="text-[#A6AEC8]">Free replacement/refund for defects or shortfall</div>
                  </div>
                </div>
              </div>

              {/* Secondary Links */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs font-mono text-[#33D9FF]">
                <a href="#what-could-be-inside" className="hover:underline">WHAT COULD BE INSIDE? ↓</a>
                <a href="#box-8-sections" className="hover:underline">SPECIFICATION DISCLOSURES ↓</a>
                <Link to="/how-it-works" className="hover:underline">HOW IT WORKS</Link>
                <Link to="/rules" className="hover:underline">READ FULL RULES</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROMINENT GUARANTEE SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <GuaranteeCard />
      </section>

      {/* WHAT COULD BE INSIDE? SECTION */}
      <section
        id="what-could-be-inside"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 space-y-10"
      >
        <SectionHeader
          eyebrow="DROP 001 ELIGIBLE HARDWARE COLLECTION"
          title="WHAT COULD BE INSIDE?"
          subtitle="Every ₹1,999 Tech Mystery Box contains 2 authentic, factory-sealed electronics drawn exclusively from our verified Drop 001 pool below. Explore the categories and inspect verified reference values."
        />

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {[
            { id: 'ALL', label: 'ALL PRODUCTS' },
            { id: 'Gaming', label: 'GAMING' },
            { id: 'Audio', label: 'AUDIO & HI-RES' },
            { id: 'Smartwatches', label: 'SMARTWATCHES' },
            { id: 'Accessories', label: 'POWER & ACCESSORIES' },
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all duration-200 ${
                selectedCategory.toLowerCase() === cat.id.toLowerCase()
                  ? 'bg-gradient-to-r from-[#8B2BFF] to-[#D946EF] text-white border border-[#E5A95E]/60 shadow-neon-violet'
                  : 'bg-[#111525]/80 text-[#C4B5E3] hover:text-white hover:bg-[#171B2C] border border-[rgba(160,170,210,0.14)]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedProducts.map((product) => (
            <GlowingCard
              key={product.id}
              className="flex flex-col justify-between h-full p-5 hover:border-[#00F0FF]/60 hover:shadow-neon-cyan transition-all group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2 py-0.5 rounded bg-[#42E8AB]/15 border border-[#42E8AB]/35 text-[#42E8AB] font-mono text-[10px] font-semibold">
                    {product.condition.replace(/_/g, ' ')}
                  </span>
                  <span className="font-mono text-[10px] text-[#A6AEC8]">{product.category}</span>
                </div>

                <div className="h-36 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.14)] p-3 mb-4 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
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
                <p className="text-xs text-[#A6AEC8] line-clamp-2 mb-4 leading-relaxed">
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
                    <Eye className="w-3.5 h-3.5 text-[#33D9FF]" />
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

        {/* Assortment Transparency Note */}
        <div className="rounded-xl bg-[#080A12] border border-[#D946EF]/25 p-4 text-center max-w-2xl mx-auto">
          <p className="font-mono text-xs text-[#A6AEC8]">
            <strong className="text-[#33D9FF]">Assortment Honesty Note:</strong> High-ticket hardware like smartphones and consoles are strictly reserved for future Drop 002 editions to ensure every ₹1,999 customer receives authentic, uncompromised hardware meeting our strict valuation floor.
          </p>
        </div>
      </section>

      {/* ALL 8 REQUIRED DETAILED TRANSPARENCY SECTIONS */}
      <section
        id="box-8-sections"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 space-y-10"
      >
        <SectionHeader
          eyebrow="COMPLETE PRE-PURCHASE DISCLOSURE"
          title="INSIDE THE TECH MYSTERY BOX (8-PART SPECIFICATION)"
          subtitle="Everything you need to know about product categories, valuation audits, allocation methodology, warranty coverage, and refund eligibility before ordering."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <GlowingCard>
            <div className="font-mono text-xs text-[#33D9FF] mb-1">SECTION 01 • OVERVIEW</div>
            <h3 className="font-display text-lg font-bold text-[#F7F8FC] mb-2">
              What Is the MYSTIX Tech Mystery Box?
            </h3>
            <p className="text-xs sm:text-sm text-[#A6AEC8] leading-relaxed">
              The MYSTIX Tech Mystery Box (Drop 001) is a physical consumer electronics bundle
              priced at ₹1,999 (inclusive of 18% GST, plus ₹99 shipping). Each box contains 2
              brand-new physical tech products (1 Primary Anchor Device + 1 Companion Accessory),
              a numbered Collector Card (#001–#500), and a printed Valuation Audit Certificate.
            </p>
          </GlowingCard>

          <GlowingCard>
            <div className="font-mono text-xs text-[#33D9FF] mb-1">
              SECTION 02 • INCLUDED PRODUCT CATEGORIES
            </div>
            <h3 className="font-display text-lg font-bold text-[#F7F8FC] mb-2">
              Eligible Hardware Categories in Drop 001
            </h3>
            <p className="text-xs sm:text-sm text-[#A6AEC8] leading-relaxed">
              Drop 001 includes Gaming Peripherals (Hall-Effect Wireless Controllers, 7.1 Studio
              Headsets), Smartwatches (1.43&quot; 60Hz AMOLED Wearables), Audio Gear (42dB Hybrid ANC
              Earbuds, 32-Bit Hi-Res USB-C DACs), and Power/Desktop Tech (65W GaN Power Banks,
              3-in-1 Magnetic Docks, 9-Key Hot-Swap Mechanical Macro Pads). Smartphones and consoles
              are explicitly excluded from Drop 001.
            </p>
          </GlowingCard>

          <GlowingCard>
            <div className="font-mono text-xs text-[#42E8AB] mb-1">
              SECTION 03 • PRODUCT VALUE GUARANTEE
            </div>
            <h3 className="font-display text-lg font-bold text-[#F7F8FC] mb-2">
              ₹1,999 In. At Least ₹1,999 in Verified Retail Value.
            </h3>
            <p className="text-xs sm:text-sm text-[#A6AEC8] leading-relaxed">
              Every packed box configuration is verified by our server-side fulfillment check so
              the sum of contemporaneous retail selling prices is at least ₹1,999 (Drop 001 sample
              configurations range from ₹2,198 to ₹2,848). We never use inflated package MRP to
              calculate customer value.
            </p>
          </GlowingCard>

          <GlowingCard>
            <div className="font-mono text-xs text-[#33D9FF] mb-1">
              SECTION 04 • HOW CONTENTS ARE SELECTED
            </div>
            <h3 className="font-display text-lg font-bold text-[#F7F8FC] mb-2">
              Pre-Audited Bundle Archetypes (Zero Gambling Mechanics)
            </h3>
            <p className="text-xs sm:text-sm text-[#A6AEC8] leading-relaxed">
              Boxes are pre-assembled in balanced hardware archetypes in our warehouse prior to
              order fulfillment. There are no paid prize wheels, no slot machines, no virtual
              stakes, and no dynamic odds based on customer identity. Randomized allocation remains
              disabled until independent legal review is completed.
            </p>
          </GlowingCard>

          <GlowingCard>
            <div className="font-mono text-xs text-[#33D9FF] mb-1">
              SECTION 05 • DELIVERY PROCESS
            </div>
            <h3 className="font-display text-lg font-bold text-[#F7F8FC] mb-2">
              Tracked Pan-India Dispatch & Collector Packaging
            </h3>
            <p className="text-xs sm:text-sm text-[#A6AEC8] leading-relaxed">
              Orders are packed in tamper-evident corrugated security cartons and dispatched within
              24–48 business hours via Delhivery or BlueDart. Standard pan-India shipping is ₹99,
              with OTP-verified doorstep delivery in 2–4 days (Metro) or 4–7 days (National).
            </p>
          </GlowingCard>

          <GlowingCard>
            <div className="font-mono text-xs text-[#33D9FF] mb-1">
              SECTION 06 • PRODUCT CONDITIONS & WARRANTIES
            </div>
            <h3 className="font-display text-lg font-bold text-[#F7F8FC] mb-2">
              100% Factory-Sealed New Units + 12-Month Warranty
            </h3>
            <p className="text-xs sm:text-sm text-[#A6AEC8] leading-relaxed">
              Every item in Drop 001 is brand-new, factory-sealed (`NEW_SEALED`), and backed by a
              12-month manufacturer warranty across India plus a GST tax invoice. No used or
              unverified grey-market goods are ever packed.
            </p>
          </GlowingCard>

          <GlowingCard className="md:col-span-2">
            <div className="font-mono text-xs text-[#FF4DD8] mb-1">
              SECTION 07 • RETURNS, REPLACEMENTS & REFUNDS
            </div>
            <h3 className="font-display text-lg font-bold text-[#F7F8FC] mb-2">
              Clear Consumer Protection for DOA, Transit Damage, or Valuation Shortfall
            </h3>
            <p className="text-xs sm:text-sm text-[#A6AEC8] leading-relaxed">
              Because mystery bundles are surprise assortments, subjective preference exchanges are
              not offered once unsealed. However, if any item arrives Dead-on-Arrival (DOA),
              damaged in transit, missing from the packing list, or if the combined verified
              contemporaneous retail value falls below ₹1,999, report within 7 days of delivery
              with your unboxing video/photo for a free reverse pickup and replacement or 100%
              refund.
            </p>
          </GlowingCard>
        </div>

        {/* Guarantee Summary Card */}
        <GuaranteeCard />
      </section>

      {/* SECTION 08: Frequently Asked Questions */}
      <FAQAccordionSection limit={10} />

      {/* Sticky Mobile Order CTA Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 lg:hidden bg-[#080A12]/95 backdrop-blur-xl border-t border-[#8656FF]/40 px-4 py-3 flex items-center justify-between gap-3">
        <div>
          <div className="font-display text-sm font-bold text-[#F7F8FC]">
            TECH MYSTERY BOX
          </div>
          <div className="font-mono text-xs text-[#42E8AB]">
            ₹1,999 • Value &gt;= ₹1,999
          </div>
        </div>
        <NeonButton variant="primary" size="sm" onClick={handleAddToCart}>
          ADD TO CART
        </NeonButton>
      </div>
    </div>
  );
};
