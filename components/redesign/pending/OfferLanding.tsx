"use client";

import "@/styles/redesign.css";
import { useEffect, useRef, type ChangeEvent } from "react";
import Image from "next/image";
import {
  AlertCircle,
  ArrowRight,
  BadgeCheck,
  Clock3,
  FileCheck,
  Gift,
  Info,
  Loader2,
  Mail,
  Phone,
  SearchCheck,
  ShieldCheck,
  Users,
} from "lucide-react-redesign";
import { Logo } from "@/components/redesign/common/Logo";
import { Guilloche } from "@/components/redesign/common/Guilloche";
import { EmailText } from "@/components/redesign/common/EmailText";
import { TextField } from "@/components/redesign/forms/Field";
import { Footer } from "@/components/redesign/layout/Footer";
import { INTRO_STORAGE_KEY } from "@/components/redesign/layout/BrandIntro";
import { cn } from "@/lib/redesign/utils/cn";
import { TestimonialsSection } from "../home/TestimonialsSection";

/* Contact details and copy as on the original offer pages. */
const PHONE = { display: "+91-6358292349", href: "tel:+916358292349" };
const EMAIL = "support@passportsuvidha.com";

const FEATURES = [
  { icon: FileCheck, text: "Easy Online Application" },
  { icon: BadgeCheck, text: "Expert Passport Assistance" },
  { icon: SearchCheck, text: "Track Status Anytime" },
  { icon: ShieldCheck, text: "Trusted & Secure Service" },
];

export interface OfferService {
  id: string | number;
  service_code: string;
  service_name: string;
  // Values come from GET /services/passport and are shown exactly as returned
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  service_total_amount: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  service_charges: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  service_gst: any;
}

export interface OfferLandingProps {
  /** Used for element ids only. */
  offer: "cardoffer" | "staroffer" | "bumperoffer";
  services: OfferService[];
  selectedService: string | null;
  onSelectService: (code: string) => void;
  formData: { fullName: string; email: string; mobile: string };
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onMobileChange: (e: ChangeEvent<HTMLInputElement>) => void;
  errorMessage: string | null;
  loading: boolean;
  isValid: boolean;
  onSubmit: () => void;
}

/**
 * Shared presentation of the Card, Star and Bumper offer landing pages
 * (app/(legacy)/cardoffer, /staroffer, /bumperoffer). It renders only: each page keeps its own
 * service loading, validation, payment creation and gateway hand-off code, unchanged.
 * Styles come from the scoped redesign stylesheet (everything sits inside `.ps-site`).
 */
export function OfferLanding({
  offer,
  services,
  selectedService,
  onSelectService,
  formData,
  onChange,
  onMobileChange,
  errorMessage,
  loading,
  isValid,
  onSubmit,
}: OfferLandingProps) {
  const messageRef = useRef<HTMLDivElement>(null);

  // Bring the message into view (the original scrolled the window to y=700)
  useEffect(() => {
    if (errorMessage)
      messageRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
  }, [errorMessage]);

  // Visitors who start on an offer page have seen the brand: skip the first-visit intro
  // on the redesigned payment response page they return to.
  useEffect(() => {
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      /* storage unavailable */
    }
  }, []);

  // While a payment is in progress the message is a status update, not an error
  const isStatus = loading && !!errorMessage;

  return (
    <div className="ps-site flex min-h-screen flex-col bg-paper">
      {/* Offer header: logo and contact only, as on the original page */}
      <header className="border-b border-line-200 bg-white">
        <div className="container-wide flex h-[72px] items-center justify-between gap-4 sm:h-20">
          <Logo compact />
          <div className="flex items-center gap-2 sm:gap-5">
            <a
              href={PHONE.href}
              aria-label={`Call ${PHONE.display}`}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-line-200 px-3 text-small font-semibold text-navy-700 transition-colors duration-fast hover:border-navy-300 hover:bg-navy-50 sm:border-0 sm:px-0 sm:hover:bg-transparent sm:hover:underline"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden />
              <span className="hidden sm:inline">{PHONE.display}</span>
            </a>
            <a
              href={`mailto:${EMAIL}`}
              aria-label={`Email ${EMAIL}`}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-line-200 px-3 text-small font-semibold text-navy-700 transition-colors duration-fast hover:border-navy-300 hover:bg-navy-50 sm:border-0 sm:px-0 sm:hover:bg-transparent sm:hover:underline"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden />
              <span className="hidden lg:inline">
                <EmailText email={EMAIL} />
              </span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Heading band */}
        <section className="relative isolate overflow-hidden bg-navy-900 pb-28 pt-12 text-center sm:pb-32 sm:pt-16">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[radial-gradient(60%_90%_at_85%_0%,rgb(0_69_126/0.85),transparent_70%)]"
          />
          <div
            className="absolute -right-40 -top-48 -z-10 h-[560px] w-[560px]"
            aria-hidden
          >
            <Guilloche
              size={560}
              className="animate-slow-spin h-full w-full text-gold-400/[0.09]"
              strokeWidth={0.7}
            />
          </div>
          <div className="container-wide">
            <h1 className="text-display text-white">Passport Made Easy!</h1>
            <p className="mx-auto mt-3 max-w-xl text-body-lg text-navy-100/85">
              No queues. No confusion. Just smooth processing.
            </p>
          </div>
          <span
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-400/50 to-transparent"
          />
        </section>

        <div className="container-wide relative -mt-20 pb-16 sm:pb-20">
          <div className="mx-auto grid max-w-5xl overflow-hidden rounded-2xl border border-line-200 bg-white shadow-lg md:grid-cols-2">
            {/* Brand panel (below the form on phones, as in the original) */}
            <div className="relative isolate order-2 flex flex-col overflow-hidden bg-navy-800 p-6 text-white sm:p-8 md:order-1">
              <div
                className="absolute -bottom-24 -left-24 -z-10 h-72 w-72"
                aria-hidden
              >
                <Guilloche
                  size={288}
                  className="h-full w-full text-white/[0.07]"
                  strokeWidth={0.8}
                />
              </div>
              <h2 className="text-h2 text-white">Passport Made Easy</h2>
              <p className="mt-2 text-navy-100/85">
                Expert guidance from application to approval.
              </p>

              <dl className="mt-7 grid grid-cols-2 gap-3">
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-4">
                  <Users
                    className="h-5 w-5 shrink-0 text-gold-400"
                    aria-hidden
                  />
                  <div>
                    <dt className="sr-only">Applications</dt>
                    <dd className="font-bold text-white">5000+</dd>
                    <dd aria-hidden className="text-small text-navy-100/75">
                      Applications
                    </dd>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-4">
                  <Clock3
                    className="h-5 w-5 shrink-0 text-gold-400"
                    aria-hidden
                  />
                  <div>
                    <dt className="sr-only">Support</dt>
                    <dd className="font-bold text-white">24x7</dd>
                    <dd aria-hidden className="text-small text-navy-100/75">
                      Support
                    </dd>
                  </div>
                </div>
              </dl>

              <ul className="mt-7 space-y-3.5">
                {FEATURES.map((f) => (
                  <li key={f.text} className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-400/15 text-gold-400">
                      <f.icon className="h-4 w-4" aria-hidden />
                    </span>
                    <span className="font-medium">{f.text}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-1 items-end justify-center">
                <Image
                  src="/offer_img/offer_img1.png"
                  alt="Passport Holder"
                  width={250}
                  height={300}
                  className="h-auto w-[200px] object-contain drop-shadow-2xl sm:w-[230px]"
                  priority
                />
              </div>

              <p className="mt-5 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-small">
                <ShieldCheck
                  className="h-5 w-5 shrink-0 text-gold-400"
                  aria-hidden
                />
                Trusted Passport Consultancy Across India
              </p>
            </div>

            {/* Plan + details form */}
            <div className="order-1 p-6 sm:p-8 md:order-2">
              <fieldset>
                <legend className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-100 text-navy-900">
                    <Gift className="h-5 w-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-h3 text-ink-900">
                      Choose Your Passport Plan
                    </span>
                    <span className="mt-0.5 block text-small text-ink-500">
                      Select a service that suits your requirement
                    </span>
                  </span>
                </legend>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {services.length === 0
                    ? [0, 1].map((i) => (
                        <div
                          key={i}
                          aria-hidden
                          className="h-[118px] animate-pulse rounded-xl border border-line-200 bg-paper-alt"
                        />
                      ))
                    : services.map((service) => {
                        const isSelected =
                          selectedService === service.service_code;
                        return (
                          <label
                            key={service.id}
                            className={cn(
                              "relative flex cursor-pointer flex-col rounded-xl border p-4 transition-[border-color,background-color,box-shadow] duration-fast has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-navy-100",
                              isSelected
                                ? "border-navy-700 bg-navy-50/60 shadow-sm"
                                : "border-line-300 hover:border-navy-300",
                            )}
                          >
                            <span className="flex items-start justify-between gap-3">
                              <span className="whitespace-nowrap text-[1.375rem] font-bold leading-tight text-ink-900 tabular">
                                ₹{service.service_total_amount}
                              </span>
                              <input
                                type="radio"
                                name={`${offer}-service`}
                                value={service.service_code}
                                checked={isSelected}
                                onChange={() =>
                                  onSelectService(service.service_code)
                                }
                                className="mt-1 h-5 w-5 shrink-0 accent-navy-700"
                              />
                            </span>
                            <span className="mt-2 font-semibold leading-snug text-ink-900">
                              {service.service_name}
                            </span>
                            <span className="mt-2 text-[0.8125rem] text-ink-500">
                              ₹{service.service_charges + service.service_gst}{" "}
                              (Service Charges + GST)
                            </span>
                          </label>
                        );
                      })}
                </div>
              </fieldset>

              <div className="mt-7 space-y-5 border-t border-line-200 pt-6">
                {errorMessage && (
                  <div
                    ref={messageRef}
                    role={isStatus ? "status" : "alert"}
                    className={cn(
                      "flex items-start gap-2 rounded-lg border px-4 py-3 text-small font-medium",
                      isStatus
                        ? "border-navy-100 bg-navy-50 text-navy-800"
                        : "border-danger/30 bg-danger/5 text-danger",
                    )}
                  >
                    {isStatus ? (
                      <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                    ) : (
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden
                      />
                    )}
                    {errorMessage}
                  </div>
                )}

                <TextField
                  id={`${offer}-full-name`}
                  label="Full Name"
                  required
                  compact
                  name="fullName"
                  autoComplete="name"
                  value={formData.fullName}
                  onChange={onChange}
                  placeholder="Enter your full name"
                />
                <TextField
                  id={`${offer}-email`}
                  label="Email"
                  required
                  compact
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={onChange}
                  placeholder="john.doe@example.com"
                />
                <TextField
                  id={`${offer}-mobile`}
                  label="Mobile"
                  required
                  compact
                  name="mobile"
                  autoComplete="tel-national"
                  value={formData.mobile}
                  onChange={onMobileChange}
                  inputMode="numeric"
                  maxLength={10}
                  placeholder="Enter mobile number"
                />

                <button
                  type="button"
                  onClick={onSubmit}
                  disabled={!isValid || loading}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gold-400 px-6 text-base font-semibold text-navy-900 shadow-xs transition-[background-color,box-shadow,transform] duration-fast ease-brand hover:-translate-y-0.5 hover:bg-gold-500 hover:shadow-[0_10px_24px_-10px_rgb(240_200_0/0.75)] active:translate-y-px disabled:pointer-events-none disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                      Processing...
                    </>
                  ) : (
                    <>
                      Apply Now
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <TestimonialsSection />
      <Footer />
    </div>
  );
}
