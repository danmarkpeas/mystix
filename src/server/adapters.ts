/**
 * MYSTIX — Infrastructure Adapters (Payment, Shipping, Email, WhatsApp)
 * All adapters default to safe non-monetary / sandbox operation until legal
 * and payment processor approvals are formally configured.
 */

export interface PinCodeServiceability {
  pinCode: string;
  serviceable: boolean;
  city: string;
  state: string;
  zone: 'Metro Express' | 'Tier-1 Standard' | 'Tier-2/3 National' | 'Unserviceable';
  estimatedDaysMin: number;
  estimatedDaysMax: number;
  shippingFeeInr: number;
  courierPartner: string;
}

const PIN_PREFIX_MAP: Record<string, { state: string; city: string; zone: PinCodeServiceability['zone']; days: [number, number] }> = {
  '11': { state: 'Delhi NCR', city: 'New Delhi', zone: 'Metro Express', days: [2, 3] },
  '12': { state: 'Haryana', city: 'Gurugram / Faridabad', zone: 'Metro Express', days: [2, 4] },
  '20': { state: 'Uttar Pradesh', city: 'Noida / Ghaziabad', zone: 'Metro Express', days: [2, 4] },
  '22': { state: 'Uttar Pradesh', city: 'Lucknow', zone: 'Tier-1 Standard', days: [3, 5] },
  '30': { state: 'Rajasthan', city: 'Jaipur', zone: 'Tier-1 Standard', days: [3, 5] },
  '38': { state: 'Gujarat', city: 'Ahmedabad', zone: 'Tier-1 Standard', days: [3, 5] },
  '40': { state: 'Maharashtra', city: 'Mumbai / Navi Mumbai', zone: 'Metro Express', days: [2, 3] },
  '41': { state: 'Maharashtra', city: 'Pune', zone: 'Metro Express', days: [2, 4] },
  '50': { state: 'Telangana', city: 'Hyderabad', zone: 'Metro Express', days: [2, 3] },
  '56': { state: 'Karnataka', city: 'Bengaluru', zone: 'Metro Express', days: [1, 3] },
  '60': { state: 'Tamil Nadu', city: 'Chennai', zone: 'Metro Express', days: [2, 3] },
  '68': { state: 'Kerala', city: 'Kochi', zone: 'Tier-1 Standard', days: [3, 5] },
  '70': { state: 'West Bengal', city: 'Kolkata', zone: 'Metro Express', days: [3, 4] },
  '80': { state: 'Bihar', city: 'Patna', zone: 'Tier-2/3 National', days: [4, 6] },
};

export function checkPinCodeServiceability(pinCode: string): PinCodeServiceability {
  const cleaned = pinCode.trim();
  if (!/^[1-9][0-9]{5}$/.test(cleaned)) {
    return {
      pinCode: cleaned,
      serviceable: false,
      city: 'Unknown',
      state: 'Unknown',
      zone: 'Unserviceable',
      estimatedDaysMin: 0,
      estimatedDaysMax: 0,
      shippingFeeInr: 99,
      courierPartner: 'N/A',
    };
  }

  const prefix2 = cleaned.slice(0, 2);
  const matched = PIN_PREFIX_MAP[prefix2];
  if (matched) {
    return {
      pinCode: cleaned,
      serviceable: true,
      city: matched.city,
      state: matched.state,
      zone: matched.zone,
      estimatedDaysMin: matched.days[0],
      estimatedDaysMax: matched.days[1],
      shippingFeeInr: 99,
      courierPartner: 'Delhivery Surface Express / BlueDart Air (Demo Adapter)',
    };
  }

  const firstDigit = cleaned[0];
  const stateByRegion: Record<string, string> = {
    '1': 'Northern India Region',
    '2': 'Uttar Pradesh / Uttarakhand',
    '3': 'Western India (RJ / GJ)',
    '4': 'Maharashtra / Goa / MP / CG',
    '5': 'Southern India (KA / TG / AP)',
    '6': 'Southern India (TN / KL)',
    '7': 'Eastern & North-East India',
    '8': 'Bihar / Jharkhand',
  };

  return {
    pinCode: cleaned,
    serviceable: firstDigit !== '9',
    city: 'Serviceable District Hub',
    state: stateByRegion[firstDigit] || 'India',
    zone: 'Tier-2/3 National',
    estimatedDaysMin: 4,
    estimatedDaysMax: 7,
    shippingFeeInr: 99,
    courierPartner: 'Delhivery Pan-India Network (Demo Adapter)',
  };
}

export interface EmailTemplatePreview {
  templateKey:
    | 'WAITLIST_CONFIRMATION'
    | 'LAUNCH_ANNOUNCEMENT'
    | 'ACCOUNT_VERIFICATION'
    | 'PASSWORD_RESET'
    | 'ORDER_CONFIRMATION'
    | 'PAYMENT_FAILURE'
    | 'SHIPMENT_DISPATCHED'
    | 'OUT_FOR_DELIVERY'
    | 'DELIVERED'
    | 'SUPPORT_TICKET_CONFIRMATION'
    | 'REFUND_CONFIRMATION';
  title: string;
  subject: string;
  recipientRole: string;
  bodyPreview: string;
}

export const TRANSACTIONAL_EMAIL_TEMPLATES: EmailTemplatePreview[] = [
  {
    templateKey: 'WAITLIST_CONFIRMATION',
    title: 'Waitlist Confirmation',
    subject: '[MYSTIX] You are on the Drop 001 Waitlist (First 500 Boxes)',
    recipientRole: 'Waitlist Subscriber',
    bodyPreview:
      'Namaste {{fullName}}, your spot on the MYSTIX Drop 001 launch notification list is confirmed. Remember: Every ₹1,999 Tech Mystery Box is backed by a verified minimum merchandise value of ₹1,999. No real-money payments are open until launch day.',
  },
  {
    templateKey: 'LAUNCH_ANNOUNCEMENT',
    title: 'Launch Announcement',
    subject: '[MYSTIX] DROP 001 — The First 500 Tech Mystery Boxes Are Live',
    recipientRole: 'Opted-In Subscribers',
    bodyPreview:
      'Drop 001 is now open. 500 physical collector boxes, each pre-audited to contain at least ₹1,999 in contemporaneous retail value. Review the full catalog and valuation rules before ordering.',
  },
  {
    templateKey: 'ACCOUNT_VERIFICATION',
    title: 'Account Verification',
    subject: '[MYSTIX] Verify your email address',
    recipientRole: 'Registered Customer',
    bodyPreview:
      'Welcome to MYSTIX. Click the verification link below (valid for 30 minutes) to confirm your email address and manage your orders, addresses, and valuation certificates.',
  },
  {
    templateKey: 'PASSWORD_RESET',
    title: 'Password Reset',
    subject: '[MYSTIX] Password Reset Request',
    recipientRole: 'Registered Customer',
    bodyPreview:
      'We received a request to reset the password for {{email}}. If you initiated this request, use your one-time reset token within 15 minutes.',
  },
  {
    templateKey: 'ORDER_CONFIRMATION',
    title: 'Order Confirmation',
    subject: '[MYSTIX] Order Confirmed — {{orderNumber}} (Tech Mystery Box)',
    recipientRole: 'Customer',
    bodyPreview:
      'Thank you for your order {{orderNumber}}. Breakdown: Box Subtotal ₹1,694 + 18% GST ₹305 = ₹1,999 + Shipping ₹99 (Total ₹2,098). Guaranteed Minimum Merchandise Value: ₹1,999.',
  },
  {
    templateKey: 'PAYMENT_FAILURE',
    title: 'Payment Failure / Cancelled',
    subject: '[MYSTIX] Payment Unsuccessful for Order {{orderNumber}} — Inventory Released',
    recipientRole: 'Customer',
    bodyPreview:
      'Your payment attempt for {{orderNumber}} did not complete. No funds were captured, and your temporary inventory reservation has been safely released.',
  },
  {
    templateKey: 'SHIPMENT_DISPATCHED',
    title: 'Shipment Dispatched',
    subject: '[MYSTIX] Your Tech Mystery Box ({{orderNumber}}) Has Shipped!',
    recipientRole: 'Customer',
    bodyPreview:
      'Your physical box {{uniqueBoxCode}} has passed our >= ₹1,999 Valuation Audit and has been handed over to {{courierName}} (AWB: {{trackingNumber}}).',
  },
  {
    templateKey: 'OUT_FOR_DELIVERY',
    title: 'Out for Delivery',
    subject: '[MYSTIX] Out for Delivery Today — {{orderNumber}}',
    recipientRole: 'Customer',
    bodyPreview:
      'Your MYSTIX parcel is out for delivery in {{city}}. Tip: Record an unboxing video as recommended in our Return & Valuation Guarantee Policy.',
  },
  {
    templateKey: 'DELIVERED',
    title: 'Order Delivered',
    subject: '[MYSTIX] Delivered — {{orderNumber}} + Your Valuation Certificate',
    recipientRole: 'Customer',
    bodyPreview:
      'Your Tech Mystery Box has been delivered! Check your printed Collector Card and Valuation Certificate inside the box, or share your verified unboxing at /unboxings.',
  },
  {
    templateKey: 'SUPPORT_TICKET_CONFIRMATION',
    title: 'Support Ticket Confirmation',
    subject: '[MYSTIX Support] Ticket {{ticketNumber}} Received — 48h SLA',
    recipientRole: 'Customer',
    bodyPreview:
      'We have logged your support/grievance ticket {{ticketNumber}} regarding "{{subject}}". Our India customer care desk will respond within 24–48 business hours.',
  },
  {
    templateKey: 'REFUND_CONFIRMATION',
    title: 'Refund Confirmation',
    subject: '[MYSTIX] Refund Processed for Order {{orderNumber}} (₹{{amountInr}})',
    recipientRole: 'Customer',
    bodyPreview:
      'A refund of ₹{{amountInr}} for order {{orderNumber}} has been initiated to your original payment source (Reference: {{providerRefundId}}).',
  },
];
