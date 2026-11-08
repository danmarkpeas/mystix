/**
 * MYSTIX — Server & Client Request Validation Schemas (Zod)
 * Enforces strict validation for Indian PIN codes, phones, checkout acknowledgments,
 * order tracking challenges, admin packing lists, and merchandise value guarantees.
 */

import { z } from 'zod';

export const IndianPinCodeSchema = z
  .string()
  .trim()
  .regex(/^[1-9][0-9]{5}$/, 'Enter a valid 6-digit Indian PIN code (e.g., 560001, 400001, 110001)');

export const IndianPhoneSchema = z
  .string()
  .trim()
  .regex(/^(\+91[\-\s]?)?[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number starting with 6–9');

export const CheckoutRequestSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required (min 2 characters)').max(100),
  email: z.string().trim().email('Enter a valid email address'),
  phone: IndianPhoneSchema,
  line1: z.string().trim().min(5, 'Address Line 1 must be at least 5 characters').max(200),
  line2: z.string().trim().max(200).optional().default(''),
  landmark: z.string().trim().max(120).optional().default(''),
  city: z.string().trim().min(2, 'City is required').max(80),
  state: z.string().trim().min(2, 'State is required').max(80),
  pinCode: IndianPinCodeSchema,
  country: z.literal('India'),
  billingSameAsShipping: z.boolean().default(true),
  billingAddress: z
    .object({
      line1: z.string().trim().min(5),
      city: z.string().trim().min(2),
      state: z.string().trim().min(2),
      pinCode: IndianPinCodeSchema,
    })
    .optional(),
  deliveryInstructions: z.string().trim().max(250).optional().default(''),
  quantity: z.number().int().min(1).max(2),
  acknowledgedGuarantee: z.literal(true, {
    error: 'You must acknowledge the ₹1,999 Merchandise Value Guarantee & Valuation Policy before ordering.',
  }),
  acknowledgedAssortment: z.literal(true, {
    error: 'You must acknowledge how box contents vary across the published Drop 001 catalog.',
  }),
  acknowledgedRefundRules: z.literal(true, {
    error: 'You must acknowledge the Return, DOA Replacement & Refund Policy before ordering.',
  }),
  checkoutMode: z.enum(['TEST_SIMULATOR', 'PRODUCTION_LOCKED']),
  simulatedOutcome: z.enum(['SUCCESS', 'FAILURE', 'CANCELLED']).default('SUCCESS'),
  idempotencyKey: z.string().min(8),
});

export const OrderTrackingChallengeSchema = z.object({
  orderNumber: z
    .string()
    .trim()
    .min(5, 'Enter your MYSTIX Order Number (e.g., MX-DEMO-2026-001)'),
  challengeContact: z
    .string()
    .trim()
    .min(4, 'Enter the email address or mobile number used for this order'),
});

export const WaitlistSchema = z.object({
  fullName: z.string().trim().min(2, 'Enter your name'),
  email: z.string().trim().email('Enter a valid email address'),
  phone: z.string().trim().optional().default(''),
  pinCode: z.string().trim().optional().default(''),
  interestedCategory: z.string().default('Gaming & Audio'),
  whatsappOptIn: z.boolean().default(false),
  marketingConsent: z.boolean().refine((v) => v === true, {
    message: 'Please consent to receive launch notifications for Drop 001.',
  }),
});

export const LoginSchema = z.object({
  email: z.string().trim().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const RegisterSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required'),
  email: z.string().trim().email('Enter a valid email address'),
  phone: IndianPhoneSchema,
  password: z.string().min(8, 'Password must be at least 8 characters'),
  whatsappConsent: z.boolean().default(false),
});

export const ReviewSubmissionSchema = z.object({
  orderNumber: z.string().trim().min(5, 'Valid MYSTIX Order Number is required'),
  rating: z.number().int().min(1).max(5),
  title: z.string().trim().min(4, 'Review headline is required').max(120),
  body: z.string().trim().min(15, 'Please write at least 15 characters about your unboxed items').max(1200),
  receivedItemsSummary: z.string().trim().min(4, 'List the items received in your box'),
  mediaType: z.enum(['NONE', 'PHOTO', 'VIDEO']).default('NONE'),
  mediaFileName: z.string().optional(),
  publicMediaConsent: z.literal(true, {
    error: 'Explicit consent is required before submitting a review for moderation.',
  }),
});

export const SupportTicketSchema = z.object({
  customerName: z.string().trim().min(2, 'Your name is required'),
  customerEmail: z.string().trim().email('Valid email is required'),
  orderNumber: z.string().trim().optional().default(''),
  category: z.enum([
    'Order & Delivery Inquiry',
    'DOA / Defective Item Replacement',
    'Guarantee Valuation Audit Claim',
    'Pre-Purchase Rule Clarification',
    'Formal Consumer Grievance Escalation',
  ]),
  subject: z.string().trim().min(4, 'Subject is required').max(150),
  message: z.string().trim().min(10, 'Please describe your issue in detail (min 10 chars)').max(2000),
  isGrievanceEscalation: z.boolean().default(false),
});

export interface PackingValidationItemInput {
  productId: string;
  sku: string;
  productName: string;
  quantity: number;
  condition: 'NEW_SEALED' | 'OPEN_BOX_VERIFIED' | 'CERTIFIED_REFURBISHED';
  referenceRetailValueInr: number;
  valuationEvidenceId: string;
  inclusionStatus: 'INCLUDED_CORE' | 'ELIGIBLE_ASSORTMENT' | 'FUTURE_COLLECTION_ONLY' | 'ARCHIVED';
}

export interface PackingValidationResult {
  valid: boolean;
  totalVerifiedMerchandiseValueInr: number;
  minimumRequiredInr: number;
  surplusOverGuaranteeInr: number;
  errors: string[];
  auditTimestamp: string;
}

/**
 * CRITICAL SERVER-SIDE FULFILLMENT VALIDATION FUNCTION
 * Ensures every packed physical box meets or exceeds INR 1,999 in verified retail selling value.
 * Cannot be bypassed by staff or admin roles.
 */
export function validateBoxConfigurationValue(
  items: PackingValidationItemInput[],
  minimumRequiredInr = 1999
): PackingValidationResult {
  const errors: string[] = [];

  if (!items || items.length === 0) {
    errors.push('Packing list cannot be empty. At least 1 verified physical item is required.');
  }

  let totalVerifiedMerchandiseValueInr = 0;

  for (const item of items) {
    if (item.quantity <= 0 || !Number.isInteger(item.quantity)) {
      errors.push(`Invalid quantity (${item.quantity}) for SKU ${item.sku}.`);
    }
    if (item.referenceRetailValueInr <= 0) {
      errors.push(`SKU ${item.sku} lacks a positive verified retail selling price.`);
    }
    if (!item.valuationEvidenceId || item.valuationEvidenceId.trim().length === 0) {
      errors.push(`SKU ${item.sku} is missing a verified ProductValuationEvidence snapshot ID.`);
    }
    if (item.inclusionStatus === 'FUTURE_COLLECTION_ONLY' || item.inclusionStatus === 'ARCHIVED') {
      errors.push(`SKU ${item.sku} (${item.productName}) has status ${item.inclusionStatus} and cannot be packed into Drop 001.`);
    }
    totalVerifiedMerchandiseValueInr += item.quantity * item.referenceRetailValueInr;
  }

  if (totalVerifiedMerchandiseValueInr < minimumRequiredInr) {
    errors.push(
      `GUARANTEE VIOLATION BLOCKED: Combined verified retail selling value is ₹${totalVerifiedMerchandiseValueInr.toLocaleString('en-IN')}, which is ₹${(minimumRequiredInr - totalVerifiedMerchandiseValueInr).toLocaleString('en-IN')} BELOW the mandatory ₹${minimumRequiredInr.toLocaleString('en-IN')} minimum guarantee.`
    );
  }

  return {
    valid: errors.length === 0,
    totalVerifiedMerchandiseValueInr,
    minimumRequiredInr,
    surplusOverGuaranteeInr: totalVerifiedMerchandiseValueInr - minimumRequiredInr,
    errors,
    auditTimestamp: new Date().toISOString(),
  };
}
