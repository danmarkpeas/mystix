import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ShieldCheck,
  Lock,
  CheckCircle2,
  AlertTriangle,
  Truck,
  Sparkles,
  FileCheck,
} from 'lucide-react';
import { useMystixStore, MystixOrder } from '../store/useMystixStore';
import { checkPinCodeServiceability } from '../server/adapters';
import {
  EmptyState,
  GlowingCard,
  GuaranteeCard,
  NeonButton,
  SectionHeader,
  StockIndicator,
} from '../components/ui/MystixPrimitives';

export const CartPage: React.FC = () => {
  const navigate = useNavigate();
  const edition = useMystixStore((s) => s.edition);
  const cartQuantity = useMystixStore((s) => s.cartQuantity);
  const updateCartQuantity = useMystixStore((s) => s.updateCartQuantity);

  if (cartQuantity <= 0) {
    return (
      <div className="py-16 max-w-5xl mx-auto px-4">
        <EmptyState
          title="Your MYSTIX Cart Is Currently Empty"
          description="Add The Tech Mystery Box (Drop 001 — ₹1,999) backed by our verified >= ₹1,999 retail merchandise value guarantee. Zero forced add-ons or hidden fees."
          actionLabel="EXPLORE THE TECH MYSTERY BOX"
          actionTo="/boxes/tech-mystery-box"
        />
      </div>
    );
  }

  const subtotal = edition.priceInr * cartQuantity;
  const taxableValue = edition.baseTaxableInr * cartQuantity;
  const gstAmount = edition.gstAmountInr * cartQuantity;
  const shippingFee = edition.standardShippingInr;
  const finalTotal = subtotal + shippingFee;

  return (
    <div className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <SectionHeader
        eyebrow="TRANSPARENT CART & FEE BREAKDOWN"
        title="YOUR SHOPPING CART"
        subtitle="Review your physical box quantity, stock limits, GST breakdown, and pan-India shipping before proceeding to checkout."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-5">
          <GlowingCard interactive={false} className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[rgba(160,170,210,0.16)]">
              <div>
                <span className="font-mono text-xs text-[#33D9FF] uppercase">
                  {edition.code} • COLLECTOR EDITION (#001–#500)
                </span>
                <h2 className="font-display text-2xl font-bold text-[#F7F8FC] mt-0.5">
                  {edition.name}
                </h2>
                <p className="text-xs text-[#A6AEC8] mt-1">
                  2 Pre-Audited Hardware Items • Condition: NEW_SEALED • Guaranteed Value &gt;= ₹1,999/box
                </p>
              </div>
              <div className="font-display text-2xl font-extrabold text-[#33D9FF]">
                ₹{subtotal.toLocaleString('en-IN')}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[#A6AEC8]">QUANTITY:</span>
                <div className="inline-flex items-center gap-2 bg-[#080A12] border border-[rgba(160,170,210,0.22)] rounded-xl p-1">
                  <button
                    type="button"
                    onClick={() => updateCartQuantity(cartQuantity - 1)}
                    aria-label="Decrease cart quantity"
                    className="p-2 rounded-lg hover:bg-[#171B2C] text-[#F7F8FC]"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 font-mono text-sm font-bold text-[#33D9FF]">
                    {cartQuantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateCartQuantity(cartQuantity + 1)}
                    disabled={cartQuantity >= edition.maxPerOrder}
                    aria-label="Increase cart quantity"
                    className="p-2 rounded-lg hover:bg-[#171B2C] text-[#F7F8FC] disabled:opacity-40"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
                <span className="font-mono text-[11px] text-[#A6AEC8]">
                  (Max {edition.maxPerOrder} boxes per order)
                </span>
              </div>

              <button
                type="button"
                onClick={() => updateCartQuantity(0)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FF4DD8]/15 border border-[#FF4DD8]/40 text-xs font-mono text-[#FF4DD8] hover:bg-[#FF4DD8]/25"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>REMOVE</span>
              </button>
            </div>
          </GlowingCard>

          <StockIndicator />
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-5 mystix-panel rounded-2xl p-6 space-y-5 border border-[#8656FF]/45">
          <h3 className="font-display text-lg font-bold text-[#F7F8FC] uppercase tracking-wider">
            Order Summary (INR)
          </h3>

          <div className="space-y-2.5 text-xs border-b border-[rgba(160,170,210,0.16)] pb-4">
            <div className="flex justify-between text-[#A6AEC8]">
              <span>Base Merchandise Value ({cartQuantity}x)</span>
              <span className="font-mono">₹{taxableValue.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-[#A6AEC8]">
              <span>Integrated GST (18% Included)</span>
              <span className="font-mono">₹{gstAmount.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-[#F7F8FC] font-semibold pt-1">
              <span>Merchandise Subtotal</span>
              <span className="font-mono">₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-[#A6AEC8]">
              <span>Standard Pan-India Tracked Shipping</span>
              <span className="font-mono">₹{shippingFee.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-[#42E8AB]">
              <span>Platform / Handling Surcharges</span>
              <span className="font-mono">₹0 (None)</span>
            </div>
          </div>

          <div className="flex justify-between items-baseline">
            <span className="font-display text-base font-bold text-[#F7F8FC]">
              Final Payable Total
            </span>
            <span className="font-display text-2xl font-extrabold text-[#33D9FF]">
              ₹{finalTotal.toLocaleString('en-IN')}
            </span>
          </div>

          <div className="rounded-xl bg-[#42E8AB]/10 border border-[#42E8AB]/35 p-3.5 text-xs text-[#A6AEC8] flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#42E8AB] shrink-0 mt-0.5" />
            <div>
              Guaranteed Minimum Retail Merchandise Value:{' '}
              <strong className="text-[#42E8AB]">
                ₹{(edition.guaranteedMinValueInr * cartQuantity).toLocaleString('en-IN')}
              </strong>
            </div>
          </div>

          <NeonButton
            variant="primary"
            size="lg"
            className="w-full"
            onClick={() => navigate('/checkout')}
          >
            PROCEED TO CHECKOUT →
          </NeonButton>

          <Link
            to="/boxes/tech-mystery-box"
            className="block text-center text-xs font-mono text-[#A6AEC8] hover:text-white"
          >
            ← Continue Reviewing Box Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export const CheckoutPage: React.FC = () => {
  const edition = useMystixStore((s) => s.edition);
  const cartQuantity = useMystixStore((s) => s.cartQuantity);
  const currentUser = useMystixStore((s) => s.currentUser);
  const addresses = useMystixStore((s) => s.addresses);
  const reservationExpiresAt = useMystixStore((s) => s.reservationExpiresAt);
  const reserveInventoryForCheckout = useMystixStore((s) => s.reserveInventoryForCheckout);
  const releaseCheckoutReservation = useMystixStore((s) => s.releaseCheckoutReservation);
  const placeTestDemoOrder = useMystixStore((s) => s.placeTestDemoOrder);
  const joinWaitlist = useMystixStore((s) => s.joinWaitlist);

  const defaultAddr = addresses[0];

  const [fullName, setFullName] = useState(currentUser?.fullName || defaultAddr?.fullName || 'Arjun Sharma');
  const [email, setEmail] = useState(currentUser?.email || defaultAddr?.email || 'arjun.sharma@example.in');
  const [phone, setPhone] = useState(defaultAddr?.phone || '9876543210');
  const [line1, setLine1] = useState(defaultAddr?.line1 || 'Flat 402, Cyberia Residency, 100 Feet Road');
  const [line2, setLine2] = useState(defaultAddr?.line2 || 'Indiranagar');
  const [landmark, setLandmark] = useState(defaultAddr?.landmark || 'Near Metro Station');
  const [city, setCity] = useState(defaultAddr?.city || 'Bengaluru');
  const [stateName, setStateName] = useState(defaultAddr?.state || 'Karnataka');
  const [pinCode, setPinCode] = useState(defaultAddr?.pinCode || '560038');
  const [billingSame, setBillingSame] = useState(true);
  const [deliveryInstructions, setDeliveryInstructions] = useState(
    defaultAddr?.deliveryInstructions || ''
  );

  const [ackGuarantee, setAckGuarantee] = useState(false);
  const [ackAssortment, setAckAssortment] = useState(false);
  const [ackRefunds, setAckRefunds] = useState(false);

  const [simulatedOutcome, setSimulatedOutcome] = useState<'SUCCESS' | 'FAILURE' | 'CANCELLED'>(
    'SUCCESS'
  );
  const [idempotencyKey, setIdempotencyKey] = useState(() => `idem-${Date.now()}`);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [completedOrder, setCompletedOrder] = useState<MystixOrder | null>(null);
  const [waitlistToast, setWaitlistToast] = useState<string | null>(null);

  useEffect(() => {
    if (cartQuantity > 0 && !reservationExpiresAt && !completedOrder) {
      reserveInventoryForCheckout();
    }
  }, []);

  const pinServiceability = checkPinCodeServiceability(pinCode);
  const effectiveQty = Math.max(1, cartQuantity);
  const subtotal = edition.priceInr * effectiveQty;
  const taxableValue = edition.baseTaxableInr * effectiveQty;
  const gstAmount = edition.gstAmountInr * effectiveQty;
  const shippingFee = edition.standardShippingInr;
  const finalTotal = subtotal + shippingFee;

  const handleSimulatedSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutError(null);

    const res = placeTestDemoOrder({
      fullName,
      email,
      phone,
      line1,
      line2,
      landmark,
      city,
      state: stateName,
      pinCode,
      deliveryInstructions,
      quantity: effectiveQty,
      acknowledgedGuarantee: ackGuarantee,
      acknowledgedAssortment: ackAssortment,
      acknowledgedRefundRules: ackRefunds,
      simulatedOutcome,
      idempotencyKey,
    });

    if (!res.ok) {
      setCheckoutError(res.message);
      setIdempotencyKey(`idem-${Date.now()}`);
      return;
    }

    if (res.order) {
      setCompletedOrder(res.order);
    }
  };

  if (completedOrder) {
    return (
      <div className="py-12 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="mystix-panel rounded-2xl p-6 sm:p-10 border border-[#42E8AB]/60 shadow-neon-green space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full bg-[#42E8AB]/20 border border-[#42E8AB]/50 font-mono text-xs text-[#42E8AB] font-bold">
              TEST SIMULATOR ORDER CONFIRMED (₹0 REAL MONEY CHARGED)
            </span>
            <span className="font-mono text-xs text-[#33D9FF]">
              Order ID: {completedOrder.orderNumber}
            </span>
          </div>

          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#F7F8FC]">
            Simulated Order Placed Successfully!
          </h1>
          <p className="text-xs sm:text-sm text-[#A6AEC8] leading-relaxed">
            Your test-mode order has been recorded with idempotency key{' '}
            <code className="text-[#33D9FF]">{completedOrder.idempotencyKey}</code>. Below is your
            assigned physical box configuration and valuation audit snapshot.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.18)] p-4">
              <div className="font-mono text-[10px] text-[#A6AEC8]">COLLECTOR CARD</div>
              <div className="font-display text-xl font-bold text-[#33D9FF] mt-1">
                #{completedOrder.collectorCardNumber}
              </div>
            </div>
            <div className="rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.18)] p-4">
              <div className="font-mono text-[10px] text-[#A6AEC8]">ASSIGNED BOX CODE</div>
              <div className="font-mono text-sm font-bold text-[#F7F8FC] mt-1.5">
                {completedOrder.assignedBoxCode}
              </div>
            </div>
            <div className="rounded-xl bg-[#080A12] border border-[#42E8AB]/40 p-4">
              <div className="font-mono text-[10px] text-[#42E8AB]">VERIFIED BOX VALUE</div>
              <div className="font-display text-xl font-bold text-[#42E8AB] mt-1">
                ₹{completedOrder.verifiedBoxValueInr.toLocaleString('en-IN')}
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-[#111525] border border-[rgba(160,170,210,0.16)] p-4 text-xs font-mono text-[#A6AEC8] space-y-1">
            <div>Courier Partner: {completedOrder.courierName}</div>
            <div>Demo Tracking AWB: {completedOrder.trackingNumber}</div>
            <div>Estimated Delivery: {completedOrder.estimatedDeliveryDate}</div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link to={`/account/orders/${completedOrder.id}`}>
              <NeonButton variant="primary">VIEW ORDER & VALUATION CERTIFICATE</NeonButton>
            </Link>
            <Link to="/track-order">
              <NeonButton variant="secondary">TRACK THIS ORDER</NeonButton>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* MANDATORY MONETARY CHECKOUT DISABLED NOTICE (Section 16) */}
      <div className="rounded-2xl bg-gradient-to-r from-[#1A1333] via-[#171B2C] to-[#111525] border-2 border-[#8656FF]/60 p-5 sm:p-6 shadow-neon-violet">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <Lock className="w-6 h-6 text-[#33D9FF] shrink-0 mt-0.5" />
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-[#33D9FF] font-bold">
                SERVER FEATURE FLAG: MONETARY PAYMENTS DISABLED
              </div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#F7F8FC] mt-0.5">
                Purchases are not yet available. Join the launch waitlist.
              </h2>
              <p className="text-xs text-[#A6AEC8] mt-1 leading-relaxed max-w-3xl">
                Real-money payment capture is disabled behind a server-enforced feature flag until
                legal review and India payment aggregator onboarding are completed. For development
                and QA verification, use the <strong className="text-[#42E8AB]">TEST-ONLY CHECKOUT SIMULATOR</strong>{' '}
                below (no real-money collection, no card numbers requested).
              </p>
            </div>
          </div>

          <NeonButton
            variant="cyan"
            size="sm"
            onClick={() => {
              const res = joinWaitlist({
                fullName,
                email,
                phone,
                pinCode,
                interestedCategory: 'Checkout Waitlist',
                whatsappOptIn: false,
              });
              setWaitlistToast(res.message);
            }}
          >
            JOIN LAUNCH WAITLIST
          </NeonButton>
        </div>

        {waitlistToast && (
          <div className="mt-3 rounded-lg bg-[#42E8AB]/15 border border-[#42E8AB]/40 px-3 py-2 text-xs font-mono text-[#42E8AB]">
            {waitlistToast}
          </div>
        )}
      </div>

      {/* Inventory Reservation Banner */}
      {reservationExpiresAt && (
        <div className="rounded-xl bg-[#111525] border border-[#33D9FF]/40 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          <span className="text-[#33D9FF]">
            ✓ Temporary Inventory Reservation Active: {effectiveQty} unit(s) reserved until{' '}
            {new Date(reservationExpiresAt).toLocaleTimeString('en-IN')}
          </span>
          <button
            type="button"
            onClick={releaseCheckoutReservation}
            className="text-[#FF4DD8] underline"
          >
            Release Reservation Now
          </button>
        </div>
      )}

      <form onSubmit={handleSimulatedSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Shipping & Billing Address Fields */}
        <div className="lg:col-span-7 mystix-panel rounded-2xl p-6 sm:p-8 space-y-6">
          <h2 className="font-display text-xl font-bold text-[#F7F8FC] border-b border-[rgba(160,170,210,0.16)] pb-3">
            1. Customer & Pan-India Shipping Details
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
                Customer Full Name *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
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
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
                10-Digit Mobile Number (India) *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
                Address Line 1 (House / Flat / Building / Street) *
              </label>
              <input
                type="text"
                required
                value={line1}
                onChange={(e) => setLine1(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
                Address Line 2 (Area / Locality)
              </label>
              <input
                type="text"
                value={line2}
                onChange={(e) => setLine2(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
                Landmark (Optional)
              </label>
              <input
                type="text"
                value={landmark}
                onChange={(e) => setLandmark(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
                6-Digit PIN Code *
              </label>
              <input
                type="text"
                maxLength={6}
                required
                value={pinCode}
                onChange={(e) => setPinCode(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs font-mono text-[#F7F8FC]"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
                City *
              </label>
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
                State *
              </label>
              <input
                type="text"
                required
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
                Country
              </label>
              <input
                type="text"
                disabled
                value="India"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12]/60 border border-[rgba(160,170,210,0.14)] text-xs text-[#A6AEC8]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-mono text-[11px] text-[#A6AEC8] uppercase mb-1">
                Delivery Instructions (Optional)
              </label>
              <input
                type="text"
                value={deliveryInstructions}
                onChange={(e) => setDeliveryInstructions(e.target.value)}
                placeholder="e.g., Call before arrival / Leave at security gate"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.22)] text-xs text-[#F7F8FC]"
              />
            </div>
          </div>

          <label className="flex items-center gap-2.5 text-xs text-[#A6AEC8] cursor-pointer">
            <input
              type="checkbox"
              checked={billingSame}
              onChange={(e) => setBillingSame(e.target.checked)}
              className="accent-[#8656FF]"
            />
            <span>Billing address is the same as shipping address</span>
          </label>

          {/* Serviceability Status */}
          <div className="rounded-xl bg-[#080A12] border border-[rgba(160,170,210,0.16)] p-3.5 text-xs font-mono">
            {pinServiceability.serviceable ? (
              <span className="text-[#42E8AB]">
                ✓ PIN {pinCode} Serviceable ({pinServiceability.zone}) • Est. Delivery:{' '}
                {pinServiceability.estimatedDaysMin}–{pinServiceability.estimatedDaysMax} business
                days • Courier: {pinServiceability.courierPartner}
              </span>
            ) : (
              <span className="text-[#FF4DD8]">
                ✗ Invalid or unserviceable 6-digit Indian PIN code.
              </span>
            )}
          </div>
        </div>

        {/* Right: Order Summary, Policy Acknowledgments & Test Simulator Controls */}
        <div className="lg:col-span-5 space-y-6">
          <div className="mystix-panel rounded-2xl p-6 space-y-5 border border-[#8656FF]/45">
            <h2 className="font-display text-lg font-bold text-[#F7F8FC] uppercase tracking-wider">
              2. Order Summary & Mandatory Disclosures
            </h2>

            <div className="space-y-2 text-xs border-b border-[rgba(160,170,210,0.16)] pb-4">
              <div className="flex justify-between text-[#F7F8FC] font-medium">
                <span>
                  {edition.name} ({effectiveQty}x)
                </span>
                <span className="font-mono">₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-[#A6AEC8]">
                <span>Base Taxable Value</span>
                <span className="font-mono">₹{taxableValue.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-[#A6AEC8]">
                <span>18% Integrated GST (Included)</span>
                <span className="font-mono">₹{gstAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-[#A6AEC8]">
                <span>Standard Pan-India Shipping</span>
                <span className="font-mono">₹{shippingFee.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-base font-display font-extrabold text-[#33D9FF] pt-2 border-t border-[rgba(160,170,210,0.16)]">
                <span>Final Payable Total</span>
                <span>₹{finalTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Prominent Merchandise Guarantee */}
            <GuaranteeCard compact />

            {/* Mandatory Pre-Checkout Policy Acknowledgments */}
            <div className="space-y-3 text-xs text-[#A6AEC8]">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#33D9FF] font-semibold">
                Required Pre-Purchase Acknowledgments:
              </div>

              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={ackGuarantee}
                  onChange={(e) => setAckGuarantee(e.target.checked)}
                  className="mt-0.5 accent-[#8656FF]"
                />
                <span>
                  I understand each box is guaranteed to contain physical electronics with a
                  combined contemporaneous retail selling value of at least{' '}
                  <strong className="text-[#42E8AB]">₹1,999</strong> (excluding shipping), calculated
                  without using inflated MRP (<Link to="/guarantee" className="text-[#33D9FF] underline">Valuation Policy</Link>).
                </span>
              </label>

              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={ackAssortment}
                  onChange={(e) => setAckAssortment(e.target.checked)}
                  className="mt-0.5 accent-[#8656FF]"
                />
                <span>
                  I understand exact box contents vary across the published Drop 001 catalog and no
                  single specific SKU, smartphone, or console is guaranteed (<Link to="/rules" className="text-[#33D9FF] underline">Allocation Rules</Link>).
                </span>
              </label>

              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={ackRefunds}
                  onChange={(e) => setAckRefunds(e.target.checked)}
                  className="mt-0.5 accent-[#8656FF]"
                />
                <span>
                  I have read the <Link to="/returns-refunds" className="text-[#33D9FF] underline">Returns & Refunds Policy</Link> (7-day protection for DOA defects, transit damage, missing items, or valuation shortfall).
                </span>
              </label>
            </div>

            {/* TEST-ONLY SIMULATOR CONTROLS */}
            <div className="rounded-xl bg-[#080A12] border border-[#33D9FF]/45 p-4 space-y-3">
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#33D9FF] font-bold">
                DEVELOPMENT TEST-ONLY CHECKOUT SIMULATOR
              </div>
              <p className="text-[11px] text-[#A6AEC8]">
                Select a simulated payment gateway outcome to test order creation, webhook
                verification, or inventory release on failure:
              </p>
              <div className="grid grid-cols-3 gap-2">
                {(['SUCCESS', 'FAILURE', 'CANCELLED'] as const).map((outcome) => (
                  <button
                    key={outcome}
                    type="button"
                    onClick={() => setSimulatedOutcome(outcome)}
                    className={`py-2 px-2 rounded-lg font-mono text-[10px] font-bold border transition-all ${
                      simulatedOutcome === outcome
                        ? outcome === 'SUCCESS'
                          ? 'bg-[#42E8AB]/20 border-[#42E8AB] text-[#42E8AB]'
                          : 'bg-[#FF4DD8]/20 border-[#FF4DD8] text-[#FF4DD8]'
                        : 'bg-[#111525] border-[rgba(160,170,210,0.2)] text-[#A6AEC8]'
                    }`}
                  >
                    SIMULATE {outcome}
                  </button>
                ))}
              </div>
            </div>

            {checkoutError && (
              <div className="rounded-xl bg-[#FF4DD8]/15 border border-[#FF4DD8]/45 p-3.5 text-xs font-mono text-[#FF4DD8]">
                {checkoutError}
              </div>
            )}

            <NeonButton type="submit" variant="primary" size="lg" className="w-full">
              RUN SIMULATED TEST CHECKOUT (₹0 REAL MONEY)
            </NeonButton>
          </div>
        </div>
      </form>
    </div>
  );
};
