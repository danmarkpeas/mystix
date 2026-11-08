import React, { useState } from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  Package,
  Boxes,
  Truck,
  CheckCircle2,
  AlertTriangle,
  FileText,
  BarChart3,
  Mail,
  RotateCcw,
  Plus,
  Printer,
  Lock,
} from 'lucide-react';
import {
  useMystixStore,
  UserRole,
  OrderLifecycleStatus,
} from '../store/useMystixStore';
import { TRANSACTIONAL_EMAIL_TEMPLATES } from '../server/adapters';
import { PackingValidationResult } from '../server/validationSchemas';
import { GlowingCard, NeonButton } from '../components/ui/MystixPrimitives';

const STAFF_ROLES: UserRole[] = [
  'SUPERADMIN',
  'INVENTORY_MANAGER',
  'FULFILLMENT_STAFF',
  'CUSTOMER_SUPPORT',
  'MARKETING',
];

export const AdminDashboardPage: React.FC = () => {
  const currentUser = useMystixStore((s) => s.currentUser);
  const switchDemoRole = useMystixStore((s) => s.switchDemoRole);
  const edition = useMystixStore((s) => s.edition);
  const products = useMystixStore((s) => s.products);
  const packedBoxes = useMystixStore((s) => s.packedBoxes);
  const orders = useMystixStore((s) => s.orders);
  const reviews = useMystixStore((s) => s.reviews);
  const supportTickets = useMystixStore((s) => s.supportTickets);
  const waitlistEntries = useMystixStore((s) => s.waitlistEntries);
  const auditLogs = useMystixStore((s) => s.auditLogs);
  const analyticsEvents = useMystixStore((s) => s.analyticsEvents);
  const complianceChecklist = useMystixStore((s) => s.complianceChecklist);

  const toggleMonetaryCheckoutFlag = useMystixStore((s) => s.toggleMonetaryCheckoutFlag);
  const updateProductStock = useMystixStore((s) => s.updateProductStock);
  const addCatalogProduct = useMystixStore((s) => s.addCatalogProduct);
  const createPackedBoxConfiguration = useMystixStore((s) => s.createPackedBoxConfiguration);
  const updateOrderStatusAdmin = useMystixStore((s) => s.updateOrderStatusAdmin);
  const moderateReviewAdmin = useMystixStore((s) => s.moderateReviewAdmin);
  const updateSupportTicketAdmin = useMystixStore((s) => s.updateSupportTicketAdmin);
  const resetDemoDatabase = useMystixStore((s) => s.resetDemoDatabase);

  const [activeTab, setActiveTab] = useState<
    'fulfillment' | 'catalog' | 'orders' | 'moderation' | 'compliance' | 'analytics'
  >('fulfillment');

  // Packing Validator State
  const eligibleProducts = products.filter((p) => p.inclusionStatus === 'INCLUDED_CORE');
  const [boxCodeInput, setBoxCodeInput] = useState('MYSTIX-D001-0006');
  const [collectorNoInput, setCollectorNoInput] = useState(6);
  const [archetypeInput, setArchetypeInput] = useState('Custom Audited Tech Bundle');
  const [primaryProdId, setPrimaryProdId] = useState(eligibleProducts[0]?.id || '');
  const [companionProdId, setCompanionProdId] = useState(eligibleProducts[5]?.id || '');
  const [packingResult, setPackingResult] = useState<PackingValidationResult | null>(null);
  const [printingBoxCode, setPrintingBoxCode] = useState<string | null>(null);

  // New Product Form State
  const [newSku, setNewSku] = useState('MX-DEMO-ACC-009');
  const [newName, setNewName] = useState('PulseDrive NVMe Enclosure 10Gbps');
  const [newBrand, setNewBrand] = useState('VoltCore Energy (Demo Sample)');
  const [newCategory, setNewCategory] = useState<
    'Gaming' | 'Smartwatches' | 'Audio' | 'Accessories' | 'Other Electronics'
  >('Accessories');
  const [newPrice, setNewPrice] = useState(1199);
  const [newStock, setNewStock] = useState(80);
  const [flagMessage, setFlagMessage] = useState<string | null>(null);

  // Authorization Check
  if (!currentUser || currentUser.role === 'CUSTOMER') {
    return (
      <div className="py-16 max-w-xl mx-auto px-4">
        <div className="mystix-panel rounded-2xl p-8 border border-[#FF4DD8]/50 text-center space-y-5">
          <ShieldAlert className="w-12 h-12 text-[#FF4DD8] mx-auto" />
          <h1 className="font-display text-2xl font-bold text-[#F7F8FC]">
            Staff Authorization Required
          </h1>
          <p className="text-xs sm:text-sm text-[#A6AEC8] leading-relaxed">
            The `/admin` console is restricted to authorized staff roles (`SUPERADMIN`,
            `INVENTORY_MANAGER`, `FULFILLMENT_STAFF`, `CUSTOMER_SUPPORT`, `MARKETING`). You are
            currently signed in as `{currentUser?.role || 'GUEST'}`.
          </p>
          <div className="pt-2">
            <NeonButton
              variant="primary"
              onClick={() => switchDemoRole('SUPERADMIN')}
            >
              ELEVATE DEMO SESSION TO SUPERADMIN
            </NeonButton>
          </div>
        </div>
      </div>
    );
  }

  const grossSimulatedSales = orders.reduce((acc, o) => acc + o.totalPayableInr, 0);
  const deliveredCount = orders.filter((o) => o.status === 'DELIVERED').length;
  const pendingDispatchCount = orders.filter(
    (o) => o.status === 'PAYMENT_VERIFIED' || o.status === 'PROCESSING' || o.status === 'PACKED'
  ).length;

  const handlePackValidationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const p1 = products.find((p) => p.id === primaryProdId);
    const p2 = companionProdId ? products.find((p) => p.id === companionProdId) : undefined;

    const items = [];
    if (p1) {
      items.push({
        productId: p1.id,
        sku: p1.sku,
        productName: p1.name,
        quantity: 1,
        condition: p1.condition,
        referenceRetailValueInr: p1.referenceSellingPriceInr,
        valuationEvidenceId: p1.valuationEvidences[0]?.id || 'ev-verified-01',
        inclusionStatus: p1.inclusionStatus,
      });
    }
    if (p2) {
      items.push({
        productId: p2.id,
        sku: p2.sku,
        productName: p2.name,
        quantity: 1,
        condition: p2.condition,
        referenceRetailValueInr: p2.referenceSellingPriceInr,
        valuationEvidenceId: p2.valuationEvidences[0]?.id || 'ev-verified-02',
        inclusionStatus: p2.inclusionStatus,
      });
    }

    const res = createPackedBoxConfiguration({
      uniqueBoxCode: boxCodeInput,
      collectorNumber: collectorNoInput,
      bundleArchetypeName: archetypeInput,
      items,
    });
    setPackingResult(res);
    if (res.valid) {
      setCollectorNoInput((c) => c + 1);
      setBoxCodeInput(`MYSTIX-D001-000${collectorNoInput + 1}`);
    }
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    addCatalogProduct({
      sku: newSku,
      name: newName,
      slug: newName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      brand: newBrand,
      model: 'GEN2-PRO',
      variant: 'Standard Retail Unit',
      category: newCategory,
      productType: 'Tech Hardware',
      shortDescription: 'Verified Drop 001 hardware component added via Admin Console.',
      description: 'Factory-sealed hardware unit with verified contemporaneous retail valuation.',
      condition: 'NEW_SEALED',
      images: ['/assets/mystix/charger-hero.svg'],
      svgIllustrationType: 'charger',
      stockOnHand: newStock,
      reservedStock: 0,
      referenceSellingPriceInr: newPrice,
      mrpDisclosedForReference: Math.round(newPrice * 1.5),
      verificationSourceName: 'Admin Valuation Registry',
      verificationSourceUrl: 'https://example.com/audit',
      verificationTimestamp: new Date().toISOString(),
      warrantySummary: '12-Month Manufacturer Warranty',
      warrantyDurationMonths: 12,
      authenticityNotes: 'Factory sealed with BIS compliance.',
      specifications: [{ label: 'Condition', value: 'NEW_SEALED' }],
      inclusionStatus: 'INCLUDED_CORE',
      allocationTierLabel: 'Drop 001 Eligible Item',
      allocationNotes: 'Combined with anchor/companion items to exceed ₹1,999 guarantee.',
      bisRegistrationInfo: 'BIS Verified',
      isDemoSample: true,
      isActive: true,
    });
  };

  return (
    <div className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Top Admin Header & Staff Role Switcher */}
      <div className="mystix-panel rounded-2xl p-6 border border-[#8656FF]/50 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-[#33D9FF]">
            <ShieldCheck className="w-4 h-4 text-[#42E8AB]" />
            <span>MYSTIX OPERATIONS & COMPLIANCE CONSOLE • ACTIVE ROLE: {currentUser.role}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#F7F8FC] mt-1">
            Admin, Inventory & Guarantee Fulfillment Control
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Switch Staff Permission Role"
            value={currentUser.role}
            onChange={(e) => switchDemoRole(e.target.value as UserRole)}
            className="px-3 py-2 rounded-xl bg-[#080A12] border border-[#8656FF]/50 text-xs font-mono text-[#33D9FF]"
          >
            {STAFF_ROLES.map((r) => (
              <option key={r} value={r}>
                Role: {r}
              </option>
            ))}
          </select>

          <NeonButton
            variant="ghost"
            size="sm"
            onClick={resetDemoDatabase}
            icon={<RotateCcw className="w-3.5 h-3.5" />}
          >
            RESET SEED DATA
          </NeonButton>
        </div>
      </div>

      {/* KPI Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="mystix-panel rounded-xl p-4">
          <div className="font-mono text-[10px] text-[#A6AEC8]">DEMO GROSS SALES</div>
          <div className="font-display text-xl font-bold text-[#33D9FF] mt-1">
            ₹{grossSimulatedSales.toLocaleString('en-IN')}
          </div>
          <div className="font-mono text-[10px] text-[#A6AEC8]">Simulated Test Mode</div>
        </div>
        <div className="mystix-panel rounded-xl p-4">
          <div className="font-mono text-[10px] text-[#A6AEC8]">ACTUAL STOCK</div>
          <div className="font-display text-xl font-bold text-[#42E8AB] mt-1">
            {edition.availableUnits} / {edition.totalCapacity}
          </div>
          <div className="font-mono text-[10px] text-[#A6AEC8]">
            Reserved: {edition.reservedUnits}
          </div>
        </div>
        <div className="mystix-panel rounded-xl p-4">
          <div className="font-mono text-[10px] text-[#A6AEC8]">AUDITED BOXES</div>
          <div className="font-display text-xl font-bold text-[#F7F8FC] mt-1">
            {packedBoxes.length}
          </div>
          <div className="font-mono text-[10px] text-[#42E8AB]">100% &gt;= ₹1,999</div>
        </div>
        <div className="mystix-panel rounded-xl p-4">
          <div className="font-mono text-[10px] text-[#A6AEC8]">PENDING DISPATCH</div>
          <div className="font-display text-xl font-bold text-[#33D9FF] mt-1">
            {pendingDispatchCount}
          </div>
          <div className="font-mono text-[10px] text-[#A6AEC8]">Delivered: {deliveredCount}</div>
        </div>
        <div className="mystix-panel rounded-xl p-4">
          <div className="font-mono text-[10px] text-[#A6AEC8]">WAITLIST LEADS</div>
          <div className="font-display text-xl font-bold text-[#8656FF] mt-1">
            {waitlistEntries.length}
          </div>
          <div className="font-mono text-[10px] text-[#A6AEC8]">Drop 001 Queue</div>
        </div>
        <div className="mystix-panel rounded-xl p-4">
          <div className="font-mono text-[10px] text-[#A6AEC8]">SUPPORT & REVIEWS</div>
          <div className="font-display text-xl font-bold text-[#F7F8FC] mt-1">
            {supportTickets.length} / {reviews.length}
          </div>
          <div className="font-mono text-[10px] text-[#A6AEC8]">Tickets / Reviews</div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[rgba(160,170,210,0.16)] pb-3">
        {[
          { id: 'fulfillment', label: '1. Box Packing & >= ₹1,999 Validator' },
          { id: 'catalog', label: '2. Catalog & Valuation Sources' },
          { id: 'orders', label: '3. Orders & Dispatch' },
          { id: 'moderation', label: '4. Reviews, Support & Emails' },
          { id: 'compliance', label: '5. Pre-Launch Checklist & Payment Lock' },
          { id: 'analytics', label: '6. Analytics & Audit Logs' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`px-4 py-2 rounded-xl font-mono text-xs transition-all ${
              activeTab === tab.id
                ? 'bg-[#8656FF] text-white font-bold shadow-neon-violet'
                : 'bg-[#111525] text-[#A6AEC8] border border-[rgba(160,170,210,0.18)] hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: BOX PACKING & MERCHANDISE-VALUE GUARANTEE VALIDATOR */}
      {activeTab === 'fulfillment' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 mystix-panel rounded-2xl p-6 space-y-5 border border-[#42E8AB]/45">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#F7F8FC]">
                Pack & Validate Physical Box Configuration
              </h2>
              <span className="px-2.5 py-0.5 rounded bg-[#42E8AB]/15 text-[#42E8AB] font-mono text-[10px] font-bold">
                MANDATORY FLOOR: ₹1,999
              </span>
            </div>
            <p className="text-xs text-[#A6AEC8]">
              Staff cannot bypass the ₹1,999 minimum retail value rule. Any packing list totaling
              under ₹1,999 is automatically rejected and logged in the security audit trail.
            </p>

            {/* Quick Demonstration Presets */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setPrimaryProdId('prod-controller-01'); // ₹1,699
                  setCompanionProdId(''); // None -> Total ₹1,699 (Fails!)
                }}
                className="px-3 py-1.5 rounded-lg bg-[#FF4DD8]/15 border border-[#FF4DD8]/45 font-mono text-[11px] text-[#FF4DD8]"
              >
                Test Under-Value Box (₹1,699 — Will Block)
              </button>
              <button
                type="button"
                onClick={() => {
                  setPrimaryProdId('prod-controller-01'); // ₹1,699
                  setCompanionProdId('prod-keypad-01'); // ₹799 -> Total ₹2,498 (Passes!)
                }}
                className="px-3 py-1.5 rounded-lg bg-[#42E8AB]/15 border border-[#42E8AB]/45 font-mono text-[11px] text-[#42E8AB]"
              >
                Test Valid Box (₹2,498 — Will Approve)
              </button>
            </div>

            <form onSubmit={handlePackValidationSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-[10px] text-[#A6AEC8] uppercase mb-1">
                    Unique Box Code
                  </label>
                  <input
                    type="text"
                    required
                    value={boxCodeInput}
                    onChange={(e) => setBoxCodeInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs font-mono text-[#F7F8FC]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] text-[#A6AEC8] uppercase mb-1">
                    Collector # (1–500)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={500}
                    required
                    value={collectorNoInput}
                    onChange={(e) => setCollectorNoInput(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs font-mono text-[#F7F8FC]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] text-[#A6AEC8] uppercase mb-1">
                  Primary Anchor Hardware Item
                </label>
                <select
                  value={primaryProdId}
                  onChange={(e) => setPrimaryProdId(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
                >
                  {eligibleProducts.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} — Verified Retail: ₹{p.referenceSellingPriceInr}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-mono text-[10px] text-[#A6AEC8] uppercase mb-1">
                  Companion Tech Accessory
                </label>
                <select
                  value={companionProdId}
                  onChange={(e) => setCompanionProdId(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
                >
                  <option value="">-- None (Single Item Only) --</option>
                  {eligibleProducts.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} — Verified Retail: ₹{p.referenceSellingPriceInr}
                    </option>
                  ))}
                </select>
              </div>

              <NeonButton type="submit" variant="primary" className="w-full">
                VALIDATE & SEAL PACKING LIST
              </NeonButton>
            </form>

            {packingResult && (
              <div
                className={`rounded-xl p-4 border font-mono text-xs space-y-1.5 ${
                  packingResult.valid
                    ? 'bg-[#42E8AB]/15 border-[#42E8AB] text-[#42E8AB]'
                    : 'bg-[#FF4DD8]/15 border-[#FF4DD8] text-[#FF4DD8]'
                }`}
              >
                <div className="font-bold">
                  {packingResult.valid
                    ? `✓ APPROVED: Verified Value ₹${packingResult.totalVerifiedMerchandiseValueInr} (+₹${packingResult.surplusOverGuaranteeInr} above ₹1,999 floor)`
                    : '✗ PACKING LIST REJECTED BY SERVER GUARANTEE VALIDATOR'}
                </div>
                {packingResult.errors.map((err, idx) => (
                  <div key={idx}>{err}</div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Audited Packed Boxes & Printable Packing Slip */}
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#F7F8FC]">
              Pre-Audited Physical Box Registry ({packedBoxes.length})
            </h2>
            {packedBoxes.map((box) => (
              <GlowingCard key={box.id} className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#33D9FF]">
                    {box.uniqueBoxCode} (Collector #{String(box.collectorNumber).padStart(3, '0')}/500)
                  </span>
                  <span className="px-2.5 py-0.5 rounded bg-[#42E8AB]/15 border border-[#42E8AB]/40 font-mono text-xs font-bold text-[#42E8AB]">
                    Verified: ₹{box.totalVerifiedMerchandiseValueInr.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="text-xs text-[#A6AEC8] space-y-1">
                  {box.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between font-mono text-[11px]">
                      <span>
                        {item.quantity}x {item.productName} ({item.condition})
                      </span>
                      <span className="text-[#F7F8FC]">₹{item.lineTotalValueInr}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-2 border-t border-[rgba(160,170,210,0.14)] flex items-center justify-between text-[11px] font-mono text-[#A6AEC8]">
                  <span>Packer: {box.packerName}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setPrintingBoxCode(
                        printingBoxCode === box.uniqueBoxCode ? null : box.uniqueBoxCode
                      )
                    }
                    className="inline-flex items-center gap-1 text-[#33D9FF] hover:underline"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>
                      {printingBoxCode === box.uniqueBoxCode
                        ? 'HIDE PACKING SLIP'
                        : 'PRINT PACKING SLIP'}
                    </span>
                  </button>
                </div>

                {printingBoxCode === box.uniqueBoxCode && (
                  <div className="mt-3 rounded-xl bg-[#080A12] border border-[#33D9FF]/50 p-4 font-mono text-[11px] text-[#F7F8FC] space-y-1">
                    <div className="font-bold text-[#33D9FF]">
                      === MYSTIX WAREHOUSE PACKING & VALUATION CERTIFICATE ===
                    </div>
                    <div>BOX ID: {box.uniqueBoxCode} | EDITION: {box.editionCode}</div>
                    <div>COLLECTOR CARD: #{String(box.collectorNumber).padStart(3, '0')} / 500</div>
                    <div>TOTAL AUDITED VALUE: INR {box.totalVerifiedMerchandiseValueInr} (&gt;= INR 1,999 PASS)</div>
                    <div>AUDITED BY: {box.packerName} AT {box.packedAt}</div>
                  </div>
                )}
              </GlowingCard>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: CATALOG & VALUATION REGISTRY */}
      {activeTab === 'catalog' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#F7F8FC]">
              Active Catalog & Contemporaneous Retail Valuation Controls
            </h2>
            {products.map((prod) => (
              <GlowingCard key={prod.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="font-mono text-[10px] text-[#33D9FF]">
                    {prod.sku} • {prod.inclusionStatus}
                  </div>
                  <div className="font-display text-sm font-bold text-[#F7F8FC]">
                    {prod.name}
                  </div>
                  <div className="font-mono text-xs text-[#42E8AB]">
                    Verified Retail: ₹{prod.referenceSellingPriceInr} • Stock: {prod.stockOnHand}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => updateProductStock(prod.id, prod.stockOnHand + 10)}
                    className="px-3 py-1.5 rounded-lg bg-[#111525] border border-[#33D9FF]/40 font-mono text-xs text-[#33D9FF]"
                  >
                    +10 Stock
                  </button>
                </div>
              </GlowingCard>
            ))}
          </div>

          <form
            onSubmit={handleCreateProduct}
            className="lg:col-span-5 mystix-panel rounded-2xl p-6 space-y-4"
          >
            <h3 className="font-display text-lg font-bold text-[#F7F8FC]">
              Add Verified Catalog SKU
            </h3>
            <div>
              <label className="block font-mono text-[10px] text-[#A6AEC8] uppercase mb-1">
                SKU Code *
              </label>
              <input
                type="text"
                required
                value={newSku}
                onChange={(e) => setNewSku(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs font-mono text-[#F7F8FC]"
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] text-[#A6AEC8] uppercase mb-1">
                Product Name *
              </label>
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-[10px] text-[#A6AEC8] uppercase mb-1">
                  Verified Retail Price (INR)
                </label>
                <input
                  type="number"
                  required
                  value={newPrice}
                  onChange={(e) => setNewPrice(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs font-mono text-[#F7F8FC]"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] text-[#A6AEC8] uppercase mb-1">
                  Initial Stock
                </label>
                <input
                  type="number"
                  required
                  value={newStock}
                  onChange={(e) => setNewStock(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs font-mono text-[#F7F8FC]"
                />
              </div>
            </div>
            <NeonButton type="submit" variant="primary" size="sm" className="w-full">
              CREATE PRODUCT SKU
            </NeonButton>
          </form>
        </div>
      )}

      {/* TAB 3: ORDERS & DISPATCH */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          <h2 className="font-display text-lg font-bold text-[#F7F8FC]">
            Order Fulfillment & Courier Status Management
          </h2>
          {orders.map((ord) => (
            <GlowingCard key={ord.id} className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1 text-xs">
                <div className="font-mono text-[#33D9FF] font-bold">
                  {ord.orderNumber} • {ord.customerFullName} ({ord.customerEmail})
                </div>
                <div className="text-[#F7F8FC] font-medium">
                  Box: {ord.assignedBoxCode} (Verified Value: ₹{ord.verifiedBoxValueInr}) • Total: ₹{ord.totalPayableInr}
                </div>
                <div className="font-mono text-[11px] text-[#A6AEC8]">
                  PIN: {ord.shippingAddress.pinCode} • AWB: {ord.trackingNumber}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <select
                  aria-label={`Update status for ${ord.orderNumber}`}
                  value={ord.status}
                  onChange={(e) =>
                    updateOrderStatusAdmin(ord.id, e.target.value as OrderLifecycleStatus)
                  }
                  className="px-3 py-2 rounded-xl bg-[#080A12] border border-[#8656FF]/50 font-mono text-xs text-[#42E8AB]"
                >
                  {[
                    'ORDER_PLACED',
                    'PAYMENT_VERIFIED',
                    'PROCESSING',
                    'PACKED',
                    'SHIPPED',
                    'OUT_FOR_DELIVERY',
                    'DELIVERED',
                    'RETURN_REQUESTED',
                    'REFUND_PROCESSING',
                    'REFUNDED',
                  ].map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </GlowingCard>
          ))}
        </div>
      )}

      {/* TAB 4: REVIEWS, SUPPORT & TRANSACTIONAL EMAIL TEMPLATES */}
      {activeTab === 'moderation' && (
        <div className="space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Review Moderation */}
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold text-[#F7F8FC]">
                Review Moderation Queue ({reviews.length})
              </h3>
              {reviews.map((rev) => (
                <GlowingCard key={rev.id} className="space-y-2">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-[#33D9FF]">{rev.orderNumber}</span>
                    <span className="text-[#42E8AB]">{rev.status}</span>
                  </div>
                  <div className="font-bold text-sm text-[#F7F8FC]">{rev.title}</div>
                  <p className="text-xs text-[#A6AEC8]">{rev.body}</p>
                  <div className="flex items-center gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => moderateReviewAdmin(rev.id, 'APPROVED_VERIFIED')}
                      className="px-3 py-1 rounded bg-[#42E8AB]/20 text-[#42E8AB] font-mono text-xs"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => moderateReviewAdmin(rev.id, 'REJECTED')}
                      className="px-3 py-1 rounded bg-[#FF4DD8]/20 text-[#FF4DD8] font-mono text-xs"
                    >
                      Reject
                    </button>
                  </div>
                </GlowingCard>
              ))}
            </div>

            {/* Support Tickets */}
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold text-[#F7F8FC]">
                Customer Support & Grievance Desk ({supportTickets.length})
              </h3>
              {supportTickets.map((tkt) => (
                <GlowingCard key={tkt.id} className="space-y-2">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-[#33D9FF]">{tkt.ticketNumber}</span>
                    <span className="text-[#42E8AB]">{tkt.status}</span>
                  </div>
                  <div className="font-bold text-sm text-[#F7F8FC]">{tkt.subject}</div>
                  <p className="text-xs text-[#A6AEC8]">{tkt.message}</p>
                  <button
                    type="button"
                    onClick={() =>
                      updateSupportTicketAdmin(
                        tkt.id,
                        'RESOLVED',
                        'Resolved by MYSTIX India Support Desk within 24h SLA.'
                      )
                    }
                    className="px-3 py-1 rounded bg-[#8656FF]/25 text-[#33D9FF] font-mono text-xs"
                  >
                    Mark Resolved
                  </button>
                </GlowingCard>
              ))}
            </div>
          </div>

          {/* 11 Transactional Email Templates Preview */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-bold text-[#F7F8FC]">
              11 Configured Transactional Email Templates
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {TRANSACTIONAL_EMAIL_TEMPLATES.map((tpl) => (
                <div
                  key={tpl.templateKey}
                  className="rounded-xl bg-[#111525] border border-[rgba(160,170,210,0.18)] p-4 space-y-1.5 text-xs"
                >
                  <div className="font-mono text-[10px] text-[#33D9FF]">{tpl.templateKey}</div>
                  <div className="font-bold text-[#F7F8FC]">{tpl.subject}</div>
                  <p className="text-[#A6AEC8] text-[11px]">{tpl.bodyPreview}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: PRE-LAUNCH CHECKLIST & MONETARY PAYMENT LOCK */}
      {activeTab === 'compliance' && (
        <div className="space-y-6">
          <div className="mystix-panel rounded-2xl p-6 border border-[#8656FF]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="font-mono text-xs text-[#33D9FF] uppercase">
                MONETARY PAYMENT SAFETY INTERLOCK
              </div>
              <h2 className="font-display text-xl font-bold text-[#F7F8FC] mt-0.5">
                Real-Money Checkout Status: {edition.monetaryCheckoutEnabled ? 'ENABLED' : 'SAFELY LOCKED'}
              </h2>
              <p className="text-xs text-[#A6AEC8] mt-1">
                Attempting to enable real-money checkout while mandatory pre-launch corporate/legal
                items are pending is automatically blocked.
              </p>
            </div>
            <NeonButton
              variant="secondary"
              size="sm"
              onClick={() => {
                const res = toggleMonetaryCheckoutFlag(true);
                setFlagMessage(res.message);
              }}
              icon={<Lock className="w-3.5 h-3.5" />}
            >
              TEST MONETARY UNLOCK INTERLOCK
            </NeonButton>
          </div>

          {flagMessage && (
            <div className="rounded-xl bg-[#FF4DD8]/15 border border-[#FF4DD8]/50 p-4 font-mono text-xs text-[#FF4DD8]">
              {flagMessage}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {complianceChecklist.map((item) => (
              <GlowingCard key={item.id} className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] text-[#33D9FF] uppercase">
                    {item.category}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold ${
                      item.status === 'CONFIGURED IN CODEBASE'
                        ? 'bg-[#42E8AB]/15 text-[#42E8AB]'
                        : 'bg-[#FF4DD8]/15 text-[#FF4DD8]'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <h3 className="font-display text-base font-bold text-[#F7F8FC]">{item.title}</h3>
                <p className="text-xs text-[#A6AEC8]">{item.notes}</p>
              </GlowingCard>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: ANALYTICS & AUDIT LOGS */}
      {activeTab === 'analytics' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="font-display text-lg font-bold text-[#F7F8FC]">
              Immutable Staff & System Audit Trail ({auditLogs.length})
            </h3>
            {auditLogs.map((log) => (
              <div
                key={log.id}
                className="rounded-xl bg-[#111525] border border-[rgba(160,170,210,0.18)] p-4 space-y-1 text-xs font-mono"
              >
                <div className="flex items-center justify-between text-[#33D9FF]">
                  <span>{log.action}</span>
                  <span>{new Date(log.timestamp).toLocaleTimeString('en-IN')}</span>
                </div>
                <div className="text-[#F7F8FC]">{log.summary}</div>
                <div className="text-[10px] text-[#A6AEC8]">
                  Actor: {log.actorName} ({log.actorRole}) • Entity: {log.entityType}/{log.entityId}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h3 className="font-display text-lg font-bold text-[#F7F8FC]">
              Real Session Telemetry Events ({analyticsEvents.length})
            </h3>
            {analyticsEvents.slice(0, 12).map((evt) => (
              <div
                key={evt.id}
                className="rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.16)] p-3.5 flex items-center justify-between text-xs font-mono"
              >
                <div>
                  <span className="text-[#42E8AB] font-bold">{evt.eventName}</span>
                  <span className="text-[#A6AEC8] ml-2">on {evt.path}</span>
                </div>
                <span className="text-[10px] text-[#A6AEC8]">
                  {new Date(evt.timestamp).toLocaleTimeString('en-IN')}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
