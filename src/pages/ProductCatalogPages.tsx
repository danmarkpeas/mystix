import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Search,
  Filter,
  ShieldCheck,
  CheckCircle2,
  Award,
  ZoomIn,
  ZoomOut,
  ExternalLink,
  AlertCircle,
  Layers,
  Eye,
  ArrowLeft,
} from 'lucide-react';
import { useMystixStore } from '../store/useMystixStore';
import { MystixProduct } from '../data/mystixCatalogData';
import { ProductHardwareVisual } from '../components/ProductHardwareVisual';
import {
  EmptyState,
  GlowingCard,
  NeonButton,
  SectionHeader,
} from '../components/ui/MystixPrimitives';

export const ProductCatalogPage: React.FC = () => {
  const products = useMystixStore((s) => s.products);
  const setSelectedProductModal = useMystixStore((s) => s.setSelectedProductModal);

  const [rawQuery, setRawQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [selectedCondition, setSelectedCondition] = useState<string>('All');
  const [selectedInclusion, setSelectedInclusion] = useState<string>('All');

  // Debounce search input (220ms)
  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedQuery(rawQuery.trim().toLowerCase());
    }, 220);
    return () => clearTimeout(t);
  }, [rawQuery]);

  const categories = [
    'All',
    'Gaming',
    'Smartwatches',
    'Audio',
    'Accessories',
    'Other Electronics',
    'Smartphones',
  ];

  const brands = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.brand)));
    return ['All', ...unique];
  }, [products]);

  const suggestions = useMemo(() => {
    if (!rawQuery.trim()) return [];
    const q = rawQuery.trim().toLowerCase();
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
      .slice(0, 5);
  }, [rawQuery, products]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchQuery =
        !debouncedQuery ||
        p.name.toLowerCase().includes(debouncedQuery) ||
        p.brand.toLowerCase().includes(debouncedQuery) ||
        p.category.toLowerCase().includes(debouncedQuery) ||
        p.sku.toLowerCase().includes(debouncedQuery);

      const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matchBrand = selectedBrand === 'All' || p.brand === selectedBrand;
      const matchCond = selectedCondition === 'All' || p.condition === selectedCondition;
      const matchInc =
        selectedInclusion === 'All' ||
        (selectedInclusion === 'DROP_001_ELIGIBLE' &&
          p.inclusionStatus === 'INCLUDED_CORE') ||
        (selectedInclusion === 'FUTURE_ROADMAP' &&
          p.inclusionStatus === 'FUTURE_COLLECTION_ONLY');

      return matchQuery && matchCat && matchBrand && matchCond && matchInc;
    });
  }, [
    products,
    debouncedQuery,
    selectedCategory,
    selectedBrand,
    selectedCondition,
    selectedInclusion,
  ]);

  return (
    <div className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      {/* Demo Environment Transparency Banner */}
      <div className="rounded-xl bg-[#8656FF]/15 border border-[#8656FF]/45 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#F7F8FC]">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-[#33D9FF] shrink-0" />
          <span>
            <strong>DEVELOPMENT DEMO CATALOG:</strong> Sample SKU records with verified-style
            reference prices and inventory for demonstration.
          </span>
        </div>
        <Link to="/guarantee" className="text-[#33D9FF] underline">
          How Valuation Audit Works →
        </Link>
      </div>

      <SectionHeader
        eyebrow="TRANSPARENT HARDWARE REGISTRY"
        title="PRODUCT CATALOG & VALUATION INDEX"
        subtitle="Inspect every hardware item eligible in Drop 001 alongside its contemporaneous verified retail selling price, condition, BIS compliance, and warranty."
      />

      {/* Search & Filter Control Panel */}
      <div className="mystix-panel rounded-2xl p-5 space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Debounced Search with Autosuggestions */}
          <div className="lg:col-span-5 relative">
            <label
              htmlFor="catalog-search-input"
              className="block font-mono text-[10px] uppercase tracking-wider text-[#A6AEC8] mb-1"
            >
              Search by Product Name, Category, Brand or SKU
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-[#33D9FF] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="catalog-search-input"
                type="text"
                value={rawQuery}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 180)}
                onChange={(e) => setRawQuery(e.target.value)}
                placeholder="Search e.g. Controller, AMOLED, ANC, 65W..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC] focus:outline-none focus:border-[#33D9FF]"
              />
            </div>

            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-1 z-30 rounded-xl bg-[#111525] border border-[#33D9FF]/50 shadow-2xl overflow-hidden">
                {suggestions.map((sug) => (
                  <button
                    key={sug.id}
                    type="button"
                    onMouseDown={() => {
                      setRawQuery(sug.name);
                      setShowSuggestions(false);
                    }}
                    className="w-full px-4 py-2.5 text-left text-xs hover:bg-[#171B2C] flex items-center justify-between gap-2 border-b border-[rgba(160,170,210,0.1)] last:border-none"
                  >
                    <span className="text-[#F7F8FC] font-medium truncate">{sug.name}</span>
                    <span className="font-mono text-[10px] text-[#42E8AB] shrink-0">
                      ₹{sug.referenceSellingPriceInr}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Filter Dropdowns */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-[#A6AEC8] mb-1">
                Brand
              </label>
              <select
                aria-label="Filter by Brand"
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC] focus:outline-none focus:border-[#33D9FF]"
              >
                {brands.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-[#A6AEC8] mb-1">
                Condition
              </label>
              <select
                aria-label="Filter by Condition"
                value={selectedCondition}
                onChange={(e) => setSelectedCondition(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC] focus:outline-none focus:border-[#33D9FF]"
              >
                <option value="All">All Conditions</option>
                <option value="NEW_SEALED">NEW_SEALED (Factory Sealed)</option>
                <option value="OPEN_BOX_VERIFIED">OPEN_BOX_VERIFIED</option>
                <option value="CERTIFIED_REFURBISHED">CERTIFIED_REFURBISHED</option>
              </select>
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-[#A6AEC8] mb-1">
                Drop 001 Inclusion
              </label>
              <select
                aria-label="Filter by Inclusion Status"
                value={selectedInclusion}
                onChange={(e) => setSelectedInclusion(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC] focus:outline-none focus:border-[#33D9FF]"
              >
                <option value="All">All Catalog Records</option>
                <option value="DROP_001_ELIGIBLE">Eligible in Drop 001 Only</option>
                <option value="FUTURE_ROADMAP">Future Collection Roadmap Only</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[rgba(160,170,210,0.12)]">
          <span className="font-mono text-[11px] text-[#A6AEC8] inline-flex items-center gap-1 mr-1">
            <Filter className="w-3.5 h-3.5 text-[#33D9FF]" /> Category:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-lg font-mono text-xs transition-all ${
                selectedCategory === cat
                  ? 'bg-[#8656FF] text-white shadow-neon-violet'
                  : 'bg-[#080A12] text-[#A6AEC8] border border-[rgba(160,170,210,0.18)] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <EmptyState
          title="No Matching Products Found"
          description="Try clearing your search query or switching category filters."
          actionLabel="RESET FILTERS"
          actionTo="/products"
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product: MystixProduct) => {
            const isFuture = product.inclusionStatus === 'FUTURE_COLLECTION_ONLY';
            return (
              <GlowingCard
                key={product.id}
                accent={isFuture ? 'pink' : 'violet'}
                className="flex flex-col justify-between h-full"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`px-2.5 py-0.5 rounded font-mono text-[10px] font-semibold ${
                        isFuture
                          ? 'bg-[#FF4DD8]/15 text-[#FF4DD8] border border-[#FF4DD8]/40'
                          : 'bg-[#42E8AB]/15 text-[#42E8AB] border border-[#42E8AB]/40'
                      }`}
                    >
                      {isFuture ? 'FUTURE TIER (NOT IN DROP 001)' : 'ELIGIBLE IN DROP 001'}
                    </span>
                    <span className="font-mono text-[10px] text-[#A6AEC8]">
                      SKU: {product.sku}
                    </span>
                  </div>

                  <Link
                    to={`/products/${product.slug}`}
                    className="block h-44 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.16)] p-4 mb-4 flex items-center justify-center hover:border-[#33D9FF] transition-colors"
                  >
                    <ProductHardwareVisual
                      type={product.svgIllustrationType}
                      accentColor={isFuture ? '#FF4DD8' : '#8656FF'}
                    />
                  </Link>

                  <div className="font-mono text-[11px] text-[#33D9FF]">
                    {product.brand} • {product.category}
                  </div>
                  <Link to={`/products/${product.slug}`}>
                    <h2 className="font-display text-lg font-bold text-[#F7F8FC] hover:text-[#33D9FF] transition-colors mt-0.5 mb-2">
                      {product.name}
                    </h2>
                  </Link>
                  <p className="text-xs text-[#A6AEC8] leading-relaxed mb-4">
                    {product.shortDescription}
                  </p>
                </div>

                <div className="pt-4 border-t border-[rgba(160,170,210,0.14)] space-y-3">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <div className="font-mono text-[10px] text-[#A6AEC8] uppercase">
                        Verified Selling Value
                      </div>
                      <div className="font-display text-xl font-bold text-[#42E8AB]">
                        ₹{product.referenceSellingPriceInr.toLocaleString('en-IN')}
                      </div>
                    </div>
                    <div className="text-right font-mono text-[11px] text-[#A6AEC8]">
                      <div>{product.condition}</div>
                      <div>Stock: {product.stockOnHand} units</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProductModal(product)}
                      className="py-2 px-3 rounded-lg bg-[#111525] border border-[rgba(160,170,210,0.22)] font-mono text-xs text-[#F7F8FC] hover:border-[#33D9FF] inline-flex items-center justify-center gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#33D9FF]" />
                      <span>QUICK MODAL</span>
                    </button>
                    <Link
                      to={`/products/${product.slug}`}
                      className="py-2 px-3 rounded-lg bg-[#8656FF] text-white font-mono text-xs font-semibold text-center hover:brightness-110"
                    >
                      FULL DETAILS →
                    </Link>
                  </div>
                </div>
              </GlowingCard>
            );
          })}
        </div>
      )}
    </div>
  );
};

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const products = useMystixStore((s) => s.products);
  const [zoomed, setZoomed] = useState(false);

  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return (
      <div className="py-16 max-w-4xl mx-auto px-4">
        <EmptyState
          title="Product SKU Not Found"
          description="The requested product slug does not exist in the MYSTIX catalog."
          actionLabel="BACK TO PRODUCT CATALOG"
          actionTo="/products"
        />
      </div>
    );
  }

  const isFuture = product.inclusionStatus === 'FUTURE_COLLECTION_ONLY';
  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.inclusionStatus === 'INCLUDED_CORE')
    .slice(0, 3);

  return (
    <div className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Breadcrumb */}
      <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#A6AEC8]">
        <div className="flex items-center gap-2">
          <Link to="/" className="hover:text-white">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-white">Products</Link>
          <span>/</span>
          <span className="text-[#33D9FF] truncate">{product.name}</span>
        </div>
        <Link
          to="/products"
          className="inline-flex items-center gap-1 text-[#33D9FF] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Catalog</span>
        </Link>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Interactive Hardware Gallery & Zoom */}
        <div className="lg:col-span-5 mystix-panel rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-[#A6AEC8]">SKU: {product.sku}</span>
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#111525] border border-[rgba(160,170,210,0.2)] font-mono text-xs text-[#33D9FF]"
            >
              {zoomed ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
              <span>{zoomed ? 'RESET ZOOM' : 'INSPECT 2X'}</span>
            </button>
          </div>

          <div
            onClick={() => setZoomed((z) => !z)}
            className="h-72 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.16)] p-6 flex items-center justify-center overflow-hidden cursor-zoom-in"
          >
            <div
              className={`w-full h-full transition-transform duration-300 ${
                zoomed ? 'scale-125' : 'scale-100'
              }`}
            >
              <ProductHardwareVisual
                type={product.svgIllustrationType}
                accentColor={isFuture ? '#FF4DD8' : '#8656FF'}
              />
            </div>
          </div>

          <div className="rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.14)] p-3.5 text-xs text-[#A6AEC8] space-y-1">
            <div className="font-mono text-[10px] text-[#33D9FF] uppercase">
              Authenticity & Regulatory Verification
            </div>
            <div>{product.authenticityNotes}</div>
            <div className="font-mono text-[11px] text-[#42E8AB] pt-1">
              {product.bisRegistrationInfo}
            </div>
          </div>
        </div>

        {/* Right: Specifications, Valuation Evidence, Warranty & Inclusion Rules */}
        <div className="lg:col-span-7 mystix-panel rounded-2xl p-6 sm:p-8 space-y-6">
          <div>
            <span
              className={`inline-block px-3 py-1 rounded-full font-mono text-[10px] font-semibold uppercase tracking-wider mb-2 ${
                isFuture
                  ? 'bg-[#FF4DD8]/15 text-[#FF4DD8] border border-[#FF4DD8]/40'
                  : 'bg-[#42E8AB]/15 text-[#42E8AB] border border-[#42E8AB]/40'
              }`}
            >
              {isFuture
                ? 'FUTURE COLLECTION ROADMAP — NOT IN DROP 001'
                : 'ELIGIBLE IN DROP 001 TECH MYSTERY BOX'}
            </span>
            <div className="font-mono text-xs text-[#33D9FF]">
              {product.brand} • Model {product.model} ({product.variant})
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#F7F8FC] mt-1">
              {product.name}
            </h1>
            <p className="text-sm text-[#A6AEC8] mt-2 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Valuation Audit Card */}
          <div className="rounded-xl bg-[#080A12] border border-[#42E8AB]/35 p-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <div className="font-mono text-[10px] text-[#A6AEC8] uppercase">
                Verified Retail Reference
              </div>
              <div className="font-display text-2xl font-bold text-[#42E8AB]">
                ₹{product.referenceSellingPriceInr.toLocaleString('en-IN')}
              </div>
              <div className="font-mono text-[10px] text-[#A6AEC8]">
                Includes GST • Excludes MRP
              </div>
            </div>
            <div>
              <div className="font-mono text-[10px] text-[#A6AEC8] uppercase">
                Condition & Stock
              </div>
              <div className="font-mono text-sm font-bold text-[#F7F8FC] mt-1">
                {product.condition}
              </div>
              <div className="font-mono text-xs text-[#33D9FF]">
                {product.stockOnHand} Units in Demo Warehouse
              </div>
            </div>
            <div>
              <div className="font-mono text-[10px] text-[#A6AEC8] uppercase">
                Manufacturer Warranty
              </div>
              <div className="font-mono text-sm font-bold text-[#F7F8FC] mt-1">
                {product.warrantyDurationMonths} Months
              </div>
              <div className="font-mono text-[10px] text-[#A6AEC8]">
                {product.warrantySummary}
              </div>
            </div>
          </div>

          {/* Allocation & Inclusion Policy */}
          <div className="rounded-xl bg-[#111525] border border-[#8656FF]/40 p-4 space-y-1.5">
            <div className="flex items-center gap-2 font-mono text-xs text-[#33D9FF] font-semibold">
              <Layers className="w-4 h-4" />
              <span>{product.allocationTierLabel}</span>
            </div>
            <p className="text-xs text-[#A6AEC8] leading-relaxed">
              {product.allocationNotes}
            </p>
          </div>

          {/* Specification Table */}
          <div>
            <h2 className="font-display text-base font-bold text-[#F7F8FC] mb-3 uppercase tracking-wider">
              Technical Specifications
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {product.specifications.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-lg bg-[#080A12] border border-[rgba(160,170,210,0.14)] px-3.5 py-2.5 flex items-center justify-between text-xs"
                >
                  <span className="text-[#A6AEC8]">{spec.label}</span>
                  <span className="font-mono text-[#F7F8FC] font-semibold text-right">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Valuation Evidence Record */}
          {product.valuationEvidences.length > 0 && (
            <div className="rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.16)] p-4 space-y-2 text-xs">
              <div className="font-mono text-xs text-[#42E8AB] font-semibold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                <span>Contemporaneous Valuation Evidence Snapshot</span>
              </div>
              {product.valuationEvidences.map((ev) => (
                <div key={ev.id} className="text-[#A6AEC8] space-y-1 font-mono text-[11px]">
                  <div>Source: {ev.retailerName}</div>
                  <div>Observed Selling Price: ₹{ev.observedSellingPriceInr} (GST Included)</div>
                  <div>Notes: {ev.promotionExcludedNotes}</div>
                  <div className="text-[10px] text-[#33D9FF]">Hash: {ev.evidenceSnapshotHash}</div>
                </div>
              ))}
            </div>
          )}

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link to="/boxes/tech-mystery-box">
              <NeonButton variant="primary">
                EXPLORE THE TECH MYSTERY BOX (₹1,999)
              </NeonButton>
            </Link>
            <Link to="/guarantee">
              <NeonButton variant="secondary">
                READ VALUATION METHODOLOGY
              </NeonButton>
            </Link>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="pt-8 border-t border-[rgba(160,170,210,0.14)]">
        <h2 className="font-display text-xl font-bold text-[#F7F8FC] mb-6">
          Other Eligible Hardware in Drop 001
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {relatedProducts.map((rel) => (
            <GlowingCard key={rel.id} className="p-4 flex items-center gap-4">
              <div className="w-20 h-16 rounded-lg bg-[#080A12] p-2 shrink-0">
                <ProductHardwareVisual type={rel.svgIllustrationType} compact />
              </div>
              <div className="min-w-0 flex-1">
                <Link
                  to={`/products/${rel.slug}`}
                  className="font-display text-sm font-bold text-[#F7F8FC] hover:text-[#33D9FF] block truncate"
                >
                  {rel.name}
                </Link>
                <div className="font-mono text-xs text-[#42E8AB] mt-0.5">
                  Verified Ref: ₹{rel.referenceSellingPriceInr}
                </div>
              </div>
            </GlowingCard>
          ))}
        </div>
      </div>
    </div>
  );
};
