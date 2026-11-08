# MYSTIX — Complete Route & API Inventory

## Frontend Application Routes (24 Routes)
| Route | Component | Description |
| :--- | :--- | :--- |
| `/` | `MystixHomePage` | Cinematic 3D Hero, Floating Product Orbit, Guarantee Banner, Eligible Catalog, 5-Step Timeline, Drop 001 Waitlist, Top FAQs |
| `/boxes` | `BoxesDirectoryPage` | Overview of Drop 001 & segregated Future Roadmap |
| `/boxes/tech-mystery-box` | `InteractiveBoxDetailsPage` | Interactive 3D Chest Inspector, PIN serviceability checker, quantity selector, and all 8 required pre-purchase disclosure sections |
| `/products` | `ProductCatalogPage` | Debounced search with autosuggestions + Category, Brand, Condition & Inclusion filters |
| `/products/:slug` | `ProductDetailPage` | Interactive 2x zoom gallery, specifications, BIS & warranty details, valuation evidence hash, related SKUs |
| `/unboxings` | `UnboxingsGalleryPage` | Pre-launch disclosure banner, labeled QA prototype unboxings, and order-verified review submission form |
| `/cart` | `CartPage` | Quantity management, stock caps, itemized 18% GST & ₹99 shipping breakdown |
| `/checkout` | `CheckoutPage` | Indian address & PIN validation, policy checkboxes, Monetary Checkout Disabled lock, and Test-Only Checkout Simulator |
| `/login` | `LoginPage` | Rate-limited sign-in, password reset flow, and instant Demo Customer / Superadmin switcher |
| `/register` | `RegisterPage` | Customer registration with Indian phone validation & WhatsApp opt-in |
| `/account` | `AccountDashboardPage` | Authenticated account overview |
| `/account/orders` | `AccountDashboardPage` | Customer order history |
| `/account/orders/:id` | `AccountOrderDetailPage` | Order detail + Printable Valuation Audit Certificate & Collector Card |
| `/account/addresses` | `AccountDashboardPage` | Saved Indian shipping/billing addresses |
| `/account/profile` | `AccountDashboardPage` | Profile & role details |
| `/account/reviews` | `AccountDashboardPage` | Customer submitted reviews & moderation status |
| `/account/support` | `AccountDashboardPage` | Customer support ticket history & creation |
| `/track-order` | `OrderTrackingPage` | Order number + email/phone challenge & 10-stage shipment timeline |
| `/admin` | `AdminDashboardPage` | Staff RBAC console, `>= ₹1,999` box packing validator, SKU manager, order dispatch, review moderation, compliance checklist & audit logs |
| `/how-it-works` | `HowItWorksPage` | 5-step process & Drop 001 waitlist |
| `/guarantee` | `GuaranteeAndValuationPage` | 10-Rule Valuation Methodology + Interactive Box Code Guarantee Lookup (`MYSTIX-D001-0001..0005`) |
| `/rules` | `OfficialRulesPage` | Official bundle allocation & assortment rules |
| `/product-authenticity` | `ProductAuthenticityPage` | Authorized sourcing, factory seals & BIS CRS matrix |
| `/shipping-policy` | `ShippingPolicyPage` | Pan-India ₹99 shipping & 24–48h dispatch policy |
| `/returns-refunds` | `ReturnsAndRefundsPage` | 7-day DOA, transit damage & valuation shortfall protection |
| `/terms` | `TermsOfSalePage` | Pre-launch contractual terms draft |
| `/privacy` | `PrivacyPolicyPage` | DPDP Act 2023 aligned privacy policy, consent toggle & data deletion workflow |
| `/contact` | `ContactAndSupportPage` | Customer care desk ticket submission |
| `/grievance` | `ContactAndSupportPage` | Consumer Protection (E-Commerce) Rules 2020 Grievance Officer portal |
| `/about` | `AboutMystixPage` | Mission, transparency architecture & anti-wagering commitment |
| `/faq` | `FaqFullPage` | All 20 policy-backed FAQs with category filter |

## Backend HTTP API Endpoints (`vite.config.ts`)
- `GET /api/health` — Service health, security headers, and payment lock state
- `GET /api/boxes` — Drop 001 edition metadata, pre-audited box configurations, and compliance checklist
- `GET /api/products` — Server-filtered catalog SKU records
- `GET /api/serviceability?pin=560038` — Indian 6-digit PIN code courier & delivery estimator
- `POST /api/fulfillment/validate` — Server-side `validateBoxConfigurationValue` enforcing `>= INR 1,999`
- `POST /api/webhooks/payment` — HMAC signature-verified payment webhook endpoint
