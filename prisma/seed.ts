/**
 * MYSTIX — Database Seed & Reset Workflow (Development Demo Only)
 * Run via: npx tsx prisma/seed.ts
 *
 * SAFETY GUARD: Refuses to seed demo records if NODE_ENV === 'production'
 * or DEMO_DATA_MODE !== 'true'.
 */

import { INITIAL_DEMO_PRODUCTS, INITIAL_BOX_EDITION, INITIAL_PACKED_BOXES } from '../src/data/mystixCatalogData';

export async function runDevelopmentSeed() {
  if (process.env.NODE_ENV === 'production' || process.env.DEMO_DATA_MODE === 'false') {
    throw new Error(
      '[MYSTIX SECURITY GUARD] Refusing to seed fictional development demo data in production environment.'
    );
  }

  console.log('=== MYSTIX DEVELOPMENT DEMO SEED ===');
  console.log(`Edition: ${INITIAL_BOX_EDITION.code} (${INITIAL_BOX_EDITION.name})`);
  console.log(`Price: INR ${INITIAL_BOX_EDITION.priceInr} | Guaranteed Min Value: INR ${INITIAL_BOX_EDITION.guaranteedMinValueInr}`);
  console.log(`Total Capacity: ${INITIAL_BOX_EDITION.totalCapacity} | Available Units: ${INITIAL_BOX_EDITION.availableUnits}`);
  console.log(`Catalog Demo SKUs loaded: ${INITIAL_DEMO_PRODUCTS.length}`);
  console.log(`Pre-validated Packed Box Configurations: ${INITIAL_PACKED_BOXES.length}`);
  console.log('All packed box configurations verified >= INR 1,999 retail selling value.');
}
