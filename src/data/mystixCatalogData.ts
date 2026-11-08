/**
 * MYSTIX — Comprehensive Catalog, Valuation Evidence, Box Editions, FAQs & Legal Data
 * NOTE: Clearly marked as DEVELOPMENT DEMO DATA when DEMO_DATA_MODE is active.
 * Never claims inflated MRP as customer value; uses contemporaneous verified selling prices.
 */

export type ProductCondition = 'NEW_SEALED' | 'OPEN_BOX_VERIFIED' | 'CERTIFIED_REFURBISHED';
export type InclusionStatus = 'INCLUDED_CORE' | 'ELIGIBLE_ASSORTMENT' | 'FUTURE_COLLECTION_ONLY' | 'ARCHIVED';

export interface ValuationEvidence {
  id: string;
  retailerName: string;
  sourceUrl: string;
  observedSellingPriceInr: number;
  includesGst: boolean;
  excludesShipping: boolean;
  conditionObserved: ProductCondition;
  promotionExcludedNotes: string;
  evidenceSnapshotHash: string;
  verifiedByStaffId: string;
  capturedAt: string;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface MystixProduct {
  id: string;
  sku: string;
  name: string;
  slug: string;
  brand: string;
  model: string;
  variant: string;
  category: 'Smartwatches' | 'Gaming' | 'Audio' | 'Accessories' | 'Smartphones' | 'Other Electronics';
  productType: string;
  shortDescription: string;
  description: string;
  condition: ProductCondition;
  images: string[];
  svgIllustrationType: 'controller' | 'smartwatch' | 'earbuds' | 'headset' | 'powerbank' | 'charger' | 'keypad' | 'dac' | 'smartphone' | 'console';
  stockOnHand: number;
  reservedStock: number;
  referenceSellingPriceInr: number;
  mrpDisclosedForReference: number;
  verificationSourceName: string;
  verificationSourceUrl: string;
  verificationTimestamp: string;
  warrantySummary: string;
  warrantyDurationMonths: number;
  authenticityNotes: string;
  specifications: ProductSpecification[];
  inclusionStatus: InclusionStatus;
  allocationTierLabel: string;
  allocationNotes: string;
  bisRegistrationInfo: string;
  isDemoSample: boolean;
  isActive: boolean;
  heroOrbitPosition?: {
    slot: 'upper-center' | 'upper-left' | 'middle-right' | 'middle-left' | 'upper-right' | 'upper-bg';
    coords3D: [number, number, number];
    scale: number;
    phaseOffset: number;
    accentColor: '#8656FF' | '#33D9FF' | '#FF4DD8' | '#42E8AB';
  };
  valuationEvidences: ValuationEvidence[];
}

export interface MysteryBoxEdition {
  id: string;
  code: string;
  name: string;
  slug: string;
  tagline: string;
  priceInr: number;
  guaranteedMinValueInr: number;
  baseTaxableInr: number;
  gstRatePercent: number;
  gstAmountInr: number;
  standardShippingInr: number;
  totalCapacity: number;
  availableUnits: number;
  reservedUnits: number;
  soldUnits: number;
  maxPerOrder: number;
  releaseDate: string;
  shippingStartDate: string;
  allocationMethodology: string;
  valuationPolicySummary: string;
  isDemoEdition: boolean;
  isPurchasable: boolean;
  monetaryCheckoutEnabled: boolean;
  testDemoCheckoutEnabled: boolean;
}

export interface PackedBoxItemRecord {
  productId: string;
  sku: string;
  productName: string;
  category: string;
  quantity: number;
  condition: ProductCondition;
  referenceRetailValueInr: number;
  lineTotalValueInr: number;
  valuationEvidenceId: string;
}

export interface PackedBoxConfiguration {
  id: string;
  uniqueBoxCode: string;
  collectorNumber: number;
  editionCode: string;
  bundleArchetypeName: string;
  items: PackedBoxItemRecord[];
  totalVerifiedMerchandiseValueInr: number;
  minimumGuaranteeMet: boolean;
  packerUserId: string;
  packerName: string;
  packedAt: string;
  shipmentReference?: string;
  orderNumber?: string;
}

export const INITIAL_BOX_EDITION: MysteryBoxEdition = {
  id: 'ed-drop-001',
  code: 'DROP-001',
  name: 'THE TECH MYSTERY BOX',
  slug: 'tech-mystery-box',
  tagline: 'DROP 001 — THE FIRST 500 PHYSICAL TECH BUNDLES',
  priceInr: 1999,
  guaranteedMinValueInr: 1999,
  baseTaxableInr: 1694,
  gstRatePercent: 18,
  gstAmountInr: 305,
  standardShippingInr: 99,
  totalCapacity: 500,
  availableUnits: 500,
  reservedUnits: 0,
  soldUnits: 0,
  maxPerOrder: 2,
  releaseDate: '2026-11-15T12:00:00+05:30',
  shippingStartDate: '2026-11-18T09:00:00+05:30',
  allocationMethodology:
    'Pre-packed multi-item physical hardware bundles (1 Primary Anchor Device + 1 Companion Tech Accessory). Every box configuration is pre-audited before sealing so the combined contemporaneous verified retail selling value is at least ₹1,999 (excluding ₹99 shipping). No post-payment roulette, slot mechanism, or dynamic odds are used.',
  valuationPolicySummary:
    'Merchandise value is calculated exclusively from verified, contemporaneous regular retail selling prices across major Indian electronics retailers (inclusive of GST, excluding shipping and inflated package MRP).',
  isDemoEdition: true,
  isPurchasable: false,
  monetaryCheckoutEnabled: false,
  testDemoCheckoutEnabled: true,
};

export const INITIAL_DEMO_PRODUCTS: MystixProduct[] = [
  {
    id: 'prod-controller-01',
    sku: 'MX-DEMO-CTRL-001',
    name: 'AetherPro Hall-Effect Wireless Controller',
    slug: 'aetherpro-hall-effect-wireless-controller',
    brand: 'KronoGear Labs (Demo Sample)',
    model: 'AP-HE900',
    variant: 'Obsidian Violet / Dual-Mode 2.4GHz + BT 5.3',
    category: 'Gaming',
    productType: 'Wireless Gamepad',
    shortDescription: 'Drift-free electromagnetic Hall-effect sticks, mechanical micro-switch triggers, and 1000Hz polling rate.',
    description:
      'Engineered for competitive PC, Android, and cloud gaming. Features zero-deadzone Hall-effect magnetic sensors, dual programmable back paddles, tactile mechanical ABXY switches, and a 600mAh rechargeable Li-ion battery rated for 18 hours per charge.',
    condition: 'NEW_SEALED',
    images: ['/assets/mystix/controller-hero.svg'],
    svgIllustrationType: 'controller',
    stockOnHand: 140,
    reservedStock: 0,
    referenceSellingPriceInr: 1699,
    mrpDisclosedForReference: 2999,
    verificationSourceName: 'Verified Indian E-Commerce Retail Index (Demo Audit Snapshot)',
    verificationSourceUrl: 'https://example.com/mystix-valuation-audit/MX-DEMO-CTRL-001',
    verificationTimestamp: '2026-11-01T10:30:00+05:30',
    warrantySummary: '12-Month Manufacturer Replacement Warranty (India Service Centers)',
    warrantyDurationMonths: 12,
    authenticityNotes: 'Factory-sealed retail box with tamper-evident holographic serial seal and BIS CRS mark.',
    specifications: [
      { label: 'Thumbsticks', value: 'Electromagnetic Hall-Effect (Zero Drift)' },
      { label: 'Connectivity', value: '2.4GHz Low-Latency Dongle + Bluetooth 5.3 + USB-C Wired' },
      { label: 'Polling Rate', value: '1000Hz (Wired & 2.4GHz)' },
      { label: 'Battery Capacity', value: '600mAh Rechargeable (Up to 18 hrs)' },
      { label: 'Compatibility', value: 'Windows 10/11, Android 10+, SteamOS, iOS' },
      { label: 'Net Weight', value: '238g' },
    ],
    inclusionStatus: 'INCLUDED_CORE',
    allocationTierLabel: 'Drop 001 Anchor Device (Paired with Companion Item >= ₹599)',
    allocationNotes:
      'When allocated as the primary anchor item in a Drop 001 box (₹1,699 verified value), it is always paired with a companion item valued at ₹599–₹949 so the combined box value equals ₹2,298–₹2,648 (exceeding the ₹1,999 guarantee).',
    bisRegistrationInfo: 'BIS CRS R-41000001 (Demo Sample Record)',
    isDemoSample: true,
    isActive: true,
    heroOrbitPosition: {
      slot: 'upper-center',
      coords3D: [0.15, 1.55, 0.35],
      scale: 1.18,
      phaseOffset: 0,
      accentColor: '#8656FF',
    },
    valuationEvidences: [
      {
        id: 'ev-ctrl-01',
        retailerName: 'National Tech Retail Benchmark (Demo)',
        sourceUrl: 'https://example.com/audit/ctrl-01-benchmark',
        observedSellingPriceInr: 1699,
        includesGst: true,
        excludesShipping: true,
        conditionObserved: 'NEW_SEALED',
        promotionExcludedNotes: '30-day median unpromoted selling price ₹1,699; package MRP ₹2,999 ignored per valuation rule.',
        evidenceSnapshotHash: 'sha256:9f84a201c7b8e110d445a98102e4b019c8e1a2d3',
        verifiedByStaffId: 'staff-audit-01',
        capturedAt: '2026-11-01T10:30:00+05:30',
      },
    ],
  },
  {
    id: 'prod-smartwatch-01',
    sku: 'MX-DEMO-SW-002',
    name: 'ChronoPulse AMOLED Smart Watch S2',
    slug: 'chronopulse-amoled-smart-watch-s2',
    brand: 'Veloce Wearables (Demo Sample)',
    model: 'CP-S2-AMOLED',
    variant: 'Titanium Slate / 1.43" 60Hz Always-On AMOLED',
    category: 'Smartwatches',
    productType: 'AMOLED Smartwatch',
    shortDescription: '1.43-inch 466×466 AMOLED display, CNC zinc-alloy bezel, Bluetooth calling, and 7-day battery endurance.',
    description:
      'Precision-machined smart wearable featuring a 600-nit 1.43" circular AMOLED panel, single-chip Bluetooth 5.3 calling, continuous optical heart-rate & SpO2 tracking, IP68 dust/water resistance, and fluoroelastomer quick-release strap.',
    condition: 'NEW_SEALED',
    images: ['/assets/mystix/smartwatch-hero.svg'],
    svgIllustrationType: 'smartwatch',
    stockOnHand: 120,
    reservedStock: 0,
    referenceSellingPriceInr: 1899,
    mrpDisclosedForReference: 3499,
    verificationSourceName: 'Verified Indian E-Commerce Retail Index (Demo Audit Snapshot)',
    verificationSourceUrl: 'https://example.com/mystix-valuation-audit/MX-DEMO-SW-002',
    verificationTimestamp: '2026-11-01T11:00:00+05:30',
    warrantySummary: '12-Month Brand Warranty against manufacturing defects',
    warrantyDurationMonths: 12,
    authenticityNotes: 'Factory-sealed box with serial IMEI/MAC verification QR code and BIS certification.',
    specifications: [
      { label: 'Display', value: '1.43" AMOLED (466 × 466 px, 60Hz, 600 nits)' },
      { label: 'Chassis Material', value: 'Brushed CNC Alloy + Corning Toughened Glass' },
      { label: 'Water Resistance', value: 'IP68 Rated (Up to 1.5m for 30 mins)' },
      { label: 'Sensors', value: 'PPG Heart Rate, SpO2, 3-Axis Accelerometer' },
      { label: 'Battery Life', value: 'Up to 7 Days Typical / 2.5 Days AOD Enabled' },
      { label: 'Charging', value: 'Magnetic 2-Pin Pogo Fast Charge' },
    ],
    inclusionStatus: 'INCLUDED_CORE',
    allocationTierLabel: 'Drop 001 Anchor Device (Paired with Companion Item >= ₹599)',
    allocationNotes:
      'Paired with a verified companion item (₹599–₹749) so total fulfilled box retail value is ₹2,498–₹2,648.',
    bisRegistrationInfo: 'BIS CRS R-41000002 (Demo Sample Record)',
    isDemoSample: true,
    isActive: true,
    heroOrbitPosition: {
      slot: 'upper-left',
      coords3D: [-2.1, 1.15, 0.2],
      scale: 1.0,
      phaseOffset: 1.4,
      accentColor: '#33D9FF',
    },
    valuationEvidences: [
      {
        id: 'ev-sw-01',
        retailerName: 'National Tech Retail Benchmark (Demo)',
        sourceUrl: 'https://example.com/audit/sw-02-benchmark',
        observedSellingPriceInr: 1899,
        includesGst: true,
        excludesShipping: true,
        conditionObserved: 'NEW_SEALED',
        promotionExcludedNotes: 'Verified regular retail selling price ₹1,899; MRP ₹3,499 excluded.',
        evidenceSnapshotHash: 'sha256:4a11c9e8b3221f77a018e1209c3b8d901a2f3e44',
        verifiedByStaffId: 'staff-audit-01',
        capturedAt: '2026-11-01T11:00:00+05:30',
      },
    ],
  },
  {
    id: 'prod-earbuds-01',
    sku: 'MX-DEMO-TWS-003',
    name: 'NovaPods ANC True Wireless Earbuds',
    slug: 'novapods-anc-true-wireless-earbuds',
    brand: 'Auralix Acoustics (Demo Sample)',
    model: 'NP-ANC42',
    variant: 'Cyber Cyan / 42dB Hybrid ANC + 45ms Game Mode',
    category: 'Audio',
    productType: 'TWS Earbuds',
    shortDescription: '42dB Hybrid Active Noise Cancellation, 12.4mm titanium-coated drivers, and 45ms ultra-low latency.',
    description:
      'Equipped with dual-feedforward & feedback ANC microphones canceling up to 42dB of ambient rumble, 6-mic AI environmental noise cancellation for crystal-clear voice calls, and 38 hours combined playback with translucent cyber-case LED indicators.',
    condition: 'NEW_SEALED',
    images: ['/assets/mystix/earbuds-hero.svg'],
    svgIllustrationType: 'earbuds',
    stockOnHand: 160,
    reservedStock: 0,
    referenceSellingPriceInr: 1499,
    mrpDisclosedForReference: 2799,
    verificationSourceName: 'Verified Indian E-Commerce Retail Index (Demo Audit Snapshot)',
    verificationSourceUrl: 'https://example.com/mystix-valuation-audit/MX-DEMO-TWS-003',
    verificationTimestamp: '2026-11-01T11:15:00+05:30',
    warrantySummary: '12-Month Brand Warranty (Hygiene Seal Intact Until Customer Unboxing)',
    warrantyDurationMonths: 12,
    authenticityNotes: 'Brand-new hygiene-sealed acoustic package with batch verification number.',
    specifications: [
      { label: 'Driver Unit', value: '12.4mm Dynamic Titanium-Composite Diaphragm' },
      { label: 'Noise Cancellation', value: 'Up to 42dB Hybrid ANC + Transparency Mode' },
      { label: 'Gaming Latency', value: '45ms Low-Latency Mode' },
      { label: 'Total Playback', value: '38 Hours with Case (USB-C Fast Charge)' },
      { label: 'Ingress Protection', value: 'IPX5 Sweat & Splash Resistant' },
      { label: 'Bluetooth Codec', value: 'AAC / SBC over Bluetooth 5.3' },
    ],
    inclusionStatus: 'INCLUDED_CORE',
    allocationTierLabel: 'Drop 001 Anchor Device (Paired with Companion Item >= ₹599)',
    allocationNotes:
      'Always bundled with a second item valued >= ₹599 (e.g., MagDock ₹949 or Type-C DAC ₹749) so total box value reaches ₹2,248–₹2,448.',
    bisRegistrationInfo: 'BIS CRS R-41000003 (Demo Sample Record)',
    isDemoSample: true,
    isActive: true,
    heroOrbitPosition: {
      slot: 'middle-right',
      coords3D: [2.15, 0.75, 0.3],
      scale: 0.98,
      phaseOffset: 2.6,
      accentColor: '#33D9FF',
    },
    valuationEvidences: [
      {
        id: 'ev-tws-01',
        retailerName: 'National Tech Retail Benchmark (Demo)',
        sourceUrl: 'https://example.com/audit/tws-03-benchmark',
        observedSellingPriceInr: 1499,
        includesGst: true,
        excludesShipping: true,
        conditionObserved: 'NEW_SEALED',
        promotionExcludedNotes: 'Verified contemporaneous street price ₹1,499.',
        evidenceSnapshotHash: 'sha256:7d92b401e882a102f9481029384756aabbccddee',
        verifiedByStaffId: 'staff-audit-01',
        capturedAt: '2026-11-01T11:15:00+05:30',
      },
    ],
  },
  {
    id: 'prod-powerbank-01',
    sku: 'MX-DEMO-PWR-004',
    name: 'VoltCore 65W GaN 20,000mAh Power Bank',
    slug: 'voltcore-65w-gan-20000mah-power-bank',
    brand: 'VoltCore Energy (Demo Sample)',
    model: 'VC-PB20K-65W',
    variant: 'Matte Gunmetal / Real-Time Wattage OLED Display',
    category: 'Accessories',
    productType: 'High-Output Laptop & Phone Power Bank',
    shortDescription: '65W USB-C PD 3.0 two-way fast charging for laptops, handheld consoles, and smartphones with smart telemetry OLED.',
    description:
      'Built around high-density lithium-polymer cells and GaN thermal regulation. Delivers 65W single-port USB-C Power Delivery capable of charging ultrabooks, handheld gaming PCs, and flagship phones, complete with a real-time voltage/amperage OLED screen.',
    condition: 'NEW_SEALED',
    images: ['/assets/mystix/powerbank-hero.svg'],
    svgIllustrationType: 'powerbank',
    stockOnHand: 110,
    reservedStock: 0,
    referenceSellingPriceInr: 1549,
    mrpDisclosedForReference: 2699,
    verificationSourceName: 'Verified Indian E-Commerce Retail Index (Demo Audit Snapshot)',
    verificationSourceUrl: 'https://example.com/mystix-valuation-audit/MX-DEMO-PWR-004',
    verificationTimestamp: '2026-11-01T11:30:00+05:30',
    warrantySummary: '12-Month Replacement Warranty + BIS IS 16046 Certified Cells',
    warrantyDurationMonths: 12,
    authenticityNotes: 'BIS certified battery pack with 12-layer over-voltage and thermal protection circuit.',
    specifications: [
      { label: 'Capacity', value: '20,000mAh (74Wh Airline Cabin Safe)' },
      { label: 'Max Output', value: '65W USB-C PD 3.0 + PPS / 22.5W USB-A QC' },
      { label: 'Display', value: 'Digital Telemetry Screen (W / V / A / % Remaining)' },
      { label: 'Included Cable', value: '100W E-Marker Braided USB-C to USB-C (1m)' },
      { label: 'Safety Standard', value: 'BIS IS 16046:2018 Certified' },
    ],
    inclusionStatus: 'INCLUDED_CORE',
    allocationTierLabel: 'Drop 001 Anchor Device (Paired with Companion Item >= ₹599)',
    allocationNotes:
      'Combined with a verified companion item (₹599–₹949) for a total fulfilled box value of ₹2,148–₹2,498.',
    bisRegistrationInfo: 'BIS CRS R-41000004 (Demo Sample Record)',
    isDemoSample: true,
    isActive: true,
    heroOrbitPosition: {
      slot: 'middle-left',
      coords3D: [-2.25, 0.15, 0.35],
      scale: 0.95,
      phaseOffset: 3.8,
      accentColor: '#42E8AB',
    },
    valuationEvidences: [
      {
        id: 'ev-pwr-01',
        retailerName: 'National Tech Retail Benchmark (Demo)',
        sourceUrl: 'https://example.com/audit/pwr-04-benchmark',
        observedSellingPriceInr: 1549,
        includesGst: true,
        excludesShipping: true,
        conditionObserved: 'NEW_SEALED',
        promotionExcludedNotes: 'Verified regular retail price ₹1,549.',
        evidenceSnapshotHash: 'sha256:66a81c0029d8f341a002b8e9102c3d4e5f607182',
        verifiedByStaffId: 'staff-audit-01',
        capturedAt: '2026-11-01T11:30:00+05:30',
      },
    ],
  },
  {
    id: 'prod-headset-01',
    sku: 'MX-DEMO-HDS-005',
    name: 'HyperWave 7.1 Studio Gaming Headset',
    slug: 'hyperwave-7-1-studio-gaming-headset',
    brand: 'Auralix Acoustics (Demo Sample)',
    model: 'HW-710-PRO',
    variant: 'Neon Violet / 50mm Neodymium + Detachable Boom Mic',
    category: 'Gaming',
    productType: 'Over-Ear Gaming Headset',
    shortDescription: 'Custom-tuned 50mm dual-chamber drivers, memory-foam cooling gel earcups, and USB 7.1 spatial DSP.',
    description:
      'Designed for marathon tactical gaming and spatial audio monitoring. Includes an aluminum fork frame, breathable cooling-gel memory foam cushions, detachable cardioid noise-canceling microphone, and inline hardware DSP control pod.',
    condition: 'NEW_SEALED',
    images: ['/assets/mystix/headset-hero.svg'],
    svgIllustrationType: 'headset',
    stockOnHand: 95,
    reservedStock: 0,
    referenceSellingPriceInr: 1799,
    mrpDisclosedForReference: 3199,
    verificationSourceName: 'Verified Indian E-Commerce Retail Index (Demo Audit Snapshot)',
    verificationSourceUrl: 'https://example.com/mystix-valuation-audit/MX-DEMO-HDS-005',
    verificationTimestamp: '2026-11-01T11:45:00+05:30',
    warrantySummary: '12-Month Manufacturer Warranty',
    warrantyDurationMonths: 12,
    authenticityNotes: 'Factory-sealed retail packaging with serialized warranty card.',
    specifications: [
      { label: 'Transducers', value: '50mm Dual-Chamber Neodymium Drivers' },
      { label: 'Frequency Response', value: '20Hz – 20,000Hz' },
      { label: 'Audio Interface', value: 'Gold-Plated 3.5mm + USB 7.1 DSP Soundcard' },
      { label: 'Microphone', value: 'Detachable Cardioid Condenser with Pop Filter' },
      { label: 'Frame Construction', value: 'Anodized Aluminum Yoke + Memory Foam' },
    ],
    inclusionStatus: 'INCLUDED_CORE',
    allocationTierLabel: 'Drop 001 Anchor Device (Paired with Companion Item >= ₹599)',
    allocationNotes:
      'Paired with a verified companion item (₹599–₹749) so total fulfilled box value equals ₹2,398–₹2,548.',
    bisRegistrationInfo: 'Exempt Passive/USB Audio Accessory — QC Verified',
    isDemoSample: true,
    isActive: true,
    heroOrbitPosition: {
      slot: 'upper-right',
      coords3D: [1.95, 1.35, -0.15],
      scale: 1.02,
      phaseOffset: 4.9,
      accentColor: '#FF4DD8',
    },
    valuationEvidences: [
      {
        id: 'ev-hds-01',
        retailerName: 'National Tech Retail Benchmark (Demo)',
        sourceUrl: 'https://example.com/audit/hds-05-benchmark',
        observedSellingPriceInr: 1799,
        includesGst: true,
        excludesShipping: true,
        conditionObserved: 'NEW_SEALED',
        promotionExcludedNotes: 'Verified contemporaneous selling price ₹1,799.',
        evidenceSnapshotHash: 'sha256:1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8091a2',
        verifiedByStaffId: 'staff-audit-01',
        capturedAt: '2026-11-01T11:45:00+05:30',
      },
    ],
  },
  {
    id: 'prod-charger-01',
    sku: 'MX-DEMO-CHG-006',
    name: 'MagDock 3-in-1 Cryo Wireless Charging Station',
    slug: 'magdock-3-in-1-cryo-wireless-charging-station',
    brand: 'VoltCore Energy (Demo Sample)',
    model: 'MD-CRYO-15W',
    variant: 'Translucent Dark Glass / 15W Qi2-Compatible Magnetic Stand',
    category: 'Accessories',
    productType: 'Wireless Charging Dock',
    shortDescription: 'Simultaneous magnetic wireless charging for phone, earbuds, and smartwatch with ambient ring indicator.',
    description:
      'Tempered glass magnetic induction stand featuring dedicated charging zones for Qi-enabled smartphones (15W max), wireless earbuds case (5W), and smartwatch cradle (3W), with foreign-object detection and touch-toggle night ring.',
    condition: 'NEW_SEALED',
    images: ['/assets/mystix/charger-hero.svg'],
    svgIllustrationType: 'charger',
    stockOnHand: 220,
    reservedStock: 0,
    referenceSellingPriceInr: 949,
    mrpDisclosedForReference: 1799,
    verificationSourceName: 'Verified Indian E-Commerce Retail Index (Demo Audit Snapshot)',
    verificationSourceUrl: 'https://example.com/mystix-valuation-audit/MX-DEMO-CHG-006',
    verificationTimestamp: '2026-11-01T12:00:00+05:30',
    warrantySummary: '12-Month Replacement Warranty',
    warrantyDurationMonths: 12,
    authenticityNotes: 'Factory-sealed retail box with BIS-compliant power management IC.',
    specifications: [
      { label: 'Phone Output', value: '15W / 10W / 7.5W Magnetic Qi Wireless' },
      { label: 'TWS & Watch Zones', value: '5W Earbuds Pad + 3W Watch Module' },
      { label: 'Input Port', value: 'USB-C PD / QC 3.0 (9V/3A Recommended)' },
      { label: 'Protection', value: 'FOD (Foreign Object Detection) + Thermal Guard' },
    ],
    inclusionStatus: 'INCLUDED_CORE',
    allocationTierLabel: 'Drop 001 Companion Item (Always Bundled with an Anchor Device)',
    allocationNotes:
      'Never shipped alone in a ₹1,999 box. Always bundled alongside a primary anchor product (₹1,499–₹1,899) to exceed the ₹1,999 minimum value guarantee.',
    bisRegistrationInfo: 'BIS CRS R-41000006 (Demo Sample Record)',
    isDemoSample: true,
    isActive: true,
    heroOrbitPosition: {
      slot: 'upper-bg',
      coords3D: [-1.15, 1.75, -0.6],
      scale: 0.86,
      phaseOffset: 5.5,
      accentColor: '#8656FF',
    },
    valuationEvidences: [
      {
        id: 'ev-chg-01',
        retailerName: 'National Tech Retail Benchmark (Demo)',
        sourceUrl: 'https://example.com/audit/chg-06-benchmark',
        observedSellingPriceInr: 949,
        includesGst: true,
        excludesShipping: true,
        conditionObserved: 'NEW_SEALED',
        promotionExcludedNotes: 'Verified regular retail price ₹949.',
        evidenceSnapshotHash: 'sha256:99887766554433221100ffeeddccbbaa99887766',
        verifiedByStaffId: 'staff-audit-01',
        capturedAt: '2026-11-01T12:00:00+05:30',
      },
    ],
  },
  {
    id: 'prod-keypad-01',
    sku: 'MX-DEMO-KPD-007',
    name: 'HexaKey Hot-Swap Mechanical Macro Pad',
    slug: 'hexakey-hot-swap-mechanical-macro-pad',
    brand: 'KronoGear Labs (Demo Sample)',
    model: 'HK-9K-CNC',
    variant: '9-Key Linear Red Switches + CNC Aluminum Rotary Encoder Knob',
    category: 'Other Electronics',
    productType: 'Programmable Mechanical Keypad',
    shortDescription: 'Hot-swappable 5-pin mechanical switches, machined aluminum volume/scrubbing rotary knob, and VIA/QMK macro support.',
    description:
      'Compact desktop productivity and streaming controller with 9 pre-lubed linear mechanical switches, a precision detented CNC aluminum rotary encoder for timeline scrubbing or audio mix control, per-key South-facing RGB, and detachable braided USB-C cable.',
    condition: 'NEW_SEALED',
    images: ['/assets/mystix/keypad-hero.svg'],
    svgIllustrationType: 'keypad',
    stockOnHand: 185,
    reservedStock: 0,
    referenceSellingPriceInr: 799,
    mrpDisclosedForReference: 1499,
    verificationSourceName: 'Verified Indian E-Commerce Retail Index (Demo Audit Snapshot)',
    verificationSourceUrl: 'https://example.com/mystix-valuation-audit/MX-DEMO-KPD-007',
    verificationTimestamp: '2026-11-01T12:15:00+05:30',
    warrantySummary: '12-Month Brand Warranty',
    warrantyDurationMonths: 12,
    authenticityNotes: 'New sealed hardware unit with spare keycap puller and 2 extra mechanical switches.',
    specifications: [
      { label: 'Layout', value: '9 Mechanical Keys + 1 Clickable Rotary Encoder' },
      { label: 'Sockets', value: '5-Pin Hot-Swappable PCB' },
      { label: 'Keycaps', value: 'Double-Shot PBT Translucent Legends' },
      { label: 'Interface', value: 'USB-C Detachable (1.5m Braided Cable)' },
    ],
    inclusionStatus: 'INCLUDED_CORE',
    allocationTierLabel: 'Drop 001 Companion Item (Always Bundled with an Anchor Device)',
    allocationNotes:
      'Bundled alongside a primary anchor item (₹1,499–₹1,899) so total fulfilled box value reaches ₹2,298–₹2,698.',
    bisRegistrationInfo: 'USB HID Peripheral — QC Verified',
    isDemoSample: true,
    isActive: true,
    valuationEvidences: [
      {
        id: 'ev-kpd-01',
        retailerName: 'National Tech Retail Benchmark (Demo)',
        sourceUrl: 'https://example.com/audit/kpd-07-benchmark',
        observedSellingPriceInr: 799,
        includesGst: true,
        excludesShipping: true,
        conditionObserved: 'NEW_SEALED',
        promotionExcludedNotes: 'Verified regular retail price ₹799.',
        evidenceSnapshotHash: 'sha256:aa11bb22cc33dd44ee55ff6677889900aabbccdd',
        verifiedByStaffId: 'staff-audit-01',
        capturedAt: '2026-11-01T12:15:00+05:30',
      },
    ],
  },
  {
    id: 'prod-dac-01',
    sku: 'MX-DEMO-DAC-008',
    name: 'SonicCore 32-Bit/384kHz Hi-Res USB-C DAC Amp',
    slug: 'soniccore-32-bit-384khz-hi-res-usb-c-dac-amp',
    brand: 'Auralix Acoustics (Demo Sample)',
    model: 'SC-DAC32',
    variant: 'Silver Braided OCC Copper / CX-Series 32-Bit DAC Chip',
    category: 'Audio',
    productType: 'Portable Hi-Res DAC',
    shortDescription: 'Lossless 32-bit/384kHz PCM decoding for IEMs and studio headphones over USB-C.',
    description:
      'Audiophile-grade USB-C to 3.5mm digital-to-analog converter featuring an independent DAC/Amp architecture, ultra-low noise floor (>120dB SNR), CNC aluminum shells, and 8-core monocrystalline silver-plated copper cable.',
    condition: 'NEW_SEALED',
    images: ['/assets/mystix/dac-hero.svg'],
    svgIllustrationType: 'dac',
    stockOnHand: 210,
    reservedStock: 0,
    referenceSellingPriceInr: 699,
    mrpDisclosedForReference: 1299,
    verificationSourceName: 'Verified Indian E-Commerce Retail Index (Demo Audit Snapshot)',
    verificationSourceUrl: 'https://example.com/mystix-valuation-audit/MX-DEMO-DAC-008',
    verificationTimestamp: '2026-11-01T12:30:00+05:30',
    warrantySummary: '12-Month Replacement Warranty',
    warrantyDurationMonths: 12,
    authenticityNotes: 'Factory sealed with Hi-Res Audio test certificate.',
    specifications: [
      { label: 'PCM Decoding', value: 'Up to 32-bit / 384kHz' },
      { label: 'Signal-to-Noise Ratio', value: '122dB SNR / 0.0004% THD+N' },
      { label: 'Output Power', value: '65mW @ 32 Ohms (Supports Inline Mic)' },
      { label: 'Chassis', value: 'Sandblasted Anodized Aluminum + 8-Core Braided Wire' },
    ],
    inclusionStatus: 'INCLUDED_CORE',
    allocationTierLabel: 'Drop 001 Companion Item (Always Bundled with an Anchor Device)',
    allocationNotes:
      'Bundled with anchor devices >= ₹1,549 so total fulfilled box value equals ₹2,248–₹2,598.',
    bisRegistrationInfo: 'Passive/USB Audio Dongle — QC Verified',
    isDemoSample: true,
    isActive: true,
    valuationEvidences: [
      {
        id: 'ev-dac-01',
        retailerName: 'National Tech Retail Benchmark (Demo)',
        sourceUrl: 'https://example.com/audit/dac-08-benchmark',
        observedSellingPriceInr: 699,
        includesGst: true,
        excludesShipping: true,
        conditionObserved: 'NEW_SEALED',
        promotionExcludedNotes: 'Verified regular retail selling price ₹699.',
        evidenceSnapshotHash: 'sha256:cc33dd44ee55ff6677889900aabbccddeeff0011',
        verifiedByStaffId: 'staff-audit-01',
        capturedAt: '2026-11-01T12:30:00+05:30',
      },
    ],
  },
  // FUTURE COLLECTIONS ONLY — HONESTLY SEGREGATED PER SECTION 6 ("PRODUCT HONESTY")
  {
    id: 'prod-future-phone-01',
    sku: 'MX-FUTURE-PHN-901',
    name: 'Zenith X1 5G Gaming Smartphone (Future Collector Tier)',
    slug: 'zenith-x1-5g-gaming-smartphone-future-tier',
    brand: 'Future Edition Concept (Not in Drop 001)',
    model: 'ZX1-5G-256',
    variant: '12GB RAM / 256GB UFS 4.0 / 144Hz AMOLED',
    category: 'Smartphones',
    productType: '5G Smartphone (Future Collection)',
    shortDescription: 'FUTURE COLLECTION ROADMAP ONLY — Explicitly NOT included in Drop 001 (₹1,999 Tech Mystery Box).',
    description:
      'TRANSPARENCY DISCLOSURE: Per MYSTIX Product Honesty Rules, high-ticket smartphones are NOT portrayed as prize odds in the ₹1,999 Drop 001 box. This item is cataloged exclusively under our upcoming High-Roller / Collector Edition roadmap pending dedicated legal and inventory sign-off.',
    condition: 'NEW_SEALED',
    images: ['/assets/mystix/smartphone-future.svg'],
    svgIllustrationType: 'smartphone',
    stockOnHand: 0,
    reservedStock: 0,
    referenceSellingPriceInr: 28999,
    mrpDisclosedForReference: 32999,
    verificationSourceName: 'Future Collection Specification Registry',
    verificationSourceUrl: 'https://example.com/mystix-future-roadmap/smartphones',
    verificationTimestamp: '2026-11-01T12:45:00+05:30',
    warrantySummary: 'Not Purchasable in Drop 001 — Informational Future Collection Entry',
    warrantyDurationMonths: 12,
    authenticityNotes: 'Listed strictly for transparency so customers know smartphones are NOT part of Drop 001.',
    specifications: [
      { label: 'Drop 001 Eligibility', value: 'NOT INCLUDED IN DROP 001 (₹1,999 Box)' },
      { label: 'Planned Tier', value: 'Future Pro Collector Box (Subject to Legal Sign-Off)' },
    ],
    inclusionStatus: 'FUTURE_COLLECTION_ONLY',
    allocationTierLabel: 'Future Collection Only — Not Eligible in Drop 001',
    allocationNotes:
      'Excluded from Drop 001 inventory. Displayed only with explicit Future Collection disclosure.',
    bisRegistrationInfo: 'Pending Future Edition Allocation',
    isDemoSample: true,
    isActive: true,
    valuationEvidences: [],
  },
  {
    id: 'prod-future-console-01',
    sku: 'MX-FUTURE-CNS-902',
    name: 'Next-Gen 4K Home Gaming Console (Future Collector Tier)',
    slug: 'next-gen-4k-home-gaming-console-future-tier',
    brand: 'Future Edition Concept (Not in Drop 001)',
    model: 'NGC-1TB-DIGITAL',
    variant: '1TB NVMe SSD / 4K 120Hz Output',
    category: 'Gaming',
    productType: 'Home Console (Future Collection)',
    shortDescription: 'FUTURE COLLECTION ROADMAP ONLY — Explicitly NOT included in Drop 001 (₹1,999 Tech Mystery Box).',
    description:
      'TRANSPARENCY DISCLOSURE: Unlike deceptive mystery-box sites that dangle consoles on ₹1,999 boxes with near-zero hidden odds, MYSTIX never advertises consoles as Drop 001 outcomes. Reserved strictly for future standalone collector drops.',
    condition: 'NEW_SEALED',
    images: ['/assets/mystix/console-future.svg'],
    svgIllustrationType: 'console',
    stockOnHand: 0,
    reservedStock: 0,
    referenceSellingPriceInr: 44990,
    mrpDisclosedForReference: 49990,
    verificationSourceName: 'Future Collection Specification Registry',
    verificationSourceUrl: 'https://example.com/mystix-future-roadmap/consoles',
    verificationTimestamp: '2026-11-01T12:50:00+05:30',
    warrantySummary: 'Not Purchasable in Drop 001 — Informational Future Collection Entry',
    warrantyDurationMonths: 12,
    authenticityNotes: 'Listed strictly for customer transparency.',
    specifications: [
      { label: 'Drop 001 Eligibility', value: 'NOT INCLUDED IN DROP 001 (₹1,999 Box)' },
      { label: 'Why Listed?', value: 'Consumer Protection Disclosure — Zero Bait-and-Switch Policy' },
    ],
    inclusionStatus: 'FUTURE_COLLECTION_ONLY',
    allocationTierLabel: 'Future Collection Only — Not Eligible in Drop 001',
    allocationNotes: 'Excluded from Drop 001 inventory.',
    bisRegistrationInfo: 'Pending Future Edition Allocation',
    isDemoSample: true,
    isActive: true,
    valuationEvidences: [],
  },
];

export const INITIAL_PACKED_BOXES: PackedBoxConfiguration[] = [
  {
    id: 'box-cfg-001',
    uniqueBoxCode: 'MYSTIX-D001-0001',
    collectorNumber: 1,
    editionCode: 'DROP-001',
    bundleArchetypeName: 'Competitive Gamer Bundle Alpha',
    items: [
      {
        productId: 'prod-controller-01',
        sku: 'MX-DEMO-CTRL-001',
        productName: 'AetherPro Hall-Effect Wireless Controller',
        category: 'Gaming',
        quantity: 1,
        condition: 'NEW_SEALED',
        referenceRetailValueInr: 1699,
        lineTotalValueInr: 1699,
        valuationEvidenceId: 'ev-ctrl-01',
      },
      {
        productId: 'prod-keypad-01',
        sku: 'MX-DEMO-KPD-007',
        productName: 'HexaKey Hot-Swap Mechanical Macro Pad',
        category: 'Other Electronics',
        quantity: 1,
        condition: 'NEW_SEALED',
        referenceRetailValueInr: 799,
        lineTotalValueInr: 799,
        valuationEvidenceId: 'ev-kpd-01',
      },
    ],
    totalVerifiedMerchandiseValueInr: 2498,
    minimumGuaranteeMet: true,
    packerUserId: 'staff-fulfill-01',
    packerName: 'R. Deshmukh (QA Fulfillment Lead — Demo)',
    packedAt: '2026-11-05T14:20:00+05:30',
    shipmentReference: 'DELHIVERY-DEMO-8810421',
    orderNumber: 'MX-DEMO-2026-001',
  },
  {
    id: 'box-cfg-002',
    uniqueBoxCode: 'MYSTIX-D001-0002',
    collectorNumber: 2,
    editionCode: 'DROP-001',
    bundleArchetypeName: 'Everyday Pro Wearable & Power Rig',
    items: [
      {
        productId: 'prod-smartwatch-01',
        sku: 'MX-DEMO-SW-002',
        productName: 'ChronoPulse AMOLED Smart Watch S2',
        category: 'Smartwatches',
        quantity: 1,
        condition: 'NEW_SEALED',
        referenceRetailValueInr: 1899,
        lineTotalValueInr: 1899,
        valuationEvidenceId: 'ev-sw-01',
      },
      {
        productId: 'prod-charger-01',
        sku: 'MX-DEMO-CHG-006',
        productName: 'MagDock 3-in-1 Cryo Wireless Charging Station',
        category: 'Accessories',
        quantity: 1,
        condition: 'NEW_SEALED',
        referenceRetailValueInr: 949,
        lineTotalValueInr: 949,
        valuationEvidenceId: 'ev-chg-01',
      },
    ],
    totalVerifiedMerchandiseValueInr: 2848,
    minimumGuaranteeMet: true,
    packerUserId: 'staff-fulfill-01',
    packerName: 'R. Deshmukh (QA Fulfillment Lead — Demo)',
    packedAt: '2026-11-05T15:10:00+05:30',
    shipmentReference: 'BLUEDART-DEMO-440192',
    orderNumber: 'MX-DEMO-2026-002',
  },
  {
    id: 'box-cfg-003',
    uniqueBoxCode: 'MYSTIX-D001-0003',
    collectorNumber: 3,
    editionCode: 'DROP-001',
    bundleArchetypeName: 'Audiophile ANC & Hi-Res DAC Suite',
    items: [
      {
        productId: 'prod-earbuds-01',
        sku: 'MX-DEMO-TWS-003',
        productName: 'NovaPods ANC True Wireless Earbuds',
        category: 'Audio',
        quantity: 1,
        condition: 'NEW_SEALED',
        referenceRetailValueInr: 1499,
        lineTotalValueInr: 1499,
        valuationEvidenceId: 'ev-tws-01',
      },
      {
        productId: 'prod-dac-01',
        sku: 'MX-DEMO-DAC-008',
        productName: 'SonicCore 32-Bit/384kHz Hi-Res USB-C DAC Amp',
        category: 'Audio',
        quantity: 1,
        condition: 'NEW_SEALED',
        referenceRetailValueInr: 699,
        lineTotalValueInr: 699,
        valuationEvidenceId: 'ev-dac-01',
      },
    ],
    totalVerifiedMerchandiseValueInr: 2198,
    minimumGuaranteeMet: true,
    packerUserId: 'staff-fulfill-02',
    packerName: 'A. Nair (Senior Inventory Auditor — Demo)',
    packedAt: '2026-11-06T10:05:00+05:30',
  },
  {
    id: 'box-cfg-004',
    uniqueBoxCode: 'MYSTIX-D001-0004',
    collectorNumber: 4,
    editionCode: 'DROP-001',
    bundleArchetypeName: 'Nomad 65W GaN & Magnetic Dock Kit',
    items: [
      {
        productId: 'prod-powerbank-01',
        sku: 'MX-DEMO-PWR-004',
        productName: 'VoltCore 65W GaN 20,000mAh Power Bank',
        category: 'Accessories',
        quantity: 1,
        condition: 'NEW_SEALED',
        referenceRetailValueInr: 1549,
        lineTotalValueInr: 1549,
        valuationEvidenceId: 'ev-pwr-01',
      },
      {
        productId: 'prod-charger-01',
        sku: 'MX-DEMO-CHG-006',
        productName: 'MagDock 3-in-1 Cryo Wireless Charging Station',
        category: 'Accessories',
        quantity: 1,
        condition: 'NEW_SEALED',
        referenceRetailValueInr: 949,
        lineTotalValueInr: 949,
        valuationEvidenceId: 'ev-chg-01',
      },
    ],
    totalVerifiedMerchandiseValueInr: 2498,
    minimumGuaranteeMet: true,
    packerUserId: 'staff-fulfill-02',
    packerName: 'A. Nair (Senior Inventory Auditor — Demo)',
    packedAt: '2026-11-06T11:30:00+05:30',
  },
  {
    id: 'box-cfg-005',
    uniqueBoxCode: 'MYSTIX-D001-0005',
    collectorNumber: 5,
    editionCode: 'DROP-001',
    bundleArchetypeName: 'Esports Audio & Macro Control Pack',
    items: [
      {
        productId: 'prod-headset-01',
        sku: 'MX-DEMO-HDS-005',
        productName: 'HyperWave 7.1 Studio Gaming Headset',
        category: 'Gaming',
        quantity: 1,
        condition: 'NEW_SEALED',
        referenceRetailValueInr: 1799,
        lineTotalValueInr: 1799,
        valuationEvidenceId: 'ev-hds-01',
      },
      {
        productId: 'prod-dac-01',
        sku: 'MX-DEMO-DAC-008',
        productName: 'SonicCore 32-Bit/384kHz Hi-Res USB-C DAC Amp',
        category: 'Audio',
        quantity: 1,
        condition: 'NEW_SEALED',
        referenceRetailValueInr: 699,
        lineTotalValueInr: 699,
        valuationEvidenceId: 'ev-dac-01',
      },
    ],
    totalVerifiedMerchandiseValueInr: 2498,
    minimumGuaranteeMet: true,
    packerUserId: 'staff-fulfill-01',
    packerName: 'R. Deshmukh (QA Fulfillment Lead — Demo)',
    packedAt: '2026-11-06T14:00:00+05:30',
  },
];

export interface MystixFaqItem {
  id: number;
  question: string;
  category: 'Overview' | 'Valuation & Guarantee' | 'Products & Eligibility' | 'Shipping & Returns' | 'Legal & Support';
  answer: string;
}

export const MYSTIX_FAQS: MystixFaqItem[] = [
  {
    id: 1,
    question: 'What is MYSTIX?',
    category: 'Overview',
    answer:
      'MYSTIX is a physical tech mystery-bundle e-commerce store designed for India. Instead of gambling or virtual prize wheels, you purchase a curated physical hardware box for ₹1,999 (plus ₹99 standard shipping) containing authentic consumer electronics with a verified retail selling value of at least ₹1,999.',
  },
  {
    id: 2,
    question: 'What does the ₹1,999 price include?',
    category: 'Overview',
    answer:
      'The ₹1,999 box price includes 18% GST (₹1,694 base taxable value + ₹305 GST) and covers your physical Tech Mystery Box containing 2 curated hardware items (1 Primary Anchor Device + 1 Companion Tech Accessory), a numbered Collector Card (001 to 500 for Drop 001), and a printed Valuation Audit Certificate. Standard pan-India shipping of ₹99 is itemized separately at checkout.',
  },
  {
    id: 3,
    question: 'What product value is guaranteed?',
    category: 'Valuation & Guarantee',
    answer:
      'Every fulfilled Tech Mystery Box is guaranteed to contain physical merchandise whose combined contemporaneous retail selling value is at least ₹1,999, excluding shipping fees. Our server-side fulfillment validator rejects any packing configuration totaling less than ₹1,999.',
  },
  {
    id: 4,
    question: 'How do you calculate merchandise value?',
    category: 'Valuation & Guarantee',
    answer:
      'We never use inflated crossed-out MRP figures to claim customer value. Instead, our Valuation Methodology records the actual contemporaneous unpromoted selling price (inclusive of GST, excluding shipping) for the exact SKU, variant, and condition across established Indian online electronics retailers prior to packing.',
  },
  {
    id: 5,
    question: 'Are the products authentic?',
    category: 'Products & Eligibility',
    answer:
      'Yes. All products in our fulfillment catalog are sourced through authorized distribution channels or brand partners, carry valid BIS CRS registration where applicable under Indian regulations, and include tamper-evident serial verification.',
  },
  {
    id: 6,
    question: 'Are products new or refurbished?',
    category: 'Products & Eligibility',
    answer:
      'For Drop 001, 100% of cataloged items are NEW_SEALED (factory-sealed retail units). If a future edition ever includes Open-Box or Certified Refurbished hardware, that edition will be explicitly labeled upfront before checkout and valued exclusively against comparable refurbished selling prices.',
  },
  {
    id: 7,
    question: 'Can I receive a smartphone or console?',
    category: 'Products & Eligibility',
    answer:
      'No — not in Drop 001 (the ₹1,999 Tech Mystery Box). Unlike misleading websites that advertise ₹50,000 consoles or flagship smartphones on ₹1,999 boxes with microscopic hidden odds, MYSTIX only displays products that genuinely belong to the active edition inventory. Smartphones and consoles are listed strictly under our informational "Future Collections" section and are not part of Drop 001.',
  },
  {
    id: 8,
    question: 'Are specific products guaranteed?',
    category: 'Products & Eligibility',
    answer:
      'No single specific SKU is guaranteed in advance because this is a curated mystery assortment. What is guaranteed is that your box contains authentic items from our published Drop 001 catalog (such as wireless controllers, AMOLED smartwatches, ANC earbuds, 65W GaN power banks, studio headsets, mechanical macro pads, and magnetic docks) totaling at least ₹1,999 in verified retail selling value.',
  },
  {
    id: 9,
    question: 'How are box contents determined?',
    category: 'Products & Eligibility',
    answer:
      'Boxes are pre-configured in balanced multi-item hardware archetypes (1 Anchor Device + 1 Companion Accessory) and audited in our warehouse before dispatch. Currently, monetary checkout and randomized allocation remain disabled pending final legal and payment-provider sign-off. No pay-to-spin, slot mechanism, or dynamic odds exist anywhere on the platform.',
  },
  {
    id: 10,
    question: 'Can I select a specific product?',
    category: 'Products & Eligibility',
    answer:
      'If you want to inspect exact specifications before ordering, you can browse our full `/products` catalog to see every eligible SKU in Drop 001. Because the Tech Mystery Box is a surprise bundle experience, individual SKU selection is not available within the mystery box SKU itself.',
  },
  {
    id: 11,
    question: 'How long does delivery take?',
    category: 'Shipping & Returns',
    answer:
      'Once commercial dispatch is active, orders are packed and handed to our courier partner within 24–48 business hours. Metro deliveries across India typically take 2–4 business days, while Tier-2/Tier-3 serviceable PIN codes take 4–7 business days.',
  },
  {
    id: 12,
    question: 'Is shipping free?',
    category: 'Shipping & Returns',
    answer:
      'Standard pan-India tracked shipping is charged transparently at a flat ₹99 per order so that 100% of your ₹1,999 box price goes toward the guaranteed physical merchandise value inside your box.',
  },
  {
    id: 13,
    question: 'How do returns work?',
    category: 'Shipping & Returns',
    answer:
      'Because mystery bundles are surprise assortments, returns are not accepted simply for personal preference of one eligible SKU over another. However, you are fully protected for transit damage, dead-on-arrival (DOA) defects, missing items, or any verified valuation shortfall below ₹1,999 when reported within 7 days of delivery with an unboxing video/photo.',
  },
  {
    id: 14,
    question: 'What if I receive a defective product?',
    category: 'Shipping & Returns',
    answer:
      'If any item arrives damaged, defective on arrival, or non-functional, raise a ticket via `/account/support` or `/returns-refunds` within 7 days of delivery. We provide a free reverse pickup and ship a verified replacement unit or issue a full refund. Additionally, each product carries its stated 12-month manufacturer warranty.',
  },
  {
    id: 15,
    question: 'What if the products do not meet the guarantee?',
    category: 'Valuation & Guarantee',
    answer:
      'Every box includes a printed Valuation Certificate referencing our contemporaneous retail price audit. If you believe the combined verified retail selling price of your received items at the time of packing was below ₹1,999, submit a Guarantee Audit Claim within 7 days and we will either ship make-good merchandise or refund the full order.',
  },
  {
    id: 16,
    question: 'How do I track an order?',
    category: 'Shipping & Returns',
    answer:
      'Visit `/track-order` and enter your Order Number (e.g., `MX-DEMO-2026-001`) along with your registered email or phone number to view real-time packing, dispatch, courier AWB, and delivery scan milestones.',
  },
  {
    id: 17,
    question: 'How can I contact support?',
    category: 'Legal & Support',
    answer:
      'You can reach our India Customer Support desk via the interactive support form on `/contact`, create a tracked ticket in `/account/support`, or escalate formal consumer grievances through `/grievance`.',
  },
  {
    id: 18,
    question: 'How do you verify product values?',
    category: 'Valuation & Guarantee',
    answer:
      'Our inventory compliance team captures timestamped retail price snapshots (`ProductValuationEvidence`) from major Indian electronics platforms, hashes the evidence record, excludes inflated MRP and flash-sale anomalies, and locks the reference price in our database before any box configuration is approved.',
  },
  {
    id: 19,
    question: 'Is this a prize game or a merchandise purchase?',
    category: 'Legal & Support',
    answer:
      'MYSTIX is strictly a conventional physical merchandise purchase. There are no paid prize wheels, no wagering, no virtual tokens, no cash-out mechanics, and no chance of losing your money—every fulfilled ₹1,999 box contains physical electronics worth at least ₹1,999.',
  },
  {
    id: 20,
    question: 'How can I read all the terms before buying?',
    category: 'Legal & Support',
    answer:
      'All terms are publicly accessible at `/guarantee`, `/rules`, `/terms`, `/returns-refunds`, `/shipping-policy`, and `/product-authenticity`. In addition, checkout requires explicit checkbox acknowledgment of the valuation methodology, assortment rules, and refund terms before submission.',
  },
];

export const HINDI_UI_DICTIONARY: Record<string, { en: string; hi: string }> = {
  announcement: {
    en: 'DROP 001 — TECH COLLECTION • 500 PHYSICAL BOXES • MONETARY CHECKOUT DISABLED PENDING LAUNCH APPROVAL',
    hi: 'ड्रॉप 001 — टेक कलेक्शन • 500 फिजिकल बॉक्स • लॉन्च अनुमोदन तक भुगतान बंद (डेमो मोड सक्रिय)',
  },
  heroHeadline: {
    en: 'THE BOX IS REAL. THE HYPE IS YOURS.',
    hi: 'बॉक्स असली है। रोमांच आपका है।',
  },
  heroSubtext: {
    en: "Discover the thrill of not knowing what's next. Real surprises. Minimum merchandise value guaranteed at ₹1,999.",
    hi: 'अगला सरप्राइज क्या होगा, इस रोमांच का अनुभव करें। असली सरप्राइज। कम से कम ₹1,999 का गारंटीकृत उत्पाद मूल्य।',
  },
  guaranteeHeadline: {
    en: '₹1,999 IN. AT LEAST ₹1,999 IN MERCHANDISE VALUE.',
    hi: '₹1,999 का बॉक्स। कम से कम ₹1,999 का प्रमाणित उत्पाद मूल्य।',
  },
  exploreCta: {
    en: 'EXPLORE THE BOX',
    hi: 'बॉक्स एक्सप्लोर करें',
  },
  previewCta: {
    en: 'PREVIEW THE UNBOXING',
    hi: 'अनबॉक्सिंग प्रीव्यू देखें',
  },
  howItWorksCta: {
    en: 'HOW IT WORKS',
    hi: 'यह कैसे काम करता है',
  },
};

export interface PrelaunchComplianceItem {
  id: string;
  category: 'Corporate & Tax' | 'Legal & Allocation' | 'Payments & Logistics' | 'Operations & QA';
  title: string;
  status: 'REQUIRED BEFORE PUBLIC LAUNCH' | 'CONFIGURED IN CODEBASE';
  notes: string;
}

export const PRELAUNCH_COMPLIANCE_CHECKLIST: PrelaunchComplianceItem[] = [
  {
    id: 'chk-01',
    category: 'Corporate & Tax',
    title: 'Registered Legal Entity Name & CIN',
    status: 'REQUIRED BEFORE PUBLIC LAUNCH',
    notes: 'Do not fabricate CIN. Insert verified certificate of incorporation details into /terms and /about prior to live activation.',
  },
  {
    id: 'chk-02',
    category: 'Corporate & Tax',
    title: 'Active GSTIN & Principal Place of Business Address',
    status: 'REQUIRED BEFORE PUBLIC LAUNCH',
    notes: 'Insert verified state GSTIN and registered warehouse/office address once tax registration is finalized.',
  },
  {
    id: 'chk-03',
    category: 'Legal & Allocation',
    title: 'External Legal Counsel Opinion on Mystery Bundle Allocation',
    status: 'REQUIRED BEFORE PUBLIC LAUNCH',
    notes: 'Written legal sign-off under Indian Consumer Protection Act 2019 & E-Commerce Rules 2020 before enabling ENABLE_MONETARY_CHECKOUT.',
  },
  {
    id: 'chk-04',
    category: 'Payments & Logistics',
    title: 'RBI-Authorized Payment Aggregator Merchant Onboarding (Razorpay / Cashfree)',
    status: 'REQUIRED BEFORE PUBLIC LAUNCH',
    notes: 'Merchant category approval for physical mystery bundles required before switching PAYMENT_PROVIDER from disabled/test_simulator.',
  },
  {
    id: 'chk-05',
    category: 'Operations & QA',
    title: 'Server-Side Merchandise Value Validation (>= INR 1,999)',
    status: 'CONFIGURED IN CODEBASE',
    notes: 'Enforced in database constraints and server-side packing validation engine (validateBoxConfigurationValue).',
  },
  {
    id: 'chk-06',
    category: 'Operations & QA',
    title: 'Designated Grievance Officer Name & Contact Routing',
    status: 'REQUIRED BEFORE PUBLIC LAUNCH',
    notes: 'Grievance portal route (/grievance) and 48-hour acknowledgment SLA workflow implemented; insert named officer details before launch.',
  },
];
