import {
  PASSPORT_TYPE_LABEL,
  type PassportType,
  type ServiceCode,
  type ServicePricing,
} from "@/lib/redesign/types/application";

/**
 * Consultancy fees: AWAITING CONFIRMATION (client revision, Nov 2026).
 *
 * The client's revision document lists these amounts, "to discuss with Mahesh Sir on call":
 *   Normal 36 pages ₹2,500 · Normal 60 pages ₹3,500 · Tatkal 36 pages ₹5,000 · Tatkal 60 pages ₹6,000
 * The live site (passportsuvidha.com/services) shows ₹699 including 18% GST for every service.
 * Still to confirm: whether the amounts are the consultancy fee or the total payable, whether GST
 * is included, any other charge, and Re-Issue pricing.
 *
 * Until then every amount is null and the site shows "To be confirmed" (no total, no amount
 * on the Pay button). To publish: fill consultancyFee (before GST), check GST_RATE and set
 * FEES_CONFIRMED to true. Government passport fees are never part of these amounts.
 * With a connected backend, the HTTP adapter loads live pricing from the API instead.
 */
export const FEES_CONFIRMED = false;

/** Applied on top of the consultancy fee (18% on the current site). */
export const GST_RATE = 0.18;

export const CONSULTANCY_FEES: Record<
  ServiceCode,
  { consultancyFee: number | null }
> = {
  NP36: { consultancyFee: null },
  NP60: { consultancyFee: null },
  TP36: { consultancyFee: null },
  TP60: { consultancyFee: null },
  RP36: { consultancyFee: null },
  RP60: { consultancyFee: null },
};

const TYPE_OF: Record<string, PassportType> = {
  NP: "normal",
  TP: "tatkal",
  RP: "reissue",
};
const round2 = (n: number) => Math.round(n * 100) / 100;

/** Confirmed pricing for a service, or null while the fee is not confirmed. */
export function previewPricing(code: ServiceCode): ServicePricing | null {
  const fee = CONSULTANCY_FEES[code].consultancyFee;
  if (!FEES_CONFIRMED || fee === null) return null;
  const gst = round2(fee * GST_RATE);
  return {
    serviceName: `${PASSPORT_TYPE_LABEL[TYPE_OF[code.slice(0, 2)]]} passport`,
    serviceCharge: fee,
    gst,
    total: round2(fee + gst),
    currency: "INR",
  };
}
