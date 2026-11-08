-- ============================================================================
-- MYSTIX — Initial PostgreSQL Migration (0001_init)
-- Includes server-side check constraints enforcing Guaranteed Merchandise Value
-- ============================================================================

CREATE TYPE "UserRole" AS ENUM ('CUSTOMER', 'SUPERADMIN', 'INVENTORY_MANAGER', 'FULFILLMENT_STAFF', 'CUSTOMER_SUPPORT', 'MARKETING');
CREATE TYPE "ProductCondition" AS ENUM ('NEW_SEALED', 'OPEN_BOX_VERIFIED', 'CERTIFIED_REFURBISHED');
CREATE TYPE "InclusionStatus" AS ENUM ('INCLUDED_CORE', 'ELIGIBLE_ASSORTMENT', 'FUTURE_COLLECTION_ONLY', 'ARCHIVED');
CREATE TYPE "InventoryMovementType" AS ENUM ('INITIAL_SEED', 'RESTOCK', 'CHECKOUT_RESERVATION', 'RESERVATION_RELEASE', 'ORDER_COMMITTED', 'BOX_PACKED', 'RETURN_RESTOCK', 'DAMAGE_WRITE_OFF', 'MANUAL_ADJUSTMENT');
CREATE TYPE "OrderStatus" AS ENUM ('ORDER_PLACED', 'PAYMENT_VERIFIED', 'PROCESSING', 'PACKED', 'SHIPPED', 'OUT_FOR_DELIVERY', 'DELIVERED', 'RETURN_REQUESTED', 'REFUND_PROCESSING', 'REFUNDED', 'CANCELLED');
CREATE TYPE "PaymentStatus" AS ENUM ('PENDING', 'SIMULATED_TEST_PAID', 'AUTHORIZED', 'CAPTURED', 'FAILED', 'CANCELLED', 'REFUNDED');
CREATE TYPE "ReviewStatus" AS ENUM ('PENDING_MODERATION', 'APPROVED_VERIFIED', 'REJECTED');
CREATE TYPE "TicketStatus" AS ENUM ('OPEN', 'IN_PROGRESS', 'WAITING_ON_CUSTOMER', 'RESOLVED', 'CLOSED');
CREATE TYPE "TicketPriority" AS ENUM ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL');

CREATE TABLE "User" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "email" TEXT NOT NULL UNIQUE,
  "phone" TEXT,
  "fullName" TEXT NOT NULL,
  "passwordHash" TEXT NOT NULL,
  "role" "UserRole" NOT NULL DEFAULT 'CUSTOMER',
  "preferredLocale" TEXT NOT NULL DEFAULT 'en',
  "emailVerifiedAt" TIMESTAMP(3),
  "whatsappConsent" BOOLEAN NOT NULL DEFAULT false,
  "analyticsConsent" BOOLEAN NOT NULL DEFAULT false,
  "failedLoginCount" INTEGER NOT NULL DEFAULT 0,
  "lockedUntil" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "MysteryBoxEdition" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "code" TEXT NOT NULL UNIQUE,
  "name" TEXT NOT NULL,
  "slug" TEXT NOT NULL UNIQUE,
  "tagline" TEXT NOT NULL,
  "priceInr" INTEGER NOT NULL DEFAULT 1999 CHECK ("priceInr" > 0),
  "guaranteedMinValueInr" INTEGER NOT NULL DEFAULT 1999 CHECK ("guaranteedMinValueInr" >= "priceInr"),
  "totalCapacity" INTEGER NOT NULL DEFAULT 500 CHECK ("totalCapacity" >= 0),
  "availableUnits" INTEGER NOT NULL DEFAULT 500 CHECK ("availableUnits" >= 0),
  "reservedUnits" INTEGER NOT NULL DEFAULT 0 CHECK ("reservedUnits" >= 0),
  "soldUnits" INTEGER NOT NULL DEFAULT 0 CHECK ("soldUnits" >= 0),
  "maxPerOrder" INTEGER NOT NULL DEFAULT 2,
  "releaseDate" TIMESTAMP(3) NOT NULL,
  "shippingStartDate" TIMESTAMP(3) NOT NULL,
  "allocationMethodology" TEXT NOT NULL,
  "valuationPolicySummary" TEXT NOT NULL,
  "isDemoEdition" BOOLEAN NOT NULL DEFAULT true,
  "isPurchasable" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "BoxConfiguration" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "uniqueBoxCode" TEXT NOT NULL UNIQUE,
  "collectorNumber" INTEGER NOT NULL CHECK ("collectorNumber" >= 1 AND "collectorNumber" <= 500),
  "editionId" TEXT NOT NULL REFERENCES "MysteryBoxEdition"("id"),
  "totalVerifiedMerchandiseValueInr" INTEGER NOT NULL CHECK ("totalVerifiedMerchandiseValueInr" >= 1999),
  "minimumGuaranteeMet" BOOLEAN NOT NULL DEFAULT true CHECK ("minimumGuaranteeMet" = true),
  "valuationSnapshotJson" JSONB NOT NULL,
  "packerUserId" TEXT NOT NULL REFERENCES "User"("id"),
  "packedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "shipmentReference" TEXT,
  "orderId" TEXT UNIQUE
);
