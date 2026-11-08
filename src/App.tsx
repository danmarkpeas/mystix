import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { GlobalHeader, CartDrawer } from './components/layout/GlobalHeaderAndCart';
import { MystixFooter } from './components/layout/MystixFooter';
import { ProductModal } from './components/modals/ProductModal';
import { UnboxingPreviewModal } from './components/modals/UnboxingPreviewModal';
import { CookieConsent, EmptyState } from './components/ui/MystixPrimitives';

import { MystixHomePage } from './pages/MystixHomePage';
import {
  BoxesDirectoryPage,
  InteractiveBoxDetailsPage,
} from './pages/InteractiveBoxDetailsPage';
import {
  ProductCatalogPage,
  ProductDetailPage,
} from './pages/ProductCatalogPages';
import { UnboxingsGalleryPage } from './pages/UnboxingsGalleryPage';
import { CartPage, CheckoutPage } from './pages/CartAndCheckoutPages';
import {
  LoginPage,
  RegisterPage,
  AccountDashboardPage,
  AccountOrderDetailPage,
  OrderTrackingPage,
} from './pages/UserAccountPages';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import {
  HowItWorksPage,
  GuaranteeAndValuationPage,
  OfficialRulesPage,
  ProductAuthenticityPage,
  ShippingPolicyPage,
  ReturnsAndRefundsPage,
  TermsOfSalePage,
  PrivacyPolicyPage,
  ContactAndSupportPage,
  AboutMystixPage,
  FaqFullPage,
} from './pages/TransparencyAndLegalPages';

export function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-[#06020E] text-[#FDF8FF]">
        <GlobalHeader />
        <CartDrawer />
        <ProductModal />
        <UnboxingPreviewModal />

        <main className="flex-1">
          <Routes>
            {/* Primary Storefront & Cinematic Hero */}
            <Route path="/" element={<MystixHomePage />} />

            {/* Mystery Boxes & Flagship Box Detail */}
            <Route path="/boxes" element={<BoxesDirectoryPage />} />
            <Route path="/boxes/tech-mystery-box" element={<InteractiveBoxDetailsPage />} />

            {/* Product Catalog & SKU Details */}
            <Route path="/products" element={<ProductCatalogPage />} />
            <Route path="/products/:slug" element={<ProductDetailPage />} />

            {/* Social Proof & Verified Unboxings */}
            <Route path="/unboxings" element={<UnboxingsGalleryPage />} />

            {/* Cart & Checkout */}
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />

            {/* Authentication & User Accounts */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/account" element={<AccountDashboardPage section="overview" />} />
            <Route path="/account/orders" element={<AccountDashboardPage section="orders" />} />
            <Route path="/account/orders/:id" element={<AccountOrderDetailPage />} />
            <Route path="/account/addresses" element={<AccountDashboardPage section="addresses" />} />
            <Route path="/account/profile" element={<AccountDashboardPage section="profile" />} />
            <Route path="/account/reviews" element={<AccountDashboardPage section="reviews" />} />
            <Route path="/account/support" element={<AccountDashboardPage section="support" />} />

            {/* Order Tracking */}
            <Route path="/track-order" element={<OrderTrackingPage />} />

            {/* Admin Operations Console */}
            <Route path="/admin" element={<AdminDashboardPage />} />

            {/* Transparency, Valuation Guarantee & Legal Pages */}
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/guarantee" element={<GuaranteeAndValuationPage />} />
            <Route path="/rules" element={<OfficialRulesPage />} />
            <Route path="/product-authenticity" element={<ProductAuthenticityPage />} />
            <Route path="/shipping-policy" element={<ShippingPolicyPage />} />
            <Route path="/shipping" element={<ShippingPolicyPage />} />
            <Route path="/returns-refunds" element={<ReturnsAndRefundsPage />} />
            <Route path="/returns" element={<ReturnsAndRefundsPage />} />
            <Route path="/terms" element={<TermsOfSalePage />} />
            <Route path="/privacy" element={<PrivacyPolicyPage />} />
            <Route path="/contact" element={<ContactAndSupportPage />} />
            <Route path="/grievance" element={<ContactAndSupportPage isGrievancePage />} />
            <Route path="/about" element={<AboutMystixPage />} />
            <Route path="/faq" element={<FaqFullPage />} />

            {/* 404 Fallback */}
            <Route
              path="*"
              element={
                <div className="py-20 px-4">
                  <EmptyState
                    title="404 — Sector Not Found"
                    description="The route you requested does not exist on the MYSTIX platform."
                    actionLabel="RETURN TO MYSTIX HOME"
                    actionTo="/"
                  />
                </div>
              }
            />
          </Routes>
        </main>

        <CookieConsent />
        <MystixFooter />
      </div>
    </BrowserRouter>
  );
}

export default App;
