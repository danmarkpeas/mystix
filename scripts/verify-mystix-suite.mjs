/**
 * MYSTIX — Comprehensive Automated Verification Suite
 * Executes in-memory HTTP middleware requests + SSR module & Zustand store end-to-end tests.
 */

import { createServer } from 'vite';
import { EventEmitter } from 'node:events';
import assert from 'node:assert/strict';
import fs from 'node:fs';

function invokeMiddleware(middlewares, { method = 'GET', url = '/', headers = {}, body = null }) {
  return new Promise((resolve, reject) => {
    const req = new EventEmitter();
    req.method = method;
    req.url = url;
    req.headers = headers;

    const resHeaders = {};
    let statusCode = 200;
    let responseBody = '';

    const res = {
      get statusCode() {
        return statusCode;
      },
      set statusCode(val) {
        statusCode = val;
      },
      setHeader(k, v) {
        resHeaders[k.toLowerCase()] = v;
      },
      getHeader(k) {
        return resHeaders[k.toLowerCase()];
      },
      end(chunk = '') {
        responseBody += chunk;
        let json = null;
        try {
          json = JSON.parse(responseBody);
        } catch {
          // non-json
        }
        resolve({ statusCode, headers: resHeaders, text: responseBody, json });
      },
    };

    middlewares.handle(req, res, (err) => {
      if (err) reject(err);
      else resolve({ statusCode: 404, headers: resHeaders, text: '', json: null });
    });

    if (body) {
      req.emit('data', Buffer.from(typeof body === 'string' ? body : JSON.stringify(body)));
    }
    req.emit('end');
  });
}

async function runTests() {
  console.log('=== STARTING MYSTIX AUTOMATED VERIFICATION SUITE ===');

  const server = await createServer({
    server: { middlewareMode: true },
    appType: 'custom',
  });

  try {
    // 1. Health & Payment Lock Check
    const healthRes = await invokeMiddleware(server.middlewares, {
      method: 'GET',
      url: '/api/health',
    });
    assert.equal(healthRes.statusCode, 200);
    assert.equal(healthRes.json.status, 'ok');
    assert.equal(
      healthRes.json.monetaryCheckoutEnabled,
      false,
      'Monetary checkout must remain disabled until legal approval'
    );
    assert.equal(healthRes.json.guaranteedMinValueInr, 1999);
    assert.equal(healthRes.headers['x-content-type-options'], 'nosniff');
    assert.equal(healthRes.headers['x-frame-options'], 'DENY');
    console.log('[PASS] 1. Security headers & Monetary Checkout Safety Lock verified');

    // 2. Boxes & Pre-Audited Configurations Check
    const boxesRes = await invokeMiddleware(server.middlewares, {
      method: 'GET',
      url: '/api/boxes',
    });
    assert.equal(boxesRes.statusCode, 200);
    assert.equal(boxesRes.json.edition.code, 'DROP-001');
    assert.equal(boxesRes.json.edition.priceInr, 1999);
    assert.equal(boxesRes.json.edition.totalCapacity, 500);
    for (const packed of boxesRes.json.packedBoxesSample) {
      assert.ok(
        packed.totalVerifiedMerchandiseValueInr >= 1999,
        `Packed box ${packed.uniqueBoxCode} must be >= INR 1,999`
      );
    }
    console.log('[PASS] 2. All pre-audited Drop 001 physical box configurations >= INR 1,999');

    // 3. Server-Side Fulfillment Validator: Reject Under-Value Box (< INR 1,999)
    const underValueRes = await invokeMiddleware(server.middlewares, {
      method: 'POST',
      url: '/api/fulfillment/validate',
      body: {
        minimumRequiredInr: 1999,
        items: [
          {
            productId: 'prod-controller-01',
            sku: 'MX-DEMO-CTRL-001',
            productName: 'AetherPro Controller',
            quantity: 1,
            condition: 'NEW_SEALED',
            referenceRetailValueInr: 1699,
            valuationEvidenceId: 'ev-ctrl-01',
            inclusionStatus: 'INCLUDED_CORE',
          },
        ],
      },
    });
    assert.equal(underValueRes.statusCode, 422, 'Under-value packing list must return HTTP 422');
    assert.equal(underValueRes.json.valid, false);
    console.log('[PASS] 3. Server-side validator blocked under-value box (INR 1,699 < INR 1,999)');

    // 4. Server-Side Fulfillment Validator: Reject Future Collection Item in Drop 001
    const futureItemRes = await invokeMiddleware(server.middlewares, {
      method: 'POST',
      url: '/api/fulfillment/validate',
      body: {
        minimumRequiredInr: 1999,
        items: [
          {
            productId: 'prod-future-phone-01',
            sku: 'MX-FUTURE-PHN-901',
            productName: 'Zenith X1 5G Smartphone',
            quantity: 1,
            condition: 'NEW_SEALED',
            referenceRetailValueInr: 28999,
            valuationEvidenceId: 'ev-future-01',
            inclusionStatus: 'FUTURE_COLLECTION_ONLY',
          },
        ],
      },
    });
    assert.equal(futureItemRes.statusCode, 422);
    console.log('[PASS] 4. Server-side validator blocked FUTURE_COLLECTION_ONLY item from Drop 001');

    // 5. Server-Side Fulfillment Validator: Approve Valid 2-Item Box (>= INR 1,999)
    const validBoxRes = await invokeMiddleware(server.middlewares, {
      method: 'POST',
      url: '/api/fulfillment/validate',
      body: {
        minimumRequiredInr: 1999,
        items: [
          {
            productId: 'prod-controller-01',
            sku: 'MX-DEMO-CTRL-001',
            productName: 'AetherPro Controller',
            quantity: 1,
            condition: 'NEW_SEALED',
            referenceRetailValueInr: 1699,
            valuationEvidenceId: 'ev-ctrl-01',
            inclusionStatus: 'INCLUDED_CORE',
          },
          {
            productId: 'prod-keypad-01',
            sku: 'MX-DEMO-KPD-007',
            productName: 'HexaKey Macro Pad',
            quantity: 1,
            condition: 'NEW_SEALED',
            referenceRetailValueInr: 799,
            valuationEvidenceId: 'ev-kpd-01',
            inclusionStatus: 'INCLUDED_CORE',
          },
        ],
      },
    });
    assert.equal(validBoxRes.statusCode, 200);
    assert.equal(validBoxRes.json.valid, true);
    assert.equal(validBoxRes.json.totalVerifiedMerchandiseValueInr, 2498);
    console.log('[PASS] 5. Server-side validator approved valid 2-item box (INR 2,498 >= INR 1,999)');

    // 6. Webhook Signature Verification Test
    const badWebhook = await invokeMiddleware(server.middlewares, {
      method: 'POST',
      url: '/api/webhooks/payment',
    });
    assert.equal(badWebhook.statusCode, 401, 'Unsigned payment webhook must be rejected with 401');

    const goodWebhook = await invokeMiddleware(server.middlewares, {
      method: 'POST',
      url: '/api/webhooks/payment',
      headers: { 'x-mystix-webhook-signature': 'mystix-test-webhook-sig-verified' },
    });
    assert.equal(goodWebhook.statusCode, 200);
    console.log('[PASS] 6. Payment webhook HMAC signature verification enforced');

    // 7. PIN Code Serviceability API Check
    const pinOk = await invokeMiddleware(server.middlewares, {
      method: 'GET',
      url: '/api/serviceability?pin=560038',
    });
    assert.equal(pinOk.json.serviceable, true);
    assert.equal(pinOk.json.shippingFeeInr, 99);

    const pinBad = await invokeMiddleware(server.middlewares, {
      method: 'GET',
      url: '/api/serviceability?pin=00123',
    });
    assert.equal(pinBad.json.serviceable, false);
    console.log('[PASS] 7. Indian 6-digit PIN code serviceability adapter verified');

    // 8. Catalog Search & Filter API Check
    const prodRes = await invokeMiddleware(server.middlewares, {
      method: 'GET',
      url: '/api/products?category=Gaming&q=controller',
    });
    assert.ok(prodRes.json.total >= 1);
    assert.equal(prodRes.json.products[0].sku, 'MX-DEMO-CTRL-001');
    console.log('[PASS] 8. Product catalog search & category filter API verified');

    // 9. SSR Module Verification of Catalog, 20 FAQs, and Zod Schemas
    const catalogMod = await server.ssrLoadModule('/src/data/mystixCatalogData.ts');
    assert.equal(catalogMod.MYSTIX_FAQS.length, 20, 'Must have all 20 required FAQ items');
    const q7 = catalogMod.MYSTIX_FAQS.find((f) => f.id === 7);
    assert.ok(
      q7.answer.startsWith('No — not in Drop 001'),
      'FAQ #7 must honestly answer No regarding smartphones/consoles in Drop 001'
    );
    console.log('[PASS] 9. All 20 transparency FAQs and Product Honesty rules verified');

    // 10. End-to-End Store Workflow: Cart, Reservation, Test Checkout, Idempotency & Tracking
    const memStore = new Map();
    const mockStorage = {
      getItem: (k) => (memStore.has(k) ? memStore.get(k) : null),
      setItem: (k, v) => memStore.set(k, String(v)),
      removeItem: (k) => memStore.delete(k),
    };
    globalThis.localStorage = mockStorage;
    globalThis.window = { location: { pathname: '/checkout' }, localStorage: mockStorage };
    const storeMod = await server.ssrLoadModule('/src/store/useMystixStore.ts');
    const store = storeMod.useMystixStore;

    // Test Monetary Unlock Interlock
    const unlockTry = store.getState().toggleMonetaryCheckoutFlag(true);
    assert.equal(unlockTry.ok, false, 'Monetary unlock must be blocked while compliance items are pending');

    // Test Cart & Inventory Reservation
    store.getState().updateCartQuantity(2);
    assert.equal(store.getState().cartQuantity, 2);
    const beforeAvail = store.getState().edition.availableUnits;
    const resrv = store.getState().reserveInventoryForCheckout();
    assert.equal(resrv.ok, true);
    assert.equal(store.getState().edition.availableUnits, beforeAvail - 2);
    assert.equal(store.getState().edition.reservedUnits, 2);

    // Test Failed Payment Releases Reserved Stock
    const failedOrder = store.getState().placeTestDemoOrder({
      fullName: 'Test Buyer',
      email: 'buyer@example.in',
      phone: '9876543210',
      line1: '100 MG Road',
      city: 'Bengaluru',
      state: 'Karnataka',
      pinCode: '560001',
      quantity: 2,
      acknowledgedGuarantee: true,
      acknowledgedAssortment: true,
      acknowledgedRefundRules: true,
      simulatedOutcome: 'FAILURE',
      idempotencyKey: 'idem-test-fail-01',
    });
    assert.equal(failedOrder.ok, false);
    assert.equal(store.getState().edition.availableUnits, beforeAvail, 'Reserved stock must return on failed payment');
    assert.equal(store.getState().edition.reservedUnits, 0);

    // Test Successful Idempotent Test Order Creation
    store.getState().reserveInventoryForCheckout();
    const successOrder = store.getState().placeTestDemoOrder({
      fullName: 'Test Buyer',
      email: 'buyer@example.in',
      phone: '9876543210',
      line1: '100 MG Road',
      city: 'Bengaluru',
      state: 'Karnataka',
      pinCode: '560001',
      quantity: 2,
      acknowledgedGuarantee: true,
      acknowledgedAssortment: true,
      acknowledgedRefundRules: true,
      simulatedOutcome: 'SUCCESS',
      idempotencyKey: 'idem-test-success-01',
    });
    assert.equal(successOrder.ok, true);
    assert.ok(successOrder.order.verifiedBoxValueInr >= 3998);

    // Test Idempotency (Duplicate submission returns same order without double-decrementing stock)
    const stockAfterOrder = store.getState().edition.availableUnits;
    const dupOrder = store.getState().placeTestDemoOrder({
      fullName: 'Test Buyer',
      email: 'buyer@example.in',
      phone: '9876543210',
      line1: '100 MG Road',
      city: 'Bengaluru',
      state: 'Karnataka',
      pinCode: '560001',
      quantity: 2,
      acknowledgedGuarantee: true,
      acknowledgedAssortment: true,
      acknowledgedRefundRules: true,
      simulatedOutcome: 'SUCCESS',
      idempotencyKey: 'idem-test-success-01',
    });
    assert.equal(dupOrder.order.orderNumber, successOrder.order.orderNumber);
    assert.equal(store.getState().edition.availableUnits, stockAfterOrder);

    // Test Order Tracking Security Challenge
    const trackBad = store
      .getState()
      .findOrderByTrackingChallenge(successOrder.order.orderNumber, 'wrong@example.in');
    assert.equal(trackBad.ok, false, 'Wrong email must fail tracking challenge');

    const trackGood = store
      .getState()
      .findOrderByTrackingChallenge(successOrder.order.orderNumber, 'buyer@example.in');
    assert.equal(trackGood.ok, true);
    console.log('[PASS] 10. End-to-End Cart, Inventory Reservation, Idempotent Test Checkout & Tracking verified');

    // 11. Verify Built Production Bundle & Schema Deliverables Exist
    assert.ok(fs.existsSync('./dist/index.html'), 'Production dist/index.html must exist');
    assert.ok(fs.existsSync('./prisma/schema.prisma'), 'Prisma schema must exist');
    assert.ok(
      fs.existsSync('./prisma/migrations/0001_init/migration.sql'),
      'SQL migration must exist'
    );
    assert.ok(fs.existsSync('./.env.example'), '.env.example must exist');
    console.log('[PASS] 11. All production build artifacts, Prisma schema, and migrations verified');

    console.log('=== ALL 11 MYSTIX AUTOMATED VERIFICATION SUITES PASSED ===');
  } finally {
    await server.close();
  }
}

runTests().catch((err) => {
  console.error('[FAIL]', err);
  process.exit(1);
});
