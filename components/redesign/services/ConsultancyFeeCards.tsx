"use client";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  FileText,
  Info,
  RefreshCw,
  Zap,
} from "lucide-react-redesign";
import { services } from "@/lib/redesign/data/services";
// import {
//   CONSULTANCY_FEES,
//   FEES_CONFIRMED,
//   GST_RATE,
// } from "@/lib/redesign/config/applyFees";
import { Button } from "@/components/redesign/common/Button";
import { PlaceholderMarker } from "@/components/redesign/common/Badge";
import { Reveal } from "@/components/redesign/common/Reveal";
import { cn } from "@/lib/redesign/utils/cn";
import { applicationAdapter } from "@/lib/redesign/services/applicationService";
import type {
  ServiceCode,
  ServicePricing,
} from "@/lib/redesign/types/application";

const ICONS = { "file-text": FileText, zap: Zap, refresh: RefreshCw } as const;
const PREFIX = {
  "normal-passport": "NP",
  "tatkal-passport": "TP",
  "reissue-passport": "RP",
} as const;
const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

/** Consultancy fee for one booklet, or the placeholder while fees are unconfirmed (config/applyFees.ts). */
type FeeState =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; pricing: ServicePricing | null };

function Fee({ fee }: { fee?: FeeState }) {
  if (!fee || fee.status === "loading") {
    return <span className="text-small text-ink-500">Loading...</span>;
  }

  if (fee.status === "error") {
    return <span className="text-small text-danger">Unavailable</span>;
  }

  if (!fee.pricing) {
    return <PlaceholderMarker />;
  }

  return (
    <span className="text-right">
      <span className="block text-[1.25rem] font-bold leading-none text-navy-900">
        {inr.format(fee.pricing.total)}
      </span>

      {/* <span className="mt-1 block text-[0.75rem] text-ink-500">
        {inr.format(fee.pricing.serviceCharge)} + GST{" "}
        {inr.format(fee.pricing.gst)}
      </span> */}
    </span>
  );
}

const SERVICE_CODES: ServiceCode[] = [
  "NP36",
  "NP60",
  "TP36",
  "TP60",
  "RP36",
  "RP60",
];

/**
 * Consultancy fee by service, after the client's reference (passportsuvidha.com/services):
 * one card per service with both booklet sizes, what is included and a consultation button.
 * Amounts come from config/applyFees.ts and stay "To be confirmed" until confirmed there.
 */
export function ConsultancyFeeCards() {
  const [fees, setFees] = useState<Partial<Record<ServiceCode, FeeState>>>({});

  useEffect(() => {
    let live = true;

    setFees(
      Object.fromEntries(
        SERVICE_CODES.map((code) => [code, { status: "loading" }]),
      ) as Partial<Record<ServiceCode, FeeState>>,
    );

    Promise.all(
      SERVICE_CODES.map(async (code) => {
        const result = await applicationAdapter.getServicePricing(code);

        return {
          code,
          result,
        };
      }),
    )
      .then((results) => {
        if (!live) return;

        setFees((previous) => {
          const updated = { ...previous };

          results.forEach(({ code, result }) => {
            updated[code] = result.ok
              ? {
                  status: "ready",
                  pricing: result.data,
                }
              : {
                  status: "error",
                };
          });

          return updated;
        });
      })
      .catch(() => {
        if (!live) return;

        setFees(
          Object.fromEntries(
            SERVICE_CODES.map((code) => [code, { status: "error" }]),
          ) as Partial<Record<ServiceCode, FeeState>>,
        );
      });

    return () => {
      live = false;
    };
  }, []);
  return (
    <div id="consultancy-fees" className="mt-12 scroll-mt-28">
      <h3 className="text-h3">Consultancy fee by service</h3>
      <p className="mt-2 max-w-2xl text-ink-500">
        Our fee for guidance and assistance. Government passport fees are
        separate and paid on the government website.
      </p>
      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        {services.map((s, i) => {
          const Icon = ICONS[s.icon];
          return (
            <Reveal
              key={s.slug}
              delay={i * 70}
              className={cn(
                "relative flex flex-col rounded-2xl border bg-white p-6",
                s.isUrgent ? "border-navy-700 shadow-md" : "border-line-200",
              )}
            >
              {s.isUrgent && (
                <span className="absolute -top-3 left-6 rounded-full bg-navy-700 px-3 py-1 text-[0.6875rem] font-bold uppercase tracking-wide text-white">
                  Urgent service
                </span>
              )}
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy-50 text-navy-700 ring-1 ring-inset ring-navy-100">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="text-[1.125rem] font-semibold text-ink-900">
                    {s.name}
                  </p>
                  <p className="text-small text-ink-500">{s.tagline}</p>
                </div>
              </div>
              <dl className="mt-5 space-y-3">
                {(["36", "60"] as const).map((pages) => (
                  <div
                    key={pages}
                    className="flex items-center justify-between gap-3 rounded-xl bg-paper-alt px-4 py-3"
                  >
                    <dt className="text-small font-medium text-ink-700">
                      {pages} pages
                    </dt>
                    <dd>
                      <Fee
                        fee={fees[`${PREFIX[s.slug]}${pages}` as ServiceCode]}
                      />
                    </dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-5 space-y-2 text-small text-ink-700">
                {s.detail.bestFor.slice(0, 4).map((b) => (
                  <li key={b} className="flex gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-success"
                      aria-hidden
                    />
                    {b}
                  </li>
                ))}
              </ul>
              <p className="mt-5 flex gap-2 rounded-lg border border-warning/30 bg-warning/5 px-3 py-2.5 text-[0.8125rem] leading-relaxed text-ink-700">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-warning"
                  aria-hidden
                />
                <span>
                  <strong className="font-semibold">Important:</strong> This fee
                  is for consultation only. Government charges are paid
                  separately.
                </span>
              </p>
              <Button
                to={`/apply-passport?service=${s.slug}`}
                className="mt-6 w-full"
                iconRight={<ArrowRight className="h-4 w-4" />}
              >
                Get {s.name} consultation
              </Button>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
