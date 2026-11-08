import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Crown,
  Clock,
} from 'lucide-react';
import { useMystixStore } from '../../store/useMystixStore';
import { MystixProduct, HINDI_UI_DICTIONARY } from '../../data/mystixCatalogData';
import { NeonButton } from '../ui/MystixPrimitives';
import { MysticChest3D } from '../chest/MysticChest3D';
import {
  FloatingHologramProduct,
  HologramProductKind,
} from './FloatingHologramProduct';

export const Hero3DScene: React.FC = () => {
  const navigate = useNavigate();
  const locale = useMystixStore((s) => s.locale);
  const reducedMotion = useMystixStore((s) => s.reducedMotion);
  const products = useMystixStore((s) => s.products);
  const setSelectedProductModal = useMystixStore((s) => s.setSelectedProductModal);
  const trackEvent = useMystixStore((s) => s.trackEvent);

  const [isChestOpen] = useState(false);
  const [mouseNorm, setMouseNorm] = useState({ x: 0, y: 0 });
  // 14 days, 6 hours, 5 minutes, 59 seconds remaining — ticks every second
  const [remainingSeconds, setRemainingSeconds] = useState(
    14 * 86400 + 6 * 3600 + 5 * 60 + 59
  );

  useEffect(() => {
    const countdownInterval = setInterval(() => {
      setRemainingSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(countdownInterval);
  }, []);

  const daysLeft = Math.floor(remainingSeconds / 86400);
  const hoursLeft = Math.floor((remainingSeconds % 86400) / 3600);
  const minutesLeft = Math.floor((remainingSeconds % 3600) / 60);
  const secondsLeft = remainingSeconds % 60;

  // Six Standalone Floating 3D Products Surrounding the Golden Chest
  // 1. iPhone 16, 2. Apple Watch SE, 3. PlayStation 5, 4. Earbuds, 5. Mechanical Keyboard, 6. Headphone
  const floatingHologramProducts: {
    product: MystixProduct;
    src: string;
    name: string;
    info: string;
    productKind: HologramProductKind;
    position: string;
    desktopSize: number;
    ringScale: number;
    ringRotation: number;
    floatDuration: number;
    floatDelay: number;
    hideOnMobile?: boolean;
  }[] = [
    // 1. LEFT — TOP: iPhone 16
    {
      product: {
        ...(products[0] || {}),
        id: 'hero-3d-iphone-16',
        sku: 'MX-HERO-IP16',
        name: 'iPhone 16',
        slug: 'iphone-16',
        brand: 'Apple',
        model: 'iPhone 16 (128GB)',
        variant: 'Titanium / A18 Bionic Chip',
        category: 'Smartphones',
        productType: 'Flagship Smartphone',
        shortDescription: '6.1-inch Super Retina XDR OLED display, A18 Bionic chip, 48MP Fusion camera system, and Dynamic Island.',
        condition: 'NEW_SEALED',
        images: ['/assets/mystix/products/iphone-16.jpg'],
        svgIllustrationType: 'smartphone',
        referenceSellingPriceInr: 79900,
        mrpDisclosedForReference: 79900,
        inclusionStatus: 'INCLUDED_CORE',
        specifications: [
          { label: 'Display', value: '6.1" Super Retina XDR OLED' },
          { label: 'Processor', value: 'Apple A18 Bionic Chip' },
          { label: 'Camera', value: '48MP Fusion + 12MP Ultra Wide' },
          { label: 'Storage', value: '128GB NVMe' },
        ],
      },
      src: '/assets/mystix/products/iphone-16.jpg',
      name: 'iPhone 16',
      info: 'A18 Bionic • Super Retina XDR OLED',
      productKind: 'iphone16',
      position: 'top-[2%] left-[1%] sm:left-[4%] lg:top-[5%] lg:left-[6%] xl:left-[10%]',
      desktopSize: 128,
      ringScale: 1.32,
      ringRotation: -16,
      floatDuration: 4.9,
      floatDelay: 0,
    },
    // 2. LEFT — MIDDLE: Apple Watch SE
    {
      product: {
        ...(products[1] || products[0] || {}),
        id: 'hero-3d-apple-watch-se',
        sku: 'MX-HERO-AWSE',
        name: 'Apple Watch SE',
        slug: 'apple-watch-se',
        brand: 'Apple',
        model: 'Apple Watch SE (2nd Gen)',
        variant: 'Midnight Aluminum Case / 44mm GPS',
        category: 'Smartwatches',
        productType: 'Smartwatch',
        shortDescription: 'Retina LTPO OLED display, S8 SiP dual-core processor, Crash Detection, and 50m water resistance.',
        condition: 'NEW_SEALED',
        images: ['/assets/mystix/products/apple-watch-se.jpg'],
        svgIllustrationType: 'smartwatch',
        referenceSellingPriceInr: 24900,
        mrpDisclosedForReference: 24900,
        inclusionStatus: 'INCLUDED_CORE',
        specifications: [
          { label: 'Display', value: 'Retina LTPO OLED (1000 nits)' },
          { label: 'Chip', value: 'S8 SiP 64-bit Dual-Core' },
          { label: 'Water Resistance', value: '50 Meters Swimproof' },
          { label: 'Sensors', value: 'Optical Heart Sensor + Crash Detect' },
        ],
      },
      src: '/assets/mystix/products/apple-watch-se.jpg',
      name: 'Apple Watch SE',
      info: 'Retina LTPO OLED • 50m Swimproof',
      productKind: 'applewatch',
      position: 'top-[35%] left-[0%] sm:left-[1%] lg:top-[37%] lg:left-[3%] xl:left-[6%]',
      desktopSize: 118,
      ringScale: 1.3,
      ringRotation: -13,
      floatDuration: 5.7,
      floatDelay: 0.85,
    },
    // 3. LEFT — BOTTOM: PlayStation 5
    {
      product: {
        ...(products[0] || {}),
        id: 'hero-3d-ps5',
        sku: 'MX-HERO-PS5',
        name: 'PlayStation 5',
        slug: 'playstation-5',
        brand: 'Sony Interactive',
        model: 'PS5 Slim Console + DualSense',
        variant: '1TB Ultra-High Speed SSD / 4K 120Hz',
        category: 'Gaming',
        productType: 'Gaming Console',
        shortDescription: 'Custom RDNA 2 ray-tracing GPU, 1TB ultra-high-speed SSD, 3D Tempest AudioTech, and DualSense haptic controller.',
        condition: 'NEW_SEALED',
        images: ['/assets/mystix/products/playstation-5.jpg'],
        svgIllustrationType: 'console',
        referenceSellingPriceInr: 54990,
        mrpDisclosedForReference: 54990,
        inclusionStatus: 'INCLUDED_CORE',
        specifications: [
          { label: 'Resolution', value: '4K @ 120Hz + Ray Tracing' },
          { label: 'Storage', value: '1TB Custom NVMe SSD' },
          { label: 'Controller', value: 'DualSense Wireless Included' },
          { label: 'Audio', value: 'Tempest 3D AudioTech' },
        ],
      },
      src: '/assets/mystix/products/playstation-5.jpg',
      name: 'PlayStation 5',
      info: '4K 120Hz Ray-Tracing • 1TB NVMe SSD',
      productKind: 'ps5',
      position: 'bottom-[14%] left-[2%] sm:left-[4%] lg:top-[67%] lg:bottom-auto lg:left-[7%] xl:left-[11%]',
      desktopSize: 124,
      ringScale: 1.34,
      ringRotation: -18,
      floatDuration: 6.3,
      floatDelay: 1.65,
      hideOnMobile: true,
    },
    // 4. RIGHT — TOP: Earbuds
    {
      product: {
        ...(products[2] || products[0] || {}),
        id: 'hero-3d-earbuds',
        sku: 'MX-HERO-TWS',
        name: 'Earbuds',
        slug: 'wireless-anc-earbuds',
        brand: 'Auralix Acoustics',
        model: 'NP-ANC42 Pro',
        variant: '42dB Hybrid ANC + 38Hr Playback',
        category: 'Audio',
        productType: 'True Wireless Earbuds',
        shortDescription: '42dB Hybrid Active Noise Cancellation, 12.4mm titanium drivers, and 45ms ultra-low gaming latency.',
        condition: 'NEW_SEALED',
        images: ['/assets/mystix/products/earbuds.jpg'],
        svgIllustrationType: 'earbuds',
        referenceSellingPriceInr: 2499,
        mrpDisclosedForReference: 3999,
        inclusionStatus: 'INCLUDED_CORE',
        specifications: [
          { label: 'Noise Control', value: '42dB Hybrid Active ANC' },
          { label: 'Drivers', value: '12.4mm Titanium Dynamic' },
          { label: 'Battery Life', value: '38 Hours Total with Case' },
          { label: 'Latency', value: '45ms Gaming Mode' },
        ],
      },
      src: '/assets/mystix/products/earbuds.jpg',
      name: 'Earbuds',
      info: '42dB Hybrid ANC • 38Hr Playback',
      productKind: 'earbuds',
      position: 'top-[2%] right-[1%] sm:right-[4%] lg:top-[5%] lg:right-[6%] xl:right-[10%]',
      desktopSize: 118,
      ringScale: 1.32,
      ringRotation: 16,
      floatDuration: 5.3,
      floatDelay: 0.45,
    },
    // 5. RIGHT — MIDDLE: Mechanical Keyboard
    {
      product: {
        ...(products[0] || {}),
        id: 'hero-3d-mechanical-keyboard',
        sku: 'MX-HERO-KB',
        name: 'Mechanical Keyboard',
        slug: 'rgb-mechanical-gaming-keyboard',
        brand: 'KronoGear Labs',
        model: 'KG-65 Gasket Pro',
        variant: 'Hot-Swappable Linear Switches / Per-Key RGB',
        category: 'Gaming',
        productType: 'Mechanical Keyboard',
        shortDescription: 'Gasket-mounted 65% wireless mechanical keyboard with pre-lubed linear switches, PBT keycaps, and tri-mode connectivity.',
        condition: 'NEW_SEALED',
        images: ['/assets/mystix/products/mechanical-keyboard.jpg'],
        svgIllustrationType: 'keypad',
        referenceSellingPriceInr: 4499,
        mrpDisclosedForReference: 6999,
        inclusionStatus: 'INCLUDED_CORE',
        specifications: [
          { label: 'Switches', value: 'Hot-Swap Pre-Lubed Linear' },
          { label: 'Keycaps', value: 'Double-Shot PBT Profile' },
          { label: 'Connectivity', value: '2.4GHz + BT 5.3 + USB-C' },
          { label: 'Lighting', value: '16.8M Per-Key South-Facing RGB' },
        ],
      },
      src: '/assets/mystix/products/mechanical-keyboard.jpg',
      name: 'Mechanical Keyboard',
      info: 'Hot-Swap Linear Switches • Per-Key RGB',
      productKind: 'keyboard',
      position: 'top-[35%] right-[0%] sm:right-[1%] lg:top-[37%] lg:right-[3%] xl:right-[6%]',
      desktopSize: 124,
      ringScale: 1.3,
      ringRotation: 14,
      floatDuration: 6.1,
      floatDelay: 1.3,
    },
    // 6. RIGHT — BOTTOM: Headphone
    {
      product: {
        ...(products[4] || products[0] || {}),
        id: 'hero-3d-headphone',
        sku: 'MX-HERO-HDS',
        name: 'Headphone',
        slug: 'wireless-studio-gaming-headphone',
        brand: 'Auralix Acoustics',
        model: 'HW-710 Studio Pro',
        variant: '50mm Neodymium Drivers / 7.1 Spatial Audio',
        category: 'Gaming',
        productType: 'Wireless Gaming Headphone',
        shortDescription: 'Custom-tuned 50mm dual-chamber drivers, memory-foam cooling gel earcups, and spatial 7.1 surround sound.',
        condition: 'NEW_SEALED',
        images: ['/assets/mystix/products/headphone.jpg'],
        svgIllustrationType: 'headset',
        referenceSellingPriceInr: 2999,
        mrpDisclosedForReference: 4999,
        inclusionStatus: 'INCLUDED_CORE',
        specifications: [
          { label: 'Drivers', value: '50mm Dual-Chamber Neodymium' },
          { label: 'Audio', value: '7.1 Spatial Surround DSP' },
          { label: 'Cushions', value: 'Cooling-Gel Memory Foam' },
          { label: 'Connectivity', value: '2.4GHz Wireless + Bluetooth 5.3' },
        ],
      },
      src: '/assets/mystix/products/headphone.jpg',
      name: 'Headphone',
      info: '50mm Dual-Chamber • 7.1 Spatial Audio',
      productKind: 'headphone',
      position: 'bottom-[14%] right-[2%] sm:right-[4%] lg:top-[67%] lg:bottom-auto lg:right-[7%] xl:right-[11%]',
      desktopSize: 124,
      ringScale: 1.34,
      ringRotation: 18,
      floatDuration: 4.7,
      floatDelay: 2.15,
      hideOnMobile: true,
    },
  ];

  // Mobile subsets: 2 above the chest, 2 below the chest (never overlapping or covering the chest)
  const mobileTopProducts = [floatingHologramProducts[0], floatingHologramProducts[1]];
  const mobileBottomProducts = [floatingHologramProducts[2], floatingHologramProducts[4]];

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setMouseNorm({ x, y });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      aria-label="MYSTIX Cinematic 3D Tech Mystery Box Hero"
      className="relative min-h-[94vh] pt-4 pb-20 sm:py-12 overflow-hidden flex flex-col justify-between bg-[#080A12]"
    >
      {/* LAYER 1 & 2: Deep Cosmic Gradient + Perspective Grid Floor with Smooth Bottom Fade-Out */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, #080A12 0%, #120829 45%, #0D051F 76%, #06020E 100%)',
        }}
      />
      <div
        className="absolute inset-0 mystix-grid-bg opacity-55 pointer-events-none"
        style={{
          maskImage: 'linear-gradient(180deg, black 0%, black 62%, transparent 96%)',
          WebkitMaskImage: 'linear-gradient(180deg, black 0%, black 62%, transparent 96%)',
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-[46%] mystix-perspective-floor pointer-events-none"
        style={{
          maskImage:
            'radial-gradient(ellipse at 50% 22%, black 15%, rgba(0,0,0,0.45) 52%, transparent 82%)',
          WebkitMaskImage:
            'radial-gradient(ellipse at 50% 22%, black 15%, rgba(0,0,0,0.45) 52%, transparent 82%)',
        }}
      />

      {/* Central Vertical Purple Energy Beam (Fades out smoothly before the bottom edge) */}
      <div
        className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-28 sm:w-44 pointer-events-none opacity-65"
        style={{
          background:
            'linear-gradient(180deg, rgba(229,77,255,0.34) 0%, rgba(189,37,255,0.14) 40%, rgba(229,77,255,0.42) 68%, rgba(19,207,255,0.12) 84%, rgba(6,2,14,0) 100%)',
          filter: 'blur(26px)',
        }}
      />

      {/* Cursor-Responsive Atmospheric Spotlight */}
      <div
        className="absolute inset-0 pointer-events-none transition-transform duration-500"
        style={{
          background: `radial-gradient(circle at ${50 + mouseNorm.x * 10}% ${
            45 + mouseNorm.y * 8
          }%, rgba(189, 37, 255, 0.24) 0%, rgba(19, 207, 255, 0.1) 38%, rgba(8, 10, 18, 0) 72%)`,
        }}
      />

      {/* BOTTOM GRADIENT FADE-OUT OVERLAY: Smoothly dissolves hero backdrop into #06020E at the bottom */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-44 sm:h-64 pointer-events-none z-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(6, 2, 14, 0) 0%, rgba(6, 2, 14, 0.38) 38%, rgba(6, 2, 14, 0.82) 74%, #06020E 100%)',
        }}
      />

      <div className="relative z-20 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 w-full">
        {/* UPPER HERO: Headline & Supporting Copy */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-[#171628]/95 border border-[#D58B50]/60 text-[10px] sm:text-xs font-mono uppercase tracking-[0.16em] text-[#F5B96D] mb-2 sm:mb-3 shadow-neon-violet">
            <Crown className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#F5B96D]" />
            <span>FIRST DROP / 500 BOXES</span>
          </div>

          <h1 className="font-display text-2xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#F3E8FF] to-[#F5B96D] leading-[1.08] drop-shadow-[0_4px_28px_rgba(189,37,255,0.45)]">
            {HINDI_UI_DICTIONARY.heroHeadline[locale]}
          </h1>

          <p className="mt-1.5 sm:mt-2.5 text-[11px] sm:text-base lg:text-lg text-[#A6AEC8] max-w-2xl mx-auto leading-relaxed px-2 line-clamp-2 sm:line-clamp-none">
            {HINDI_UI_DICTIONARY.heroSubtext[locale]}
          </p>

          {/* Live Ticking Countdown Timer (Minimal on mobile, expanded on desktop) */}
          <div className="mt-2 sm:mt-4 inline-flex items-center justify-center gap-1.5 sm:gap-2.5 px-2.5 sm:px-4 py-1 sm:py-2 rounded-full sm:rounded-2xl bg-[#120826]/90 border border-[#D58B50]/45 shadow-[0_0_18px_rgba(213,139,80,0.16)] text-[11px] sm:text-xs font-mono">
            <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#FFD54F] animate-pulse shrink-0" />
            <span className="text-[#F5B96D] uppercase tracking-wider text-[10px] sm:text-xs">
              <span className="hidden sm:inline">DROP CLOSES IN:</span>
              <span className="sm:hidden font-semibold">ENDS:</span>
            </span>
            <div className="flex items-center gap-1 sm:gap-1.5 font-mono text-[11px] sm:text-sm font-bold">
              <span className="text-[#FFE494] sm:px-2 sm:py-0.5 sm:rounded-md sm:bg-[#1D1036] sm:border sm:border-[#F5B96D]/40">
                {String(daysLeft).padStart(2, '0')}d
              </span>
              <span className="text-[#F5B96D]/60">:</span>
              <span className="text-[#FFE494] sm:px-2 sm:py-0.5 sm:rounded-md sm:bg-[#1D1036] sm:border sm:border-[#F5B96D]/40">
                {String(hoursLeft).padStart(2, '0')}h
              </span>
              <span className="text-[#F5B96D]/60">:</span>
              <span className="text-[#FFE494] sm:px-2 sm:py-0.5 sm:rounded-md sm:bg-[#1D1036] sm:border sm:border-[#F5B96D]/40">
                {String(minutesLeft).padStart(2, '0')}m
              </span>
              <span className="text-[#F5B96D]/60">:</span>
              <span className="text-[#13CFFF] sm:px-2 sm:py-0.5 sm:rounded-md sm:bg-[#1D1036] sm:border sm:border-[#13CFFF]/45 min-w-[22px] sm:min-w-[38px] text-center">
                {String(secondsLeft).padStart(2, '0')}s
              </span>
              <span className="text-[10px] sm:text-xs uppercase tracking-wider text-[#A6AEC8] ml-0.5">
                LEFT
              </span>
            </div>
          </div>
        </div>

        {/* =====================================================================
            MIDDLE HERO: REAL-TIME 3D <MysticChest3D /> + HOLOGRAPHIC PRODUCT ARC
           ===================================================================== */}
        <div className="relative mt-2 lg:mt-4 sm:min-h-[540px] lg:min-h-[590px] flex flex-col items-center justify-center">
            {/* STANDALONE FLOATING 3D PRODUCTS AROUND THE CHEST (Tablet & Desktop only — hidden on mobile) */}
            <div className="w-full">
              {floatingHologramProducts.map((item) => (
                <FloatingHologramProduct
                  key={item.productKind}
                  src={item.src}
                  alt={item.name}
                  name={item.name}
                  info={item.info}
                  productKind={item.productKind}
                  position={item.position}
                  size={{ desktop: item.desktopSize }}
                  ringScale={item.ringScale}
                  ringRotation={item.ringRotation}
                  floatDuration={item.floatDuration}
                  floatDelay={item.floatDelay}
                  glowIntensity={1.08}
                  reducedMotion={reducedMotion}
                  hideOnMobile
                  onClick={() => setSelectedProductModal(item.product)}
                />
              ))}
            </div>

            {/* MOBILE ONLY: Two Products Side-by-Side ABOVE the Chest with Generous Left-Right Gap */}
            <div className="sm:hidden w-full flex items-center justify-between px-3 -mb-16 relative z-30 pointer-events-none">
              {mobileTopProducts.map((item) => (
                <div key={`m-top-${item.productKind}`} className="pointer-events-auto">
                  <FloatingHologramProduct
                    layout="inline"
                    src={item.src}
                    alt={item.name}
                    name={item.name}
                    info={item.info}
                    productKind={item.productKind}
                    position=""
                    size={{ desktop: item.desktopSize }}
                    ringScale={item.ringScale}
                    ringRotation={item.ringRotation}
                    floatDuration={item.floatDuration}
                    floatDelay={item.floatDelay}
                    glowIntensity={1.08}
                    reducedMotion={reducedMotion}
                    onClick={() => setSelectedProductModal(item.product)}
                  />
                </div>
              ))}
            </div>

            {/* CENTRAL REAL-TIME 3D ASSET: <MysticChest3D /> + FLOATING AIR SHADOW */}
            <div className="relative z-20 w-full max-w-[680px]">
              {/* Contained Floating Contact Shadow Directly Beneath the Chest Hull (Does Not Bleed Into Lower Card) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 sm:bottom-12 left-1/2 -translate-x-1/2 w-[230px] sm:w-[320px] lg:w-[360px] h-[34px] sm:h-[42px] rounded-full blur-xl opacity-90"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(2, 2, 7, 0.95) 0%, rgba(8, 6, 18, 0.78) 45%, rgba(212, 175, 55, 0.22) 76%, rgba(0, 0, 0, 0) 100%)',
                }}
              />
              <MysticChest3D
                autoRotate={!reducedMotion}
                floating={!reducedMotion}
                glowIntensity={1.05}
                particleIntensity={reducedMotion ? 0.15 : 1.0}
                interactive={!reducedMotion}
                isOpen={isChestOpen}
                onOpenComplete={() =>
                  trackEvent('explore_box_click', '/', { source: 'mystic_chest_3d_open' })
                }
                onCloseComplete={() =>
                  trackEvent('explore_box_click', '/', { source: 'mystic_chest_3d_close' })
                }
                showGroundHalo
                showControls
              />
            </div>

            {/* MOBILE ONLY: Two Products Side-by-Side BELOW the Chest with Generous Left-Right Gap */}
            <div className="sm:hidden w-full flex items-center justify-between px-3 -mt-2 pb-1 relative z-30">
              {mobileBottomProducts.map((item) => (
                <FloatingHologramProduct
                  key={`m-bottom-${item.productKind}`}
                  layout="inline"
                  src={item.src}
                  alt={item.name}
                  name={item.name}
                  info={item.info}
                  productKind={item.productKind}
                  position=""
                  size={{ desktop: item.desktopSize }}
                  ringScale={item.ringScale}
                  ringRotation={item.ringRotation}
                  floatDuration={item.floatDuration}
                  floatDelay={item.floatDelay}
                  glowIntensity={1.08}
                  reducedMotion={reducedMotion}
                  onClick={() => setSelectedProductModal(item.product)}
                />
              ))}
            </div>
        </div>

        {/* LOWER HERO: Minimal, Sleek Offer Box with Infinite Glowing Running Edge & Single CTA */}
        <div className="relative z-30 mt-2 max-w-xl mx-auto text-center px-2">
          <div className="mystix-running-edge-box">
            <div className="mystix-running-edge-inner px-5 py-6 sm:px-8 sm:py-7 flex flex-col items-center">
              {/* Limited 500 Mystery Boxes Scarcity Pill */}
              <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#160B2E] border border-[#F5B96D]/70 text-[11px] sm:text-xs font-mono font-bold tracking-wider uppercase text-[#FFE494] mb-3.5">
                <span>✦ DROP 001 • ONLY 500 MYSTERY BOXES ✦</span>
              </div>

              {/* Primary Headline */}
              <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-wide uppercase text-[#F7F8FC] leading-tight">
                ANYTHING COULD BE INSIDE.
              </h2>

              {/* Secondary Subheadline */}
              <p className="mt-1 font-mono text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase text-[#A6AEC8]">
                ONE BOX. ENDLESS POSSIBILITIES.
              </p>

              {/* Price */}
              <div className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#D58B50] via-[#FFD54F] to-[#FFE494] drop-shadow-[0_2px_14px_rgba(255,213,79,0.35)]">
                ₹1,999
              </div>

              {/* Subtle Neon Guarantee Line */}
              <div className="mt-2 mb-5 inline-flex items-center gap-1.5 text-xs text-[#13CFFF]/85 font-medium drop-shadow-[0_0_8px_rgba(19,207,255,0.32)]">
                <span>🛡️ Guaranteed ₹1,999+ in merchandise value with every box.</span>
              </div>

              {/* Single Primary CTA */}
              <NeonButton
                variant="primary"
                size="lg"
                className="w-full sm:w-auto min-w-[250px] shadow-[0_0_30px_rgba(189,37,255,0.45)]"
                onClick={() => {
                  trackEvent('explore_box_click', '/', { source: 'hero_unlock_mystery_cta' });
                  navigate('/boxes/tech-mystery-box');
                }}
                icon={<ArrowRight className="w-4 h-4" />}
              >
                UNLOCK THE MYSTERY
              </NeonButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
