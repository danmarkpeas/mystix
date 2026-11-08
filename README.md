# MYSTIX — Unlock The Unexpected (`DROP 001`)

A complete, futuristic, AAA gaming-inspired **Physical Tech Mystery Box E-Commerce Platform** engineered for the Indian market (`INR`).

> **BUSINESS & LEGAL ACTIVATION MODEL:**
> Customers purchase physical mystery electronics bundles for **₹1,999** (inclusive of 18% GST, plus **₹99** standard pan-India shipping). Every fulfilled order is guaranteed to contain authentic, factory-sealed physical merchandise with a combined contemporaneous verifiable retail selling value of **at least ₹1,999** (never calculated from inflated package MRP).
>
> **SAFETY LOCK:** Monetary checkout (`ENABLE_MONETARY_CHECKOUT=false`) and randomized allocation (`ENABLE_RANDOMIZED_ALLOCATION=false`) remain disabled behind server-enforced feature flags until formal legal review and Indian payment aggregator onboarding are completed. A full **Test-Only Checkout Simulator** (`₹0` real money) and **Waitlist Registration** system are active.

---

## 1. Project Folder Structure

```text
├── .env.example                           # Environment & safety feature-flag template
├── index.html                             # SEO, Open Graph, Twitter cards & JSON-LD structured data
├── package.json                           # Dependencies & verification scripts
├── tailwind.config.js                     # MYSTIX Dark Futuristic Gaming Luxury tokens
├── vite.config.ts                         # Frontend bundler + Backend /api/* HTTP middleware
├── prisma/
│   ├── schema.prisma                      # 19-model PostgreSQL schema (Orders, Valuation, Inventory)
│   ├── seed.ts                            # Development-only seed workflow (blocked in production)
│   └── migrations/0001_init/migration.sql # SQL migration with CHECK constraints (>= INR 1,999)
├── public/
│   ├── robots.txt                         # Search crawler policy
│   └── sitemap.xml                        # Complete XML sitemap
├── scripts/
│   └── verify-mystix-suite.mjs            # Automated API, guarantee validator & security test suite
└── src/
    ├── App.tsx                            # Complete router covering all 24+ storefront & admin routes
    ├── main.tsx                           # Application root mount
    ├── data/
    │   └── mystixCatalogData.ts           # Drop 001 catalog, valuation evidences, 20 FAQs, Hindi dict
    ├── server/
    │   ├── validationSchemas.ts           # Zod schemas & validateBoxConfigurationValue (>= ₹1,999)
    │   └── adapters.ts                    # Indian PIN serviceability, payment & 11 email templates
    ├── store/
    │   └── useMystixStore.ts              # Zustand persistent state, cart reservations, RBAC & audit log
    ├── components/
    │   ├── ProductHardwareVisual.tsx      # Original royalty-free bespoke SVG/3D hardware illustrations
    │   ├── ui/MystixPrimitives.tsx        # AnimatedLogo, NeonButton, GlowingCard, StockIndicator, etc.
    │   ├── hero/Hero3DScene.tsx           # 8-layer Three.js 3D Mystery Chest & Floating Product Orbit
    │   ├── layout/GlobalHeaderAndCart.tsx # Sticky header, AnnouncementBar, Hindi toggle, CartDrawer
    │   ├── layout/MystixFooter.tsx        # Waitlist form, transparency links & compliance disclosures
    │   ├── modals/ProductModal.tsx        # Interactive SKU specification & valuation evidence modal
    │   ├── modals/UnboxingPreviewModal.tsx# 9-stage non-monetary visual unboxing preview
    │   └── sections/MystixCoreSections.tsx# 5-Step Timeline, First 500 Drop, Catalog & 20-Item FAQ
    └── pages/
        ├── MystixHomePage.tsx             # /
        ├── InteractiveBoxDetailsPage.tsx  # /boxes, /boxes/tech-mystery-box (8 transparency sections)
        ├── ProductCatalogPages.tsx        # /products, /products/:slug (debounced search & filters)
        ├── UnboxingsGalleryPage.tsx       # /unboxings (verified order review gallery & submission)
        ├── CartAndCheckoutPages.tsx       # /cart, /checkout (PIN check, GST breakdown, test simulator)
        ├── UserAccountPages.tsx           # /login, /register, /account/*, /track-order
        ├── AdminDashboardPage.tsx         # /admin (RBAC, >= ₹1,999 packing validator, audit logs)
        └── TransparencyAndLegalPages.tsx  # /how-it-works, /guarantee, /rules, /terms, /privacy, etc.
```

---

## 2. Quick Start & Setup Instructions

### Prerequisites
- **Node.js** `>= 20.0.0`
- **npm** `>= 10.0.0`
- **PostgreSQL 15+** (for production Prisma deployment; development mode includes an isomorphic persistent store + Vite API server middleware)

### Installation & Local Development
```bash
# 1. Copy environment variables
cp .env.example .env

# 2. Start local development server (Frontend + /api/* Backend Middleware)
npm run dev
```

### Type Check, Production Build & Automated Verification
```bash
# TypeScript strict verification
npm run typecheck

# Production bundle build
npm run build

# Run automated backend & guarantee validation suite
npm run test:unit
```

---

## 3. Admin Initialization & RBAC Procedure

1. Navigate to `/login` or `/admin`.
2. In development demo mode, use the **Quick Demo Session Switcher** to switch between:
   - `CUSTOMER` (`arjun.sharma@example.in`)
   - `SUPERADMIN` (`admin@mystix.in`)
3. Inside `/admin`, use the top-right **Role Selector** to test all 5 staff permission tiers:
   - `SUPERADMIN`
   - `INVENTORY_MANAGER`
   - `FULFILLMENT_STAFF`
   - `CUSTOMER_SUPPORT`
   - `MARKETING`
4. In `/admin` -> **Tab 1 (`Box Packing & >= ₹1,999 Validator`)**, test packing a box:
   - Clicking **Test Under-Value Box (₹1,699)** demonstrates that the server-side `validateBoxConfigurationValue` engine blocks any packing list under `₹1,999` and records a security audit log entry.
   - Clicking **Test Valid Box (₹2,498)** approves the 2-item configuration and generates a printable warehouse packing slip & valuation certificate.

---

## 4. Payment Integration & Pre-Launch Checklist

Real-money checkout is locked (`ENABLE_MONETARY_CHECKOUT="false"`) until all items in the Pre-Launch Compliance Checklist (`/admin` -> Tab 5) are completed:

- [ ] **Corporate Registration (CIN)**: Insert verified Certificate of Incorporation details in `/terms` and `/about`.
- [ ] **Active GSTIN & Registered Address**: Insert verified state GSTIN and warehouse address.
- [ ] **External Legal Counsel Opinion**: Written sign-off on mystery bundle allocation under the Consumer Protection Act, 2019 & E-Commerce Rules, 2020.
- [ ] **Payment Aggregator Onboarding**: Merchant category approval from an RBI-authorized payment aggregator (Razorpay / Cashfree) with HMAC webhook secret configured in `RAZORPAY_WEBHOOK_SECRET`.
- [ ] **Named Grievance Officer**: Insert designated Grievance Officer contact details on `/grievance`.
- [x] **Server-Side Merchandise Value Validation (`>= ₹1,999`)**: Active and enforced in code and database schema.
