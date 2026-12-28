"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  Calculator,
  IndianRupee,
  RotateCcw,
  ReceiptText,
  Landmark,
  Info,
  ShieldCheck,
  FileCheck,
  Globe,
  Fingerprint,
  Baby,
  UsersRound,
  FileText,
  ClipboardList,
  UserRound,
  BookOpen,
} from "lucide-react-redesign";
import { PageHero } from "@/components/redesign/common/PageHero";
import { Button } from "@/components/redesign/common/Button";
import { ChoiceGroup, SelectField } from "@/components/redesign/forms/Field";
import { Section, SectionHeading } from "@/components/redesign/common/Section";
import { Accordion } from "@/components/redesign/common/Accordion";
import { Reveal } from "@/components/redesign/common/Reveal";
import { passportFeeFaqs } from "@/lib/redesign/data/faqs";

import {
  otherPassportServices,
  paymentRules,
  commonMistakes,
  replacementFees,
  feeConcessions,
  howItWorks,
  feeFactors,
} from "@/lib/redesign/data/feeCalculator";

/*
 * Passport Fee Calculator — redesigned presentation of app/(legacy)/feeCalculator.
 * The fee table, option lists, visibility rules, field resets and the calculation are the
 * original page's code, unchanged. Amounts are the government fees configured in the original.
 */
interface FeeData {
  service_gov_amount: number;
  service_charges: number;
  service_gst: number;
  service_total_amount: number;
}

interface FormData {
  applicationType: string;
  serviceType: string;
  ageGroup: string;
  bookletPages: string;
  validity: string;
  scheme: string;
}

const feeConfig = {
  "18_above": {
    "36": { NP: 2500, TP: 5000 },
    "60": { NP: 3500, TP: 6000 },
  },

  "15_18": {
    "5_year": {
      NP: 1750,
      TP: 4250,
    },

    till_18: {
      "36": { NP: 2500, TP: 5000 },
      "60": { NP: 3500, TP: 6000 },
    },
  },

  below_15: {
    NP: 1750,
    TP: 4250,
  },
} as const;

const applicationTypeOptions = [{ value: "passport", label: "Passport" }];
const serviceTypeOptions = [{ value: "fresh", label: "Fresh Passport" }];

const ageOptions = [
  { value: "18_above", label: "18 Years & Above" },
  { value: "15_18", label: "15–18 Years" },
  { value: "below_15", label: "Below 15 Years" },
];

const bookletOptions = [
  { value: "36", label: "36 Pages" },
  { value: "60", label: "60 Pages" },
];

const validityOptions = [
  {
    value: "5_year",
    label: "5 Years Validity / Till Age 18",
  },
  {
    value: "till_18",
    label: "10 Years Validity",
  },
];

const schemeOptions = [
  { value: "NP", label: "Normal" },
  { value: "TP", label: "Tatkal" },
];

const labelOf = (
  options: Array<{ value: string; label: string }>,
  value: string,
) => options.find((o) => o.value === value)?.label;

export default function FeeCalculatorPage() {
  const initialState: FormData = {
    applicationType: "",
    serviceType: "",
    ageGroup: "",
    bookletPages: "",
    validity: "",
    scheme: "",
  };

  const [formData, setFormData] = useState(initialState);
  const [fee, setFeeData] = useState<FeeData | null>(null);
  const [error, setError] = useState("");
  const [activeFactor, setActiveFactor] = useState(0);
  const active = feeFactors[activeFactor];

  // On one-column layouts the result sits below the form: bring it into view once calculated
  const resultRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (fee && window.matchMedia("(max-width: 1023px)").matches)
      resultRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
  }, [fee]);

  const showServiceType = formData.applicationType === "passport";
  const showAge = !!formData.serviceType;
  const showValidity = formData.ageGroup === "15_18";

  const showBooklet =
    formData.ageGroup === "18_above" ||
    (formData.ageGroup === "15_18" && formData.validity === "till_18");

  const showScheme = useMemo(() => {
    if (formData.ageGroup === "18_above") {
      return !!formData.bookletPages;
    }

    if (formData.ageGroup === "15_18") {
      return formData.validity === "till_18"
        ? !!formData.bookletPages
        : !!formData.validity;
    }

    return formData.ageGroup === "below_15";
  }, [formData]);

  const canCalculate = useMemo(() => {
    if (
      !formData.applicationType ||
      !formData.serviceType ||
      !formData.ageGroup
    ) {
      return false;
    }

    if (formData.ageGroup === "18_above") {
      return !!formData.bookletPages && !!formData.scheme;
    }

    if (formData.ageGroup === "15_18") {
      if (formData.validity === "5_year") {
        return !!formData.scheme;
      }

      return (
        !!formData.validity && !!formData.bookletPages && !!formData.scheme
      );
    }

    if (formData.ageGroup === "below_15") {
      return !!formData.scheme;
    }

    return false;
  }, [formData]);

  const updateField = (key: keyof FormData, value: string) => {
    setFeeData(null);

    setFormData((prev) => {
      const updated = { ...prev, [key]: value };

      switch (key) {
        case "applicationType":
          updated.serviceType = "";
          updated.ageGroup = "";
          updated.bookletPages = "";
          updated.validity = "";
          updated.scheme = "";
          break;

        case "serviceType":
          updated.ageGroup = "";
          updated.bookletPages = "";
          updated.validity = "";
          updated.scheme = "";
          break;

        case "ageGroup":
          updated.bookletPages = "";
          updated.validity = "";
          updated.scheme = "";
          break;

        case "validity":
          updated.bookletPages = "";
          updated.scheme = "";
          break;

        case "bookletPages":
          updated.scheme = "";
          break;
      }

      return updated;
    });
  };

  const getFeeAmount = () => {
    const { ageGroup, validity, bookletPages, scheme } = formData;

    if (!scheme) return 0;

    switch (ageGroup) {
      case "18_above":
        return feeConfig["18_above"][
          bookletPages as keyof (typeof feeConfig)["18_above"]
        ]?.[scheme as "NP" | "TP"];

      case "15_18":
        if (validity === "5_year") {
          return feeConfig["15_18"]["5_year"][scheme as "NP" | "TP"];
        }

        return feeConfig["15_18"]["till_18"][bookletPages as "36" | "60"]?.[
          scheme as "NP" | "TP"
        ];

      case "below_15":
        return feeConfig["below_15"][scheme as "NP" | "TP"];

      default:
        return 0;
    }
  };

  const clearAll = () => {
    setFeeData(null);
    setFormData(initialState);
  };

  const handleSubmit = () => {
    const amount = getFeeAmount();

    if (!amount) {
      setError("Invalid fee selection");
      return;
    }

    setFeeData({
      service_gov_amount: amount,
      service_charges: 0,
      service_gst: 0,
      service_total_amount: amount,
    });
  };

  // Read-only summary of the current selection (labels from the option lists above)
  const summary = [
    {
      label: "Application Type",
      value: labelOf(applicationTypeOptions, formData.applicationType),
    },
    {
      label: "Type of Service",
      value: labelOf(serviceTypeOptions, formData.serviceType),
    },
    { label: "Applicant Age", value: labelOf(ageOptions, formData.ageGroup) },
    {
      label: "Validity",
      value: showValidity
        ? labelOf(validityOptions, formData.validity)
        : undefined,
      hidden: !showValidity,
    },
    {
      label: "Number of Pages",
      value: showBooklet
        ? labelOf(bookletOptions, formData.bookletPages)
        : undefined,
      hidden: !showBooklet,
    },
    { label: "Scheme", value: labelOf(schemeOptions, formData.scheme) },
  ].filter((r) => !r.hidden);

  const serviceIcons = [ShieldCheck, FileCheck, Globe, Fingerprint];

  return (
    <>
      <PageHero
        tone="navy"
        breadcrumbs={[{ label: "Passport Fee Calculator" }]}
        eyebrow="Fee calculator"
        title="Passport Fee Calculator"
        description="Instantly calculate applicable passport fees based on applicant details and service type"
      />
      <Section labelledBy="story-title">
        <div className="container-wide grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionHeading
            id="story-title"
            eyebrow="Passport Fee Guide"
            title="Everything You Need to Know Before Calculating Your Indian Passport Fee"
            className="!mb-0"
          />
          <Reveal className="space-y-5 text-body-lg text-ink-500">
            <p>
              Applying for an Indian passport involves a few key choices—such as
              selecting the right application type, picking a booklet size, and
              deciding between standard or urgent processing. Because each of
              these choices affects your applicable government fee, knowing how
              the system works helps you pick the exact right options before
              paying online.
            </p>
            <p>
              Use our <b>Passport Fee Calculator</b> above to check the
              applicable official fee for your specific profile. Below, we walk
              you through what each selection means, how age and validity rules
              work, which applicants qualify for special fee concessions, and
              how to avoid common mistakes during online payment.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section
        tone="soft"
        labelledBy="fee-guide-title"
        className="overflow-hidden"
      >
        <div className="container-wide">
          <SectionHeading
            id="fee-guide-title"
            eyebrow={howItWorks.eyebrow}
            title={howItWorks.title}
            description={howItWorks.description}
            align="center"
          />

          <ol className="relative grid gap-0 lg:grid-cols-5 lg:gap-5">
            {/* Connecting dashed line - desktop */}
            <span
              aria-hidden
              className="absolute left-[12.5%] right-[12.5%] top-7 hidden border-t-2 border-dashed border-navy-200 lg:block"
            />

            {howItWorks.steps.map((step, i) => {
              const stepIcons = [
                FileText,
                ClipboardList,
                UserRound,
                BookOpen,
                Calculator,
              ];

              const Icon = stepIcons[i];

              return (
                <Reveal
                  as="li"
                  key={step.title}
                  delay={i * 90}
                  className="relative flex gap-4 pb-8 last:pb-0 lg:flex-col lg:items-center lg:pb-0 lg:text-center"
                >
                  {/* Vertical dashed line - mobile/tablet */}
                  {i < howItWorks.steps.length - 1 && (
                    <span
                      aria-hidden
                      className="absolute bottom-0 left-7 top-14 border-l-2 border-dashed border-navy-200 lg:hidden"
                    />
                  )}

                  {/* Icon circle */}
                  <div className="group/step relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white text-navy-700 shadow-sm ring-2 ring-navy-700 transition-colors duration-base hover:bg-navy-700 hover:text-gold-400">
                    <Icon
                      className="h-[22px] w-[22px]"
                      strokeWidth={1.75}
                      aria-hidden
                    />

                    {/* Step number */}
                    <span className="absolute -right-1.5 -top-1.5 grid h-6 w-6 place-items-center rounded-full bg-gold-400 text-[0.75rem] font-bold text-navy-900 tabular">
                      {i + 1}
                    </span>
                  </div>

                  {/* Step content */}
                  <div className="pt-1 lg:mt-5 lg:pt-0">
                    <h3 className="text-h3">
                      <span className="sr-only">Step {i + 1}: </span>
                      {step.title}
                    </h3>

                    <p className="mt-1.5 text-[0.875rem] leading-relaxed text-ink-500 lg:mx-auto lg:max-w-[210px]">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </Section>

      <Section tone="white" labelledBy="fee-factors-title">
        <div className="container-wide">
          <SectionHeading
            id="fee-factors-title"
            eyebrow="Passport Fee Guide"
            title="Understanding the Four Factors That Determine Your Fee"
            description="Whenever you apply through the official Passport Seva system, your applicable fee depends on four main selections. Choosing the wrong option can lead to delays at the Passport Seva Kendra (PSK) or require you to submit a fresh application."
          />

          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {/* Left sidebar */}
            <div className="flex flex-col self-start gap-2 rounded-xl bg-navy-50 p-3 md:col-span-1">
              {feeFactors.map((factor, index) => (
                <button
                  key={factor.number}
                  type="button"
                  onClick={() => setActiveFactor(index)}
                  aria-pressed={activeFactor === index}
                  className={`flex items-center gap-3 rounded-lg border px-4 py-4 text-left transition-all ${
                    activeFactor === index
                      ? "border-navy-700 bg-navy-700 text-white shadow-sm"
                      : "border-transparent bg-white text-ink-700 hover:border-navy-200 hover:bg-white"
                  }`}
                >
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-md text-xs font-bold ${
                      activeFactor === index
                        ? "bg-gold-400 text-navy-900"
                        : "bg-navy-50 text-navy-700"
                    }`}
                  >
                    {factor.number}
                  </span>

                  <span className="text-sm font-semibold">{factor.label}</span>

                  <span
                    className={`ml-auto text-lg ${
                      activeFactor === index ? "text-gold-400" : "text-ink-500"
                    }`}
                  >
                    {activeFactor === index ? "−" : "+"}
                  </span>
                </button>
              ))}
            </div>

            {/* Right active content */}
            <div
              key={active.number}
              className="min-w-0 rounded-xl border border-line-200 bg-white p-5 sm:p-6 md:col-span-2"
            >
              <div className="flex items-start gap-3">
                <span className="text-3xl font-bold text-navy-500">
                  {active.number}
                </span>

                <div>
                  <h3 className="text-h3 font-semibold text-ink-900">
                    {active.title}
                  </h3>

                  {active.intro && (
                    <p className="mt-2 text-small leading-relaxed text-ink-500">
                      {active.intro}
                    </p>
                  )}
                </div>
              </div>

              <div
                className={`mt-6 flex flex-col gap-5 ${
                  active.items.length === 2
                    ? "sm:flex-row sm:gap-7"
                    : "md:flex-row md:gap-6"
                }`}
              >
                {active.items.map((item) => (
                  <div key={item.title} className="min-w-0 flex-1">
                    <h4 className="text-sm font-semibold text-navy-700">
                      {item.title}
                    </h4>

                    <p className="mt-1.5 text-small leading-relaxed text-ink-500">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="alt" labelledBy="fee-concessions-title">
        <div className="container-wide">
          <SectionHeading
            id="fee-concessions-title"
            eyebrow={feeConcessions.eyebrow}
            title={feeConcessions.title}
            description={feeConcessions.description}
          />

          <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
            {/* Eligible age groups */}
            <Reveal className="rounded-xl border border-line-200 bg-white p-4 sm:p-5">
              <h3 className="mb-4 font-semibold text-ink-900">
                Eligible Age Groups
              </h3>

              <div className="grid gap-3">
                {feeConcessions.ageGroups.map((group, i) => {
                  const Icon = i === 0 ? Baby : UsersRound;

                  return (
                    <div
                      key={group.title}
                      className="flex items-center gap-3 rounded-lg bg-navy-50 p-3"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white text-navy-700">
                        <Icon
                          className="h-5 w-5"
                          strokeWidth={1.75}
                          aria-hidden
                        />
                      </span>

                      <div>
                        <h4 className="font-semibold text-ink-900">
                          {group.title}
                        </h4>
                        <p className="mt-1 text-small text-ink-500">
                          {group.age}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>

            {/* Concession rules */}
            <Reveal delay={120}>
              <div className="h-full rounded-xl border border-line-200 bg-white p-4 sm:p-5">
                <div className="mb-4 flex items-center gap-2">
                  <Info className="h-5 w-5 shrink-0 text-navy-700" />
                  <h3 className="font-semibold text-ink-900">
                    {feeConcessions.rulesTitle}
                  </h3>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {feeConcessions.rules.map((rule) => (
                    <div
                      key={rule.title}
                      className="border-t border-line-200 pt-3"
                    >
                      <h4 className="font-semibold text-ink-900">
                        {rule.title}
                      </h4>
                      <p className="mt-1.5 text-small leading-relaxed text-ink-500">
                        {rule.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section tone="white" labelledBy="replacement-fees-title">
        <div className="container-wide">
          <div className="flex flex-col gap-5 md:flex-row md:items-start md:gap-10">
            {/* Left: Title */}
            <div className="w-full md:w-1/2">
              <SectionHeading
                id="replacement-fees-title"
                eyebrow={replacementFees.eyebrow}
                title={replacementFees.title}
                // description={replacementFees.description}
              />
            </div>

            {/* Right: Content */}
            <div className="w-full md:w-1/2">
              <p className="text-small leading-relaxed text-ink-700 mb-3">
                {replacementFees.description}
              </p>
              <p className="text-small leading-relaxed text-ink-700">
                {replacementFees.details}
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="brand" labelledBy="other-services-title">
        <div className="container-wide">
          <SectionHeading
            id="other-services-title"
            eyebrow="Beyond Regular Passports"
            title="Other Passport Seva Services Covered"
            description="Beyond regular travel booklets, the official Passport Seva portal processes several supporting certificates and verification services for Indian citizens."
            align="center"
            onDark
          />

          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {otherPassportServices.map((service, i) => {
              const Icon = serviceIcons[i];

              return (
                <Reveal
                  as="li"
                  key={service.title}
                  delay={i * 70}
                  className="rounded-2xl border border-line-200 bg-white p-6"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy-50 text-navy-700">
                    <Icon
                      className="h-[22px] w-[22px]"
                      strokeWidth={1.75}
                      aria-hidden
                    />
                  </span>

                  <h3 className="mt-5 text-[1.125rem] font-semibold text-ink-900">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-ink-500">{service.text}</p>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </Section>

      <Section tone="alt" labelledBy="fees-title">
        <div className="container-wide">
          <SectionHeading
            id="fees-title"
            eyebrow="Fees"
            title="Government Passport Fee vs. Passport Suvidha Consultancy Fee"
            description="At Passport Suvidha, we believe in complete clarity before you start your application. It helps to understand how government payments and our consultancy services work separately:"
          />

          {/* Fee comparison */}
          <div className="flex flex-col gap-5 md:flex-row">
            {/* Government Passport Fee */}
            <Reveal className="flex flex-1 items-start gap-4 rounded-xl border border-line-200 bg-white p-4 sm:p-5">
              <Landmark
                className="mt-1 h-6 w-6 shrink-0 text-navy-700"
                strokeWidth={1.75}
                aria-hidden
              />

              <div>
                <h3 className="text-base font-semibold text-ink-900">
                  Government Passport Fee
                </h3>
                <p className="mt-2 text-small leading-relaxed text-ink-500">
                  Determined solely by the Government of India and paid directly
                  on the official Passport Seva portal to unlock appointment
                  scheduling at a Passport Seva Kendra (PSK) or Post Office
                  Passport Seva Kendra (POPSK).
                </p>
              </div>
            </Reveal>

            {/* Passport Suvidha Consultancy Fee */}
            <Reveal
              delay={80}
              className="flex flex-1 items-start gap-4 rounded-xl border border-line-200 bg-white p-4 sm:p-5"
            >
              <ReceiptText
                className="mt-1 h-6 w-6 shrink-0 text-navy-700"
                strokeWidth={1.75}
                aria-hidden
              />

              <div>
                <h3 className="text-base font-semibold text-ink-900">
                  Passport Suvidha Consultancy Fee
                </h3>
                <p className="mt-2 text-small leading-relaxed text-ink-500">
                  A separate service fee charged strictly for our personal
                  guidance and assistance. Our team helps verify your identity,
                  address, and date-of-birth documents beforehand, assists you
                  in completing your form accurately, and walks you through
                  booking your appointment.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Disclaimer */}
          <Reveal delay={160}>
            <div className="mt-4 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
              <Info
                className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
                strokeWidth={1.75}
                aria-hidden
              />

              <p className="text-small leading-relaxed text-amber-900/80">
                <strong className="text-amber-900">
                  Important Disclaimer:{" "}
                </strong>
                Paying a consultancy fee does not cover official government
                charges, nor does it provide priority slots, guaranteed
                approval, or faster government processing. All verification and
                passport issuance decisions remain entirely with the Government
                of India.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section labelledBy="payment-rules-title">
        <div className="container-wide">
          <SectionHeading
            id="payment-rules-title"
            eyebrow={paymentRules.eyebrow}
            title={paymentRules.title}
            description={paymentRules.description}
          />

          <ul className="grid gap-x-10 gap-y-2 md:grid-cols-2">
            {paymentRules.items.map((item, i) => (
              <Reveal
                as="li"
                key={item.title}
                delay={i * 60}
                className="flex gap-5 border-t border-line-200 py-7"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-navy-50 text-navy-700">
                  <item.icon
                    className="h-[22px] w-[22px]"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                </span>

                <div>
                  <h3 className="text-[1.125rem] font-semibold text-ink-900">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-ink-500">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="soft" labelledBy="mistakes-title">
        <div className="container-wide">
          <SectionHeading
            id="mistakes-title"
            eyebrow={commonMistakes.eyebrow}
            title={commonMistakes.title}
            align="center"
          />

          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {commonMistakes.pillars.map((p, i) => (
              <Reveal
                as="li"
                key={p.title}
                delay={i * 80}
                className="rounded-2xl border border-line-200 bg-white p-6"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy-700 text-gold-400">
                  <p.icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
                </span>

                <h3 className="mt-6 text-h3">{p.title}</h3>

                <p className="mt-3 text-ink-500">{p.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      <Section labelledBy="fee-faq-title">
        <div className="container-wide grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            id="fee-faq-title"
            eyebrow="PASSPORT FEE FAQS"
            title="Frequently asked questions."
            description="Find answers to common questions about passport fees, payments, appointment cancellations and fee concessions."
            className="!mb-0"
          />

          <Reveal>
            <Accordion
              items={passportFeeFaqs.map((f) => ({
                id: f.id,
                title: f.question,
                content: <p>{f.answer}</p>,
              }))}
              defaultOpen={[passportFeeFaqs[0].id]}
            />
          </Reveal>
        </div>
      </Section>

      <div className="container-wide py-12 lg:py-16">
        <div className="mb-8">
          <SectionHeading
            id="passport-fee-calculator-title"
            eyebrow="Calculate Your Fees"
            title="Passport Fee Calculator"
            description="Select your application details to calculate the applicable government passport fee."
          />
        </div>
        <div>
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-10">
            <form
              className="rounded-2xl border border-line-200 bg-white p-6 shadow-md sm:p-8"
              aria-labelledby="fee-form-title"
              onSubmit={(e) => {
                e.preventDefault();
                if (canCalculate) handleSubmit();
              }}
            >
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-50 text-navy-700">
                  <Calculator className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h2 id="fee-form-title" className="text-h3">
                    Applicant details
                  </h2>
                  <p className="mt-1 text-small text-ink-500">
                    Fields marked * are required. More options appear as you
                    choose.
                  </p>
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-6 flex items-start gap-2 rounded-lg border border-danger/30 bg-danger/5 px-4 py-3 text-small font-medium text-danger"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden
                  />
                  {error}
                </p>
              )}

              <div className="mt-6 grid gap-5 md:grid-cols-2">
                <SelectField
                  id="fee-application-type"
                  label="Application Type"
                  required
                  placeholder="Select Application Type"
                  options={applicationTypeOptions}
                  value={formData.applicationType}
                  onChange={(e) =>
                    updateField("applicationType", e.target.value)
                  }
                />
                {showServiceType && (
                  <SelectField
                    id="fee-service-type"
                    label="Type of Service"
                    required
                    placeholder="Select Service Type"
                    options={serviceTypeOptions}
                    value={formData.serviceType}
                    onChange={(e) => updateField("serviceType", e.target.value)}
                  />
                )}
              </div>

              <div className="mt-6 space-y-6 border-t border-line-200 pt-6 empty:hidden">
                {showAge && (
                  <ChoiceGroup
                    name="fee-age"
                    legend="Applicant Age"
                    required
                    columns={3}
                    options={ageOptions}
                    value={formData.ageGroup}
                    onChange={(v) => updateField("ageGroup", v)}
                  />
                )}

                {showBooklet && (
                  <ChoiceGroup
                    name="fee-booklet"
                    legend="Number of Pages"
                    required
                    options={bookletOptions}
                    value={formData.bookletPages}
                    onChange={(v) => updateField("bookletPages", v)}
                  />
                )}

                {showValidity && (
                  <ChoiceGroup
                    name="fee-validity"
                    legend="Validity"
                    required
                    options={validityOptions}
                    value={formData.validity}
                    onChange={(v) => updateField("validity", v)}
                  />
                )}

                {showScheme && (
                  <ChoiceGroup
                    name="fee-scheme"
                    legend="Scheme"
                    required
                    options={schemeOptions}
                    value={formData.scheme}
                    onChange={(v) => updateField("scheme", v)}
                  />
                )}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  type="submit"
                  variant="secondary"
                  size="lg"
                  className="sm:min-w-[200px]"
                  disabled={!canCalculate}
                >
                  Calculate Fee
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={clearAll}
                  iconLeft={<RotateCcw className="h-4 w-4" aria-hidden />}
                >
                  Clear
                </Button>
              </div>
            </form>

            {/* Result */}
            <aside
              aria-labelledby="fee-result-title"
              className="overflow-hidden rounded-2xl border border-line-200 bg-paper-alt lg:sticky lg:top-28"
            >
              <div className="p-6 sm:p-8">
                <h2 id="fee-result-title" className="text-h3">
                  Fee summary
                </h2>
                <dl className="mt-5 divide-y divide-line-200 text-[0.9375rem]">
                  {summary.map((r) => (
                    <div
                      key={r.label}
                      className="flex items-baseline justify-between gap-4 py-2.5"
                    >
                      <dt className="text-ink-500">{r.label}</dt>
                      <dd className="text-right font-semibold text-ink-900">
                        {r.value ?? (
                          <span className="font-normal text-ink-400">—</span>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div
                ref={resultRef}
                aria-live="polite"
                className="border-t border-line-200 bg-white p-6 sm:p-8"
              >
                {fee ? (
                  <div className="rounded-xl border border-success/30 bg-success/5 p-5">
                    <p className="flex items-center gap-2 text-small font-semibold text-success">
                      <IndianRupee className="h-4 w-4" aria-hidden />
                      Government Fees :
                    </p>
                    <p className="mt-1 text-h1 text-ink-900 tabular">
                      ₹{fee.service_gov_amount.toLocaleString("en-IN")}
                    </p>
                  </div>
                ) : (
                  <p className="text-small text-ink-500">
                    Complete the required fields and select Calculate Fee to see
                    the fee.
                  </p>
                )}
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
