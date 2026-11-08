/**
 * MYSTIX — Global Application State & Isomorphic Domain Store (Zustand)
 * Manages Cart, Inventory Reservations, Auth & RBAC Roles, Orders, Shipments,
 * Packed Box Configurations (enforcing >= INR 1,999 validation), Waitlist,
 * Verified Reviews, Support Tickets, Audit Logs, and Consent-Aware Analytics.
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  INITIAL_BOX_EDITION,
  INITIAL_DEMO_PRODUCTS,
  INITIAL_PACKED_BOXES,
  MysteryBoxEdition,
  MystixProduct,
  PackedBoxConfiguration,
  PRELAUNCH_COMPLIANCE_CHECKLIST,
  PrelaunchComplianceItem,
} from '../data/mystixCatalogData';
import {
  PackingValidationItemInput,
  PackingValidationResult,
  validateBoxConfigurationValue,
} from '../server/validationSchemas';
import { checkPinCodeServiceability } from '../server/adapters';

export type UserRole =
  | 'CUSTOMER'
  | 'SUPERADMIN'
  | 'INVENTORY_MANAGER'
  | 'FULFILLMENT_STAFF'
  | 'CUSTOMER_SUPPORT'
  | 'MARKETING';

export interface MystixUser {
  id: string;
  email: string;
  phone: string;
  fullName: string;
  role: UserRole;
  preferredLocale: 'en' | 'hi';
  whatsappConsent: boolean;
  createdAt: string;
}

export interface SavedAddress {
  id: string;
  userId: string;
  label: string;
  fullName: string;
  email: string;
  phone: string;
  line1: string;
  line2?: string;
  landmark?: string;
  city: string;
  state: string;
  pinCode: string;
  country: 'India';
  deliveryInstructions?: string;
  isDefaultShipping: boolean;
}

export type OrderLifecycleStatus =
  | 'ORDER_PLACED'
  | 'PAYMENT_VERIFIED'
  | 'PROCESSING'
  | 'PACKED'
  | 'SHIPPED'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'RETURN_REQUESTED'
  | 'REFUND_PROCESSING'
  | 'REFUNDED'
  | 'CANCELLED';

export interface ShipmentScanEvent {
  timestamp: string;
  statusLabel: string;
  location: string;
  details: string;
}

export interface MystixOrder {
  id: string;
  orderNumber: string;
  idempotencyKey: string;
  userId: string;
  customerFullName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: SavedAddress;
  status: OrderLifecycleStatus;
  quantity: number;
  unitPriceInr: number;
  baseTaxableInr: number;
  gstAmountInr: number;
  subtotalInr: number;
  shippingFeeInr: number;
  totalPayableInr: number;
  guaranteedMinValueInr: number;
  collectorCardNumber: string;
  assignedBoxCode: string;
  verifiedBoxValueInr: number;
  paymentProvider: 'test_simulator' | 'disabled';
  paymentTransactionId: string;
  paymentStatus: 'SIMULATED_TEST_PAID' | 'FAILED' | 'CANCELLED' | 'REFUNDED';
  isTestDemoOrder: boolean;
  courierName: string;
  trackingNumber: string;
  estimatedDeliveryDate: string;
  shipmentEvents: ShipmentScanEvent[];
  acknowledgedGuarantee: boolean;
  acknowledgedAssortment: boolean;
  acknowledgedRefundRules: boolean;
  createdAt: string;
}

export interface ReviewRecord {
  id: string;
  orderNumber: string;
  customerName: string;
  rating: number;
  title: string;
  body: string;
  receivedItemsSummary: string;
  verifiedBoxValueInr: number;
  mediaType: 'NONE' | 'PHOTO' | 'VIDEO';
  mediaLabel?: string;
  status: 'PENDING_MODERATION' | 'APPROVED_VERIFIED' | 'REJECTED';
  isDemoSample: boolean;
  createdAt: string;
}

export interface SupportTicketRecord {
  id: string;
  ticketNumber: string;
  userId?: string;
  orderNumber?: string;
  customerName: string;
  customerEmail: string;
  category: string;
  subject: string;
  message: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED';
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  isGrievanceEscalation: boolean;
  resolutionNotes?: string;
  createdAt: string;
}

export interface WaitlistRecord {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  pinCode?: string;
  editionCode: string;
  interestedCategory: string;
  whatsappOptIn: boolean;
  createdAt: string;
}

export interface AuditLogRecord {
  id: string;
  actorName: string;
  actorRole: UserRole;
  action: string;
  entityType: string;
  entityId: string;
  summary: string;
  timestamp: string;
}

export interface AnalyticsEventRecord {
  id: string;
  eventName:
    | 'page_view'
    | 'hero_cta_click'
    | 'explore_box_click'
    | 'guarantee_page_open'
    | 'product_details_viewed'
    | 'add_to_cart'
    | 'checkout_started'
    | 'payment_success'
    | 'payment_failed'
    | 'waitlist_joined'
    | 'review_submitted'
    | 'support_request_created';
  path: string;
  metadata?: Record<string, string | number | boolean>;
  timestamp: string;
}

const INITIAL_DEMO_USERS: MystixUser[] = [
  {
    id: 'usr-demo-customer-01',
    email: 'arjun.sharma@example.in',
    phone: '+91 9876543210',
    fullName: 'Arjun Sharma (Demo Account)',
    role: 'CUSTOMER',
    preferredLocale: 'en',
    whatsappConsent: true,
    createdAt: '2026-11-02T09:15:00+05:30',
  },
  {
    id: 'usr-demo-admin-01',
    email: 'admin@mystix.in',
    phone: '+91 9811122233',
    fullName: 'Vikramaditya Rao (Superadmin)',
    role: 'SUPERADMIN',
    preferredLocale: 'en',
    whatsappConsent: false,
    createdAt: '2026-11-01T08:00:00+05:30',
  },
];

const INITIAL_DEMO_ADDRESSES: SavedAddress[] = [
  {
    id: 'addr-demo-01',
    userId: 'usr-demo-customer-01',
    label: 'Home (Bengaluru)',
    fullName: 'Arjun Sharma',
    email: 'arjun.sharma@example.in',
    phone: '9876543210',
    line1: 'Flat 402, Cyberia Residency, 100 Feet Road, Indiranagar',
    line2: 'HAL 2nd Stage',
    landmark: 'Near Indiranagar Metro Station',
    city: 'Bengaluru',
    state: 'Karnataka',
    pinCode: '560038',
    country: 'India',
    deliveryInstructions: 'Leave with building security desk if unavailable.',
    isDefaultShipping: true,
  },
];

const INITIAL_DEMO_ORDERS: MystixOrder[] = [
  {
    id: 'ord-demo-001',
    orderNumber: 'MX-DEMO-2026-001',
    idempotencyKey: 'idem-seed-demo-001',
    userId: 'usr-demo-customer-01',
    customerFullName: 'Arjun Sharma',
    customerEmail: 'arjun.sharma@example.in',
    customerPhone: '9876543210',
    shippingAddress: INITIAL_DEMO_ADDRESSES[0],
    status: 'DELIVERED',
    quantity: 1,
    unitPriceInr: 1999,
    baseTaxableInr: 1694,
    gstAmountInr: 305,
    subtotalInr: 1999,
    shippingFeeInr: 99,
    totalPayableInr: 2098,
    guaranteedMinValueInr: 1999,
    collectorCardNumber: '001 / 500',
    assignedBoxCode: 'MYSTIX-D001-0001',
    verifiedBoxValueInr: 2498,
    paymentProvider: 'test_simulator',
    paymentTransactionId: 'SIM-TXN-20261105-001',
    paymentStatus: 'SIMULATED_TEST_PAID',
    isTestDemoOrder: true,
    courierName: 'Delhivery Surface Express (QA Demo)',
    trackingNumber: 'DELHIVERY-DEMO-8810421',
    estimatedDeliveryDate: '2026-11-07',
    shipmentEvents: [
      {
        timestamp: '2026-11-05 14:30 IST',
        statusLabel: 'Order Placed & Valuation Audited',
        location: 'MYSTIX Bengaluru Fulfillment Hub',
        details: 'Box MYSTIX-D001-0001 verified at ₹2,498 retail value (>= ₹1,999 guarantee met).',
      },
      {
        timestamp: '2026-11-05 18:45 IST',
        statusLabel: 'Packed & Handed to Courier',
        location: 'Bengaluru South Sortation Facility',
        details: 'Tamper-evident security seal applied; AWB DELHIVERY-DEMO-8810421 generated.',
      },
      {
        timestamp: '2026-11-06 09:10 IST',
        statusLabel: 'Out for Delivery',
        location: 'Indiranagar Delivery Hub, Bengaluru',
        details: 'Assigned to delivery executive.',
      },
      {
        timestamp: '2026-11-06 15:22 IST',
        statusLabel: 'Delivered (OTP Verified)',
        location: 'Indiranagar, Bengaluru 560038',
        details: 'Parcel delivered to recipient Arjun Sharma.',
      },
    ],
    acknowledgedGuarantee: true,
    acknowledgedAssortment: true,
    acknowledgedRefundRules: true,
    createdAt: '2026-11-05T14:25:00+05:30',
  },
  {
    id: 'ord-demo-002',
    orderNumber: 'MX-DEMO-2026-002',
    idempotencyKey: 'idem-seed-demo-002',
    userId: 'usr-demo-customer-01',
    customerFullName: 'Arjun Sharma',
    customerEmail: 'arjun.sharma@example.in',
    customerPhone: '9876543210',
    shippingAddress: {
      ...INITIAL_DEMO_ADDRESSES[0],
      id: 'addr-demo-02',
      label: 'Office (Mumbai)',
      line1: 'Unit 9B, Bandra Kurla Complex',
      city: 'Mumbai',
      state: 'Maharashtra',
      pinCode: '400051',
    },
    status: 'SHIPPED',
    quantity: 1,
    unitPriceInr: 1999,
    baseTaxableInr: 1694,
    gstAmountInr: 305,
    subtotalInr: 1999,
    shippingFeeInr: 99,
    totalPayableInr: 2098,
    guaranteedMinValueInr: 1999,
    collectorCardNumber: '002 / 500',
    assignedBoxCode: 'MYSTIX-D001-0002',
    verifiedBoxValueInr: 2848,
    paymentProvider: 'test_simulator',
    paymentTransactionId: 'SIM-TXN-20261106-002',
    paymentStatus: 'SIMULATED_TEST_PAID',
    isTestDemoOrder: true,
    courierName: 'BlueDart Air Express (QA Demo)',
    trackingNumber: 'BLUEDART-DEMO-440192',
    estimatedDeliveryDate: '2026-11-10',
    shipmentEvents: [
      {
        timestamp: '2026-11-06 11:15 IST',
        statusLabel: 'Order Placed (Test Simulator)',
        location: 'MYSTIX Bengaluru Fulfillment Hub',
        details: 'Simulated test order verified. Assigned collector box #002 / 500.',
      },
      {
        timestamp: '2026-11-06 16:00 IST',
        statusLabel: 'Packed & Valuation Verified (₹2,848)',
        location: 'MYSTIX Bengaluru Fulfillment Hub',
        details: 'Packed Box MYSTIX-D001-0002 passed server-side >= ₹1,999 audit check.',
      },
      {
        timestamp: '2026-11-07 07:40 IST',
        statusLabel: 'In Transit to Destination Hub',
        location: 'Mumbai Air Cargo Terminal',
        details: 'Arrived at Mumbai hub; scheduled for next-day dispatch to 400051.',
      },
    ],
    acknowledgedGuarantee: true,
    acknowledgedAssortment: true,
    acknowledgedRefundRules: true,
    createdAt: '2026-11-06T11:15:00+05:30',
  },
];

const INITIAL_DEMO_REVIEWS: ReviewRecord[] = [
  {
    id: 'rev-demo-01',
    orderNumber: 'MX-DEMO-2026-001',
    customerName: 'Internal QA Prototype Test #01 (Demo Sample — Not a Live Customer Claim)',
    rating: 5,
    title: '[DEMO PROTOTYPE UNBOXING] AetherPro Hall-Effect Controller + HexaKey Macro Pad',
    body: 'This is a clearly labeled internal QA prototype record demonstrating how verified order reviews render once Drop 001 orders are delivered. Box MYSTIX-D001-0001 included the AetherPro Wireless Controller (₹1,699 verified retail value) and HexaKey 9-Key Mechanical Macro Pad (₹799 verified retail value) — total ₹2,498.',
    receivedItemsSummary: 'AetherPro Hall-Effect Controller (₹1,699) + HexaKey Macro Pad (₹799)',
    verifiedBoxValueInr: 2498,
    mediaType: 'VIDEO',
    mediaLabel: 'QA Prototype Unboxing Capture (60fps)',
    status: 'APPROVED_VERIFIED',
    isDemoSample: true,
    createdAt: '2026-11-06T18:00:00+05:30',
  },
  {
    id: 'rev-demo-02',
    orderNumber: 'MX-DEMO-2026-002',
    customerName: 'Internal QA Prototype Test #02 (Demo Sample — Not a Live Customer Claim)',
    rating: 5,
    title: '[DEMO PROTOTYPE UNBOXING] ChronoPulse AMOLED Watch S2 + MagDock 3-in-1 Station',
    body: 'Labeled QA verification sample for Box MYSTIX-D001-0002. Contains ChronoPulse AMOLED Smart Watch S2 (₹1,899 verified selling price) + MagDock 3-in-1 Wireless Charging Stand (₹949 verified selling price) totaling ₹2,848 against the ₹1,999 box price.',
    receivedItemsSummary: 'ChronoPulse AMOLED Watch S2 (₹1,899) + MagDock 3-in-1 Charger (₹949)',
    verifiedBoxValueInr: 2848,
    mediaType: 'PHOTO',
    mediaLabel: 'QA Packing Audit Photo',
    status: 'APPROVED_VERIFIED',
    isDemoSample: true,
    createdAt: '2026-11-07T10:30:00+05:30',
  },
];

interface MystixState {
  // Locale & UI Settings
  locale: 'en' | 'hi';
  reducedMotion: boolean;
  cookieConsent: 'UNDETERMINED' | 'ACCEPTED_ALL' | 'ESSENTIAL_ONLY';
  setLocale: (locale: 'en' | 'hi') => void;
  setReducedMotion: (val: boolean) => void;
  setCookieConsent: (consent: 'ACCEPTED_ALL' | 'ESSENTIAL_ONLY') => void;

  // Modals & Interactive Drawers
  cartDrawerOpen: boolean;
  setCartDrawerOpen: (open: boolean) => void;
  selectedProductModal: MystixProduct | null;
  setSelectedProductModal: (product: MystixProduct | null) => void;
  unboxingPreviewOpen: boolean;
  setUnboxingPreviewOpen: (open: boolean) => void;

  // Edition & Cart State
  edition: MysteryBoxEdition;
  cartQuantity: number;
  reservationExpiresAt: string | null;
  processedIdempotencyKeys: string[];
  addToCart: (qty?: number) => { ok: boolean; message: string };
  updateCartQuantity: (qty: number) => { ok: boolean; message: string };
  clearCart: () => void;
  reserveInventoryForCheckout: () => { ok: boolean; expiresAt?: string; message: string };
  releaseCheckoutReservation: () => void;

  // Catalog & Admin Management
  products: MystixProduct[];
  packedBoxes: PackedBoxConfiguration[];
  complianceChecklist: PrelaunchComplianceItem[];
  toggleMonetaryCheckoutFlag: (enabled: boolean) => { ok: boolean; message: string };
  updateProductStock: (productId: string, newStock: number,newPriceInr?: number) => void;
  addCatalogProduct: (product: Omit<MystixProduct, 'id' | 'valuationEvidences'>) => void;
  createPackedBoxConfiguration: (input: {
    uniqueBoxCode: string;
    collectorNumber: number;
    bundleArchetypeName: string;
    items: PackingValidationItemInput[];
  }) => PackingValidationResult;

  // Auth & User Accounts
  currentUser: MystixUser | null;
  users: MystixUser[];
  addresses: SavedAddress[];
  loginAttempts: number;
  login: (email: string, password: string) => { ok: boolean; message: string; user?: MystixUser };
  switchDemoRole: (role: UserRole) => void;
  register: (input: {
    fullName: string;
    email: string;
    phone: string;
    password: string;
    whatsappConsent: boolean;
  }) => { ok: boolean; message: string; user?: MystixUser };
  logout: () => void;
  addAddress: (addr: Omit<SavedAddress, 'id' | 'userId'>) => void;
  removeAddress: (id: string) => void;

  // Checkout, Orders & Tracking
  orders: MystixOrder[];
  placeTestDemoOrder: (input: {
    fullName: string;
    email: string;
    phone: string;
    line1: string;
    line2?: string;
    landmark?: string;
    city: string;
    state: string;
    pinCode: string;
    deliveryInstructions?: string;
    quantity: number;
    acknowledgedGuarantee: boolean;
    acknowledgedAssortment: boolean;
    acknowledgedRefundRules: boolean;
    simulatedOutcome: 'SUCCESS' | 'FAILURE' | 'CANCELLED';
    idempotencyKey: string;
  }) => { ok: boolean; message: string; order?: MystixOrder };
  findOrderByTrackingChallenge: (
    orderNumber: string,
    challengeContact: string
  ) => { ok: boolean; message: string; order?: MystixOrder };
  updateOrderStatusAdmin: (orderId: string, status: OrderLifecycleStatus) => void;

  // Waitlist, Reviews, Support, Audit & Analytics
  waitlistEntries: WaitlistRecord[];
  joinWaitlist: (entry: Omit<WaitlistRecord, 'id' | 'createdAt' | 'editionCode'>) => {
    ok: boolean;
    message: string;
  };
  reviews: ReviewRecord[];
  submitReview: (input: {
    orderNumber: string;
    rating: number;
    title: string;
    body: string;
    receivedItemsSummary: string;
    mediaType: 'NONE' | 'PHOTO' | 'VIDEO';
    mediaLabel?: string;
  }) => { ok: boolean; message: string };
  moderateReviewAdmin: (reviewId: string, status: 'APPROVED_VERIFIED' | 'REJECTED') => void;
  supportTickets: SupportTicketRecord[];
  createSupportTicket: (input: {
    customerName: string;
    customerEmail: string;
    orderNumber?: string;
    category: string;
    subject: string;
    message: string;
    isGrievanceEscalation: boolean;
  }) => { ok: boolean; ticketNumber: string; message: string };
  updateSupportTicketAdmin: (ticketId: string, status: SupportTicketRecord['status'], resolutionNotes: string) => void;
  auditLogs: AuditLogRecord[];
  analyticsEvents: AnalyticsEventRecord[];
  trackEvent: (
    eventName: AnalyticsEventRecord['eventName'],
    path?: string,
    metadata?: Record<string, string | number | boolean>
  ) => void;
  resetDemoDatabase: () => void;
}

export const useMystixStore = create<MystixState>()(
  persist(
    (set, get) => ({
      locale: 'en',
      reducedMotion: false,
      cookieConsent: 'UNDETERMINED',
      setLocale: (locale) => set({ locale }),
      setReducedMotion: (reducedMotion) => set({ reducedMotion }),
      setCookieConsent: (cookieConsent) => set({ cookieConsent }),

      cartDrawerOpen: false,
      setCartDrawerOpen: (cartDrawerOpen) => set({ cartDrawerOpen }),
      selectedProductModal: null,
      setSelectedProductModal: (selectedProductModal) => {
        set({ selectedProductModal });
        if (selectedProductModal) {
          get().trackEvent('product_details_viewed', window.location.pathname, {
            sku: selectedProductModal.sku,
            priceInr: selectedProductModal.referenceSellingPriceInr,
          });
        }
      },
      unboxingPreviewOpen: false,
      setUnboxingPreviewOpen: (unboxingPreviewOpen) => set({ unboxingPreviewOpen }),

      edition: {
        ...INITIAL_BOX_EDITION,
        availableUnits: 498,
        soldUnits: 2,
      },
      cartQuantity: 1,
      reservationExpiresAt: null,
      processedIdempotencyKeys: ['idem-seed-demo-001', 'idem-seed-demo-002'],

      addToCart: (qty = 1) => {
        const state = get();
        const nextQty = Math.min(state.cartQuantity + qty, state.edition.maxPerOrder);
        if (nextQty > state.edition.availableUnits) {
          return {
            ok: false,
            message: `Cannot exceed available Drop 001 stock (${state.edition.availableUnits} units remaining).`,
          };
        }
        set({ cartQuantity: nextQty, cartDrawerOpen: true });
        state.trackEvent('add_to_cart', window.location.pathname, { quantity: nextQty });
        return {
          ok: true,
          message: `Tech Mystery Box (${nextQty}x) updated in your cart.`,
        };
      },

      updateCartQuantity: (qty) => {
        const state = get();
        if (qty <= 0) {
          state.releaseCheckoutReservation();
          set({ cartQuantity: 0 });
          return { ok: true, message: 'Removed from cart.' };
        }
        if (qty > state.edition.maxPerOrder) {
          return {
            ok: false,
            message: `Drop 001 is limited to ${state.edition.maxPerOrder} boxes per order for fair collector allocation.`,
          };
        }
        if (qty > state.edition.availableUnits) {
          return {
            ok: false,
            message: `Only ${state.edition.availableUnits} boxes remaining in stock.`,
          };
        }
        set({ cartQuantity: qty });
        return { ok: true, message: `Quantity updated to ${qty}.` };
      },

      clearCart: () => {
        get().releaseCheckoutReservation();
        set({ cartQuantity: 0 });
      },

      reserveInventoryForCheckout: () => {
        const state = get();
        if (state.cartQuantity <= 0) {
          return { ok: false, message: 'Your cart is empty.' };
        }
        if (state.cartQuantity > state.edition.availableUnits) {
          return { ok: false, message: 'Insufficient available stock for reservation.' };
        }
        const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();
        if (!state.reservationExpiresAt) {
          set({
            reservationExpiresAt: expiresAt,
            edition: {
              ...state.edition,
              availableUnits: state.edition.availableUnits - state.cartQuantity,
              reservedUnits: state.edition.reservedUnits + state.cartQuantity,
            },
          });
        }
        state.trackEvent('checkout_started', '/checkout', { quantity: state.cartQuantity });
        return {
          ok: true,
          expiresAt,
          message: `Reserved ${state.cartQuantity} physical unit(s) for 15 minutes during checkout.`,
        };
      },

      releaseCheckoutReservation: () => {
        const state = get();
        if (state.reservationExpiresAt) {
          set({
            reservationExpiresAt: null,
            edition: {
              ...state.edition,
              availableUnits: state.edition.availableUnits + state.cartQuantity,
              reservedUnits: Math.max(0, state.edition.reservedUnits - state.cartQuantity),
            },
          });
        }
      },

      products: INITIAL_DEMO_PRODUCTS,
      packedBoxes: INITIAL_PACKED_BOXES,
      complianceChecklist: PRELAUNCH_COMPLIANCE_CHECKLIST,

      toggleMonetaryCheckoutFlag: (enabled) => {
        const state = get();
        const pendingBlockers = state.complianceChecklist.filter(
          (c) => c.status === 'REQUIRED BEFORE PUBLIC LAUNCH'
        );
        if (enabled && pendingBlockers.length > 0) {
          return {
            ok: false,
            message: `SAFETY LOCK ACTIVE: Real-money checkout cannot be enabled while ${pendingBlockers.length} legal/tax compliance items remain marked "REQUIRED BEFORE PUBLIC LAUNCH". Use Test Simulator Checkout mode instead.`,
          };
        }
        set({
          edition: {
            ...state.edition,
            monetaryCheckoutEnabled: enabled,
          },
        });
        return {
          ok: true,
          message: enabled ? 'Monetary checkout enabled.' : 'Monetary checkout safely locked.',
        };
      },

      updateProductStock: (productId, newStock, newPriceInr) => {
        const state = get();
        const updated = state.products.map((p) =>
          p.id === productId
            ? {
                ...p,
                stockOnHand: Math.max(0, newStock),
                referenceSellingPriceInr:
                  typeof newPriceInr === 'number' && newPriceInr > 0
                    ? newPriceInr
                    : p.referenceSellingPriceInr,
              }
            : p
        );
        const target = state.products.find((p) => p.id === productId);
        set({
          products: updated,
          auditLogs: [
            {
              id: `aud-${Date.now()}`,
              actorName: state.currentUser?.fullName || 'Admin Session',
              actorRole: state.currentUser?.role || 'SUPERADMIN',
              action: 'UPDATE_PRODUCT_INVENTORY_AND_VALUATION',
              entityType: 'Product',
              entityId: productId,
              summary: `Updated ${target?.sku || productId}: stock=${newStock}, verifiedPrice=₹${newPriceInr ?? target?.referenceSellingPriceInr}`,
              timestamp: new Date().toISOString(),
            },
            ...state.auditLogs,
          ],
        });
      },

      addCatalogProduct: (productInput) => {
        const state = get();
        const newProd: MystixProduct = {
          ...productInput,
          id: `prod-${Date.now()}`,
          valuationEvidences: [
            {
              id: `ev-${Date.now()}`,
              retailerName: productInput.verificationSourceName,
              sourceUrl: productInput.verificationSourceUrl,
              observedSellingPriceInr: productInput.referenceSellingPriceInr,
              includesGst: true,
              excludesShipping: true,
              conditionObserved: productInput.condition,
              promotionExcludedNotes: 'Logged via Admin Valuation Registry.',
              evidenceSnapshotHash: `sha256:${Date.now().toString(16)}`,
              verifiedByStaffId: state.currentUser?.id || 'admin',
              capturedAt: new Date().toISOString(),
            },
          ],
        };
        set({
          products: [newProd, ...state.products],
          auditLogs: [
            {
              id: `aud-${Date.now()}`,
              actorName: state.currentUser?.fullName || 'Admin Session',
              actorRole: state.currentUser?.role || 'INVENTORY_MANAGER',
              action: 'CREATE_PRODUCT_SKU',
              entityType: 'Product',
              entityId: newProd.id,
              summary: `Created SKU ${newProd.sku} (${newProd.name}) at verified retail price ₹${newProd.referenceSellingPriceInr}`,
              timestamp: new Date().toISOString(),
            },
            ...state.auditLogs,
          ],
        });
      },

      createPackedBoxConfiguration: (input) => {
        const state = get();
        const validation = validateBoxConfigurationValue(
          input.items,
          state.edition.guaranteedMinValueInr
        );

        const auditEntry: AuditLogRecord = {
          id: `aud-${Date.now()}`,
          actorName: state.currentUser?.fullName || 'Fulfillment Auditor',
          actorRole: state.currentUser?.role || 'FULFILLMENT_STAFF',
          action: validation.valid
            ? 'PACK_BOX_CONFIGURATION_APPROVED'
            : 'PACK_BOX_CONFIGURATION_BLOCKED_BELOW_GUARANTEE',
          entityType: 'BoxConfiguration',
          entityId: input.uniqueBoxCode,
          summary: validation.valid
            ? `Approved Box ${input.uniqueBoxCode} (#${input.collectorNumber}/500) with verified value ₹${validation.totalVerifiedMerchandiseValueInr} (+₹${validation.surplusOverGuaranteeInr} above guarantee).`
            : `REJECTED Box ${input.uniqueBoxCode}: total ₹${validation.totalVerifiedMerchandiseValueInr} fails >= ₹1,999 guarantee (${validation.errors.join('; ')})`,
          timestamp: new Date().toISOString(),
        };

        if (!validation.valid) {
          set({ auditLogs: [auditEntry, ...state.auditLogs] });
          return validation;
        }

        const newBox: PackedBoxConfiguration = {
          id: `box-cfg-${Date.now()}`,
          uniqueBoxCode: input.uniqueBoxCode,
          collectorNumber: input.collectorNumber,
          editionCode: state.edition.code,
          bundleArchetypeName: input.bundleArchetypeName,
          items: input.items.map((item) => ({
            productId: item.productId,
            sku: item.sku,
            productName: item.productName,
            category: 'Tech Assortment',
            quantity: item.quantity,
            condition: item.condition,
            referenceRetailValueInr: item.referenceRetailValueInr,
            lineTotalValueInr: item.quantity * item.referenceRetailValueInr,
            valuationEvidenceId: item.valuationEvidenceId,
          })),
          totalVerifiedMerchandiseValueInr: validation.totalVerifiedMerchandiseValueInr,
          minimumGuaranteeMet: true,
          packerUserId: state.currentUser?.id || 'staff-fulfill-01',
          packerName: state.currentUser?.fullName || 'Fulfillment Staff (Verified)',
          packedAt: new Date().toISOString(),
        };

        set({
          packedBoxes: [newBox, ...state.packedBoxes],
          auditLogs: [auditEntry, ...state.auditLogs],
        });

        return validation;
      },

      currentUser: INITIAL_DEMO_USERS[0],
      users: INITIAL_DEMO_USERS,
      addresses: INITIAL_DEMO_ADDRESSES,
      loginAttempts: 0,

      login: (email, password) => {
        const state = get();
        if (state.loginAttempts >= 5) {
          return {
            ok: false,
            message: 'Too many login attempts. Rate limit triggered — please wait before retrying.',
          };
        }
        const cleaned = email.trim().toLowerCase();
        if (password.length < 6) {
          set({ loginAttempts: state.loginAttempts + 1 });
          return { ok: false, message: 'Invalid credentials.' };
        }
        const existing = state.users.find((u) => u.email.toLowerCase() === cleaned);
        if (existing) {
          set({ currentUser: existing, loginAttempts: 0 });
          return { ok: true, message: `Welcome back, ${existing.fullName}.`, user: existing };
        }
        const createdUser: MystixUser = {
          id: `usr-${Date.now()}`,
          email: cleaned,
          phone: '+91 9800000000',
          fullName: cleaned.split('@')[0].replace(/[._]/g, ' '),
          role: cleaned.includes('admin') ? 'SUPERADMIN' : 'CUSTOMER',
          preferredLocale: 'en',
          whatsappConsent: false,
          createdAt: new Date().toISOString(),
        };
        set({
          users: [...state.users, createdUser],
          currentUser: createdUser,
          loginAttempts: 0,
        });
        return { ok: true, message: `Signed in as ${createdUser.fullName}.`, user: createdUser };
      },

      switchDemoRole: (role) => {
        const state = get();
        if (role === 'CUSTOMER') {
          set({ currentUser: INITIAL_DEMO_USERS[0] });
        } else {
          set({
            currentUser: {
              ...INITIAL_DEMO_USERS[1],
              role,
              fullName: `Vikramaditya Rao (${role})`,
            },
          });
        }
      },

      register: (input) => {
        const state = get();
        const cleaned = input.email.trim().toLowerCase();
        if (state.users.some((u) => u.email.toLowerCase() === cleaned)) {
          return { ok: false, message: 'An account with this email already exists.' };
        }
        const newUser: MystixUser = {
          id: `usr-${Date.now()}`,
          email: cleaned,
          phone: input.phone,
          fullName: input.fullName,
          role: 'CUSTOMER',
          preferredLocale: state.locale,
          whatsappConsent: input.whatsappConsent,
          createdAt: new Date().toISOString(),
        };
        set({
          users: [...state.users, newUser],
          currentUser: newUser,
        });
        return { ok: true, message: 'Account created and verified.', user: newUser };
      },

      logout: () => set({ currentUser: null }),

      addAddress: (addr) => {
        const state = get();
        const newAddr: SavedAddress = {
          ...addr,
          id: `addr-${Date.now()}`,
          userId: state.currentUser?.id || 'guest',
        };
        set({ addresses: [newAddr, ...state.addresses] });
      },

      removeAddress: (id) => {
        set({ addresses: get().addresses.filter((a) => a.id !== id) });
      },

      orders: INITIAL_DEMO_ORDERS,

      placeTestDemoOrder: (input) => {
        const state = get();

        if (state.processedIdempotencyKeys.includes(input.idempotencyKey)) {
          const existingOrder = state.orders.find(
            (o) => o.idempotencyKey === input.idempotencyKey
          );
          return {
            ok: true,
            message: 'Idempotent request matched existing order.',
            order: existingOrder,
          };
        }

        const pinCheck = checkPinCodeServiceability(input.pinCode);
        if (!pinCheck.serviceable) {
          return {
            ok: false,
            message: `PIN code ${input.pinCode} is currently non-serviceable. Please enter a valid 6-digit Indian PIN code.`,
          };
        }

        if (
          !input.acknowledgedGuarantee ||
          !input.acknowledgedAssortment ||
          !input.acknowledgedRefundRules
        ) {
          return {
            ok: false,
            message:
              'You must acknowledge the Valuation Guarantee, Assortment Rules, and Refund Policy before completing checkout.',
          };
        }

        if (input.simulatedOutcome !== 'SUCCESS') {
          state.releaseCheckoutReservation();
          state.trackEvent('payment_failed', '/checkout', {
            reason: input.simulatedOutcome,
          });
          return {
            ok: false,
            message:
              input.simulatedOutcome === 'CANCELLED'
                ? 'Simulated payment was cancelled by user. Reserved inventory has been released back to stock.'
                : 'Simulated payment failed verification. No money was charged and reserved inventory has been released.',
          };
        }

        const collectorSeq = state.edition.soldUnits + 1;
        const collectorFormatted = `${String(collectorSeq).padStart(3, '0')} / ${state.edition.totalCapacity}`;
        const assignedBox =
          state.packedBoxes.find((b) => !b.orderNumber) || state.packedBoxes[0];

        const unitPrice = state.edition.priceInr;
        const subtotal = unitPrice * input.quantity;
        const baseTaxable = state.edition.baseTaxableInr * input.quantity;
        const gstAmount = state.edition.gstAmountInr * input.quantity;
        const shippingFee = state.edition.standardShippingInr;
        const totalPayable = subtotal + shippingFee;

        const orderNumber = `MX-DEMO-2026-${String(state.orders.length + 1).padStart(3, '0')}`;
        const trackingNumber = `DELHIVERY-DEMO-${Math.floor(1000000 + Math.random() * 8999999)}`;

        const estDate = new Date(
          Date.now() + pinCheck.estimatedDaysMax * 24 * 60 * 60 * 1000
        )
          .toISOString()
          .slice(0, 10);

        const newOrder: MystixOrder = {
          id: `ord-${Date.now()}`,
          orderNumber,
          idempotencyKey: input.idempotencyKey,
          userId: state.currentUser?.id || 'guest',
          customerFullName: input.fullName,
          customerEmail: input.email,
          customerPhone: input.phone,
          shippingAddress: {
            id: `addr-ord-${Date.now()}`,
            userId: state.currentUser?.id || 'guest',
            label: 'Order Shipping Address',
            fullName: input.fullName,
            email: input.email,
            phone: input.phone,
            line1: input.line1,
            line2: input.line2,
            landmark: input.landmark,
            city: input.city,
            state: input.state,
            pinCode: input.pinCode,
            country: 'India',
            deliveryInstructions: input.deliveryInstructions,
            isDefaultShipping: true,
          },
          status: 'PAYMENT_VERIFIED',
          quantity: input.quantity,
          unitPriceInr: unitPrice,
          baseTaxableInr: baseTaxable,
          gstAmountInr: gstAmount,
          subtotalInr: subtotal,
          shippingFeeInr: shippingFee,
          totalPayableInr: totalPayable,
          guaranteedMinValueInr: state.edition.guaranteedMinValueInr * input.quantity,
          collectorCardNumber: collectorFormatted,
          assignedBoxCode: assignedBox.uniqueBoxCode,
          verifiedBoxValueInr: assignedBox.totalVerifiedMerchandiseValueInr * input.quantity,
          paymentProvider: 'test_simulator',
          paymentTransactionId: `SIM-TXN-${Date.now()}`,
          paymentStatus: 'SIMULATED_TEST_PAID',
          isTestDemoOrder: true,
          courierName: pinCheck.courierPartner,
          trackingNumber,
          estimatedDeliveryDate: estDate,
          shipmentEvents: [
            {
              timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
              statusLabel: 'Test-Only Demo Order Confirmed',
              location: 'MYSTIX Order Engine (Sandbox)',
              details: `Simulated transaction verified (₹0 real money charged). Assigned Collector Card ${collectorFormatted} & Pre-Audited Box ${assignedBox.uniqueBoxCode} (Verified Merchandise Value: ₹${(assignedBox.totalVerifiedMerchandiseValueInr * input.quantity).toLocaleString('en-IN')}).`,
            },
          ],
          acknowledgedGuarantee: true,
          acknowledgedAssortment: true,
          acknowledgedRefundRules: true,
          createdAt: new Date().toISOString(),
        };

        const hadReservation = Boolean(state.reservationExpiresAt);
        const nextAvailable = hadReservation
          ? state.edition.availableUnits
          : Math.max(0, state.edition.availableUnits - input.quantity);
        const nextReserved = hadReservation
          ? Math.max(0, state.edition.reservedUnits - input.quantity)
          : state.edition.reservedUnits;

        set({
          orders: [newOrder, ...state.orders],
          processedIdempotencyKeys: [
            ...state.processedIdempotencyKeys,
            input.idempotencyKey,
          ],
          reservationExpiresAt: null,
          cartQuantity: 0,
          edition: {
            ...state.edition,
            availableUnits: nextAvailable,
            reservedUnits: nextReserved,
            soldUnits: state.edition.soldUnits + input.quantity,
          },
          auditLogs: [
            {
              id: `aud-${Date.now()}`,
              actorName: input.fullName,
              actorRole: 'CUSTOMER',
              action: 'TEST_DEMO_ORDER_COMMITTED',
              entityType: 'Order',
              entityId: newOrder.orderNumber,
              summary: `Created Test Demo Order ${newOrder.orderNumber} (${input.quantity}x box, Total ₹${totalPayable}, Pre-audited Merchandise Value ₹${newOrder.verifiedBoxValueInr}).`,
              timestamp: new Date().toISOString(),
            },
            ...state.auditLogs,
          ],
        });

        state.trackEvent('payment_success', '/checkout', {
          orderNumber: newOrder.orderNumber,
          totalPayableInr: totalPayable,
        });

        return {
          ok: true,
          message: `Test Demo Order ${newOrder.orderNumber} confirmed!`,
          order: newOrder,
        };
      },

      findOrderByTrackingChallenge: (orderNumber, challengeContact) => {
        const state = get();
        const cleanOrderNo = orderNumber.trim().toUpperCase();
        const cleanChallenge = challengeContact.trim().toLowerCase().replace(/\s+/g, '');

        const matched = state.orders.find(
          (o) => o.orderNumber.toUpperCase() === cleanOrderNo
        );
        if (!matched) {
          return {
            ok: false,
            message: `No order found matching "${orderNumber}". Try demo order MX-DEMO-2026-001 with email arjun.sharma@example.in.`,
          };
        }

        const emailMatch = matched.customerEmail.toLowerCase() === cleanChallenge;
        const phoneDigitsOrder = matched.customerPhone.replace(/\D/g, '').slice(-10);
        const phoneDigitsInput = cleanChallenge.replace(/\D/g, '').slice(-10);
        const phoneMatch =
          phoneDigitsInput.length === 10 && phoneDigitsOrder === phoneDigitsInput;

        if (!emailMatch && !phoneMatch) {
          return {
            ok: false,
            message:
              'Security challenge failed: The email address or phone number does not match the record for this order.',
          };
        }

        return {
          ok: true,
          message: 'Order verified.',
          order: matched,
        };
      },

      updateOrderStatusAdmin: (orderId, status) => {
        const state = get();
        const updated = state.orders.map((o) => {
          if (o.id !== orderId) return o;
          return {
            ...o,
            status,
            shipmentEvents: [
              ...o.shipmentEvents,
              {
                timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
                statusLabel: `Status Updated: ${status.replace(/_/g, ' ')}`,
                location: 'MYSTIX Operations Control',
                details: `Order lifecycle updated to ${status} by ${state.currentUser?.fullName || 'Admin'}.`,
              },
            ],
          };
        });
        set({ orders: updated });
      },

      waitlistEntries: [
        {
          id: 'wl-demo-01',
          fullName: 'Rohan Kulkarni (Demo Entry)',
          email: 'rohan.k@example.in',
          phone: '9820112233',
          pinCode: '400001',
          editionCode: 'DROP-001',
          interestedCategory: 'Gaming & Controllers',
          whatsappOptIn: true,
          createdAt: '2026-11-04T16:20:00+05:30',
        },
      ],

      joinWaitlist: (entry) => {
        const state = get();
        const cleanedEmail = entry.email.trim().toLowerCase();
        if (state.waitlistEntries.some((w) => w.email.toLowerCase() === cleanedEmail)) {
          return {
            ok: true,
            message: 'You are already registered on the Drop 001 launch waitlist!',
          };
        }
        const newEntry: WaitlistRecord = {
          ...entry,
          id: `wl-${Date.now()}`,
          email: cleanedEmail,
          editionCode: 'DROP-001',
          createdAt: new Date().toISOString(),
        };
        set({ waitlistEntries: [newEntry, ...state.waitlistEntries] });
        state.trackEvent('waitlist_joined', window.location.pathname, {
          category: entry.interestedCategory,
        });
        return {
          ok: true,
          message: 'Confirmed! You have joined the Drop 001 Waitlist (First 500 Boxes).',
        };
      },

      reviews: INITIAL_DEMO_REVIEWS,

      submitReview: (input) => {
        const state = get();
        const matchedOrder = state.orders.find(
          (o) => o.orderNumber.toUpperCase() === input.orderNumber.trim().toUpperCase()
        );
        if (!matchedOrder) {
          return {
            ok: false,
            message:
              'Verification failed: Only customers with a valid MYSTIX Order Number (e.g., MX-DEMO-2026-001) can submit an unboxing review.',
          };
        }
        const newRev: ReviewRecord = {
          id: `rev-${Date.now()}`,
          orderNumber: matchedOrder.orderNumber,
          customerName: matchedOrder.customerFullName,
          rating: input.rating,
          title: input.title,
          body: input.body,
          receivedItemsSummary: input.receivedItemsSummary,
          verifiedBoxValueInr: matchedOrder.verifiedBoxValueInr,
          mediaType: input.mediaType,
          mediaLabel: input.mediaLabel || 'Customer Uploaded Verification Media',
          status: 'PENDING_MODERATION',
          isDemoSample: true,
          createdAt: new Date().toISOString(),
        };
        set({ reviews: [newRev, ...state.reviews] });
        state.trackEvent('review_submitted', '/unboxings', {
          orderNumber: matchedOrder.orderNumber,
          rating: input.rating,
        });
        return {
          ok: true,
          message:
            'Thank you! Your verified order review has been submitted to the moderation queue before public display.',
        };
      },

      moderateReviewAdmin: (reviewId, status) => {
        const state = get();
        set({
          reviews: state.reviews.map((r) =>
            r.id === reviewId ? { ...r, status } : r
          ),
        });
      },

      supportTickets: [
        {
          id: 'tkt-demo-01',
          ticketNumber: 'TKT-2026-101',
          userId: 'usr-demo-customer-01',
          orderNumber: 'MX-DEMO-2026-001',
          customerName: 'Arjun Sharma',
          customerEmail: 'arjun.sharma@example.in',
          category: 'Pre-Purchase Rule Clarification',
          subject: 'Confirmation on GST invoice and BIS warranty card inside Drop 001',
          message: 'Does each item inside the Tech Mystery Box carry its own manufacturer warranty support in India?',
          status: 'RESOLVED',
          priority: 'LOW',
          isGrievanceEscalation: false,
          resolutionNotes: 'Confirmed: Every hardware unit includes a GST tax invoice and 12-month manufacturer warranty coverage.',
          createdAt: '2026-11-05T11:20:00+05:30',
        },
      ],

      createSupportTicket: (input) => {
        const state = get();
        const ticketNumber = `TKT-2026-${100 + state.supportTickets.length + 1}`;
        const newTicket: SupportTicketRecord = {
          id: `tkt-${Date.now()}`,
          ticketNumber,
          userId: state.currentUser?.id,
          orderNumber: input.orderNumber,
          customerName: input.customerName,
          customerEmail: input.customerEmail,
          category: input.category,
          subject: input.subject,
          message: input.message,
          status: 'OPEN',
          priority: input.isGrievanceEscalation ? 'HIGH' : 'MEDIUM',
          isGrievanceEscalation: input.isGrievanceEscalation,
          createdAt: new Date().toISOString(),
        };
        set({ supportTickets: [newTicket, ...state.supportTickets] });
        state.trackEvent('support_request_created', window.location.pathname, {
          ticketNumber,
          isGrievance: input.isGrievanceEscalation,
        });
        return {
          ok: true,
          ticketNumber,
          message: `Ticket ${ticketNumber} logged. You will receive a response within 24–48 business hours.`,
        };
      },

      updateSupportTicketAdmin: (ticketId, status, resolutionNotes) => {
        const state = get();
        set({
          supportTickets: state.supportTickets.map((t) =>
            t.id === ticketId ? { ...t, status, resolutionNotes } : t
          ),
        });
      },

      auditLogs: [
        {
          id: 'aud-seed-01',
          actorName: 'System Bootstrap',
          actorRole: 'SUPERADMIN',
          action: 'ENFORCE_MONETARY_CHECKOUT_LOCK',
          entityType: 'MysteryBoxEdition',
          entityId: 'DROP-001',
          summary: 'Monetary checkout locked (ENABLE_MONETARY_CHECKOUT=false). Test Simulator mode active.',
          timestamp: '2026-11-01T08:00:00+05:30',
        },
        {
          id: 'aud-seed-02',
          actorName: 'R. Deshmukh (QA Fulfillment Lead)',
          actorRole: 'FULFILLMENT_STAFF',
          action: 'VERIFY_PACKED_BOXES_GUARANTEE',
          entityType: 'BoxConfiguration',
          entityId: 'MYSTIX-D001-0001..0005',
          summary: 'Audited 5 sample physical box configurations; all verified between ₹2,198 and ₹2,848 (>= ₹1,999 requirement met).',
          timestamp: '2026-11-05T14:20:00+05:30',
        },
      ],

      analyticsEvents: [
        {
          id: 'evt-seed-01',
          eventName: 'page_view',
          path: '/',
          metadata: { source: 'direct_demo_init' },
          timestamp: '2026-11-08T12:00:00+05:30',
        },
      ],

      trackEvent: (eventName, path = '/', metadata = {}) => {
        const state = get();
        if (state.cookieConsent === 'ESSENTIAL_ONLY' && eventName === 'page_view') {
          return;
        }
        const newEvt: AnalyticsEventRecord = {
          id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          eventName,
          path,
          metadata,
          timestamp: new Date().toISOString(),
        };
        set({
          analyticsEvents: [newEvt, ...state.analyticsEvents.slice(0, 99)],
        });
      },

      resetDemoDatabase: () => {
        set({
          edition: {
            ...INITIAL_BOX_EDITION,
            availableUnits: 498,
            soldUnits: 2,
          },
          cartQuantity: 1,
          reservationExpiresAt: null,
          products: INITIAL_DEMO_PRODUCTS,
          packedBoxes: INITIAL_PACKED_BOXES,
          orders: INITIAL_DEMO_ORDERS,
          reviews: INITIAL_DEMO_REVIEWS,
          currentUser: INITIAL_DEMO_USERS[0],
        });
      },
    }),
    {
      name: 'mystix-india-platform-v1',
      partialize: (state) => ({
        locale: state.locale,
        reducedMotion: state.reducedMotion,
        cookieConsent: state.cookieConsent,
        cartQuantity: state.cartQuantity,
        edition: state.edition,
        products: state.products,
        packedBoxes: state.packedBoxes,
        currentUser: state.currentUser,
        addresses: state.addresses,
        orders: state.orders,
        waitlistEntries: state.waitlistEntries,
        reviews: state.reviews,
        supportTickets: state.supportTickets,
        auditLogs: state.auditLogs,
        analyticsEvents: state.analyticsEvents,
      }),
    }
  )
);
