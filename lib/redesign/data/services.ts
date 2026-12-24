import type { Service } from "@/lib/redesign/types/service";
import type { FaqItem } from "@/lib/redesign/types/faq";

/**
 * Services offered on the current site. Copy is adapted from passportsuvidha.com
 * (Services, Locations and Apply pages) and the Disclaimer.
 *
 * Consultancy fees and processing timelines are intentionally NOT stated —
 * the live pricing renders "₹NaN" and timelines are set by the government.
 * Add them once the client confirms.
 */

/** What our assistance covers — wording follows the Disclaimer's description of services. */
export const assistanceBenefits = {
  "normal-passport": [
    {
      title: "Document checklist guidance",
      text: "See clearly which identity proofs and photos you need to gather for your specific application before starting.",
    },
    {
      title: "Form-filling assistance",
      text: "Our experts help you fill out your application form accurately using the personal details you share with us.",
    },
    {
      title: "Appointment guidance",
      text: "Step-by-step help with booking and preparing for your visit to the Passport Seva Kendra.",
    },
    {
      title: "Expert support",
      text: "Connect with our advisors via phone or email whenever you have questions at any stage of your application.",
    },
  ],

  "tatkal-passport": [
    {
      title: "Document checklist guidance",
      text: "Know upfront which ID proofs and photographs to keep handy for your application category before you begin.",
    },
    {
      title: "Form-filling assistance",
      text: "Our team helps enter your information accurately on the application form using the details you share with us.",
    },
    {
      title: "Appointment guidance",
      text: "Step-by-step guidance to understand the process and schedule your Passport Seva Kendra appointment smoothly.",
    },
    {
      title: "Expert support",
      text: "Speak to our experts by phone or drop an email whenever you need answers at any point in your application.",
    },
  ],

  "reissue-passport": [
    {
      title: "Document checklist guidance",
      text: "See upfront which proofs and photos you need to keep handy for your reissue application before you get started.",
    },
    {
      title: "Form-filling assistance",
      text: "We go over your details carefully so your reissue form is filled out properly without any errors.",
    },
    {
      title: "Appointment guidance",
      text: "Clear help on how to book your Passport Seva Kendra slot and what to carry on your visit date.",
    },
    {
      title: "Expert support",
      text: "Call or email our team anytime you have a question or need clarity at any point in your application.",
    },
  ],
};

const sharedFaqs: FaqItem[] = [
  {
    id: "govt-fee",
    question: "Does your fee include the government passport fee?",
    answer:
      "No. Our fee is for consultancy only. Government passport fees are separate and are paid directly on the official government website.",
  },
  {
    id: "guarantee",
    question: "Can you guarantee that my passport will be issued?",
    answer:
      "No. Approval, verification, issuance and delivery are decided and carried out solely by the passport authorities. We provide guidance and assistance with your application.",
  },
];

export const services: Service[] = [
  {
    slug: "normal-passport",
    name: "Normal Passport",
    tagline: "Standard application",
    summary:
      "Ideal if you have time to plan ahead. Our team helps you complete the form, verify your documents, and schedule your appointment smoothly.",
    facts: [
      { label: "Booklet", value: "36 or 60 pages" },
      { label: "Validity", value: "10 years (adults)" },
    ],
    icon: "file-text",
    detail: {
      overviewTitle:
        "Step-by-step support for your normal passport application.",
      howItWorks: {
        title: "Four clear steps, with an expert beside you.",
        description:
          "A simple path from your first question to your passport office appointment.",
        steps: [
          {
            title: "Register",
            text: "Fill in your basic details and pick Normal, Tatkal, or Reissue, along with a 36 or 60-page booklet.",
          },
          {
            title: "Pay the consultancy fee",
            text: "Pay our service fee safely online. Keep in mind that official government fees are paid separately on the government portal.",
          },
          {
            title: "Share your documents",
            text: "Send over your ID, address, and birth date proofs plus your photos so our team can check them for you.",
          },
          {
            title: "Application guidance",
            text: "We help put your application details in order and guide you step by step as you book your appointment.",
          },
        ],
      },
      metaDescription:
        "Assistance with Normal passport applications — documents, form filling and appointment guidance. 36 or 60-page booklet.",
      overview: [
        "With standard processing speed, a Normal passport is ideal for applicants working on a regular schedule.",
        "Our team assists you in gathering valid documents, completing your application details accurately, and preparing for your appointment — so everything is sorted well before you go.",
      ],
      bestFor: [
        "First-time applicants with no urgent travel",
        "Planned holidays, study or work travel",
        "Applicants who want a 36 or 60-page booklet",
      ],
      benefits: assistanceBenefits["normal-passport"],
      requirementSets: ["fresh", "minor"],
      faqs: [
        {
          id: "normal-vs-tatkal",
          question: "How is a Normal passport different from Tatkal?",
          answer:
            "Normal applications follow standard processing with regular fees and suit planned travel. Tatkal is an expedited scheme with higher government fees for urgent requirements.",
        },
        ...sharedFaqs,
      ],
    },
  },
  {
    slug: "tatkal-passport",
    name: "Tatkal Passport",
    tagline: "Urgent application",
    summary:
      "Have an urgent international trip coming up? Get dedicated help organizing and preparing your paperwork for the Tatkal scheme.",
    facts: [
      { label: "Booklet", value: "36 or 60 pages" },
      { label: "Validity", value: "10 years (adults)" },
    ],
    isUrgent: true,
    icon: "zap",
    detail: {
      overviewTitle: "Helping you sort out your Tatkal passport application.",
      howItWorks: {
        title: "Four straightforward steps, with an advisor by your side.",
        description:
          "A clear route from your very first query to your passport appointment.",
        steps: [
          {
            title: "Register",
            text: "Share your basic details and choose Normal, Tatkal, or Reissue with either a 36 or 60-page booklet.",
          },
          {
            title: "Pay the consultancy fee",
            text: "Pay our consultancy fee through secure online methods. Official government fees are paid separately on the government portal.",
          },
          {
            title: "Share your documents",
            text: "Upload your identity, address, and date-of-birth proofs along with your photos for our expert to review.",
          },
          {
            title: "Application guidance",
            text: "Our Expert help prepare your application details and walk you through booking your appointment slot.",
          },
        ],
      },
      metaDescription:
        "Assistance with Tatkal (urgent) passport applications — documents, form filling and appointment guidance.",
      overview: [
        "Have an urgent trip abroad coming up? The Tatkal scheme speeds up processing for last-minute passport needs, though it comes with higher government fees",
        "When you are short on time, getting your paperwork and form right on the first try really matters. Our team helps you put together a complete file and walks you through your appointment step by step.",
      ],
      bestFor: [
        "Urgent international travel",
        "Applicants who need their application prepared quickly",
        "Fresh applications and reissues under the Tatkal scheme",
      ],
      benefits: assistanceBenefits["tatkal-passport"],
      requirementSets: ["fresh", "reissue"],
      faqs: [
        {
          id: "tatkal-fees",
          question: "Are Tatkal government fees higher?",
          answer:
            "Yes — the Tatkal scheme carries higher government fees than Normal processing. Government fees are paid separately on the official portal.",
        },
        ...sharedFaqs,
      ],
    },
  },
  {
    slug: "reissue-passport",
    name: "Reissue Passport",
    tagline: "Renew or update",
    summary:
      "Extend an expiring passport or correct personal details, with step-by-step guidance available under both Normal and Tatkal schemes.",
    facts: [
      { label: "Booklet", value: "36 or 60 pages" },
      { label: "Scheme", value: "Normal or Tatkal" },
    ],
    icon: "refresh",
    detail: {
      overviewTitle: "Step-by-step help for your reissue passport application.",
      howItWorks: {
        title: "Four simple steps, with expert guidance throughout.",
        description:
          "A clear process from registration to preparing for your passport reissue appointment.",
        steps: [
          {
            title: "Register",
            text: "Share your basic info and select Normal, Tatkal, or Reissue with either a 36 or 60-page booklet.",
          },
          {
            title: "Pay the consultancy fee",
            text: "Complete our service fee payment through secure online options. Official government fees are paid separately on the government portal.",
          },
          {
            title: "Share your documents",
            text: "Upload your identity, address, and birth date proofs plus your photos for our expert to verify.",
          },
          {
            title: "Application guidance",
            text: "Our advisors help prepare your application details and walk you through scheduling your appointment slot.",
          },
        ],
      },
      metaDescription:
        "Assistance with passport reissue and renewal — documents, form filling and appointment guidance under Normal or Tatkal.",
      overview: [
        "Renew an expiring passport or change your personal details without the usual hassle. Depending on how soon you need it, you can apply for a reissue under either the Normal or Tatkal scheme.",
        "We walk you through gathering the right paperwork — including your original passport, filling out the form properly, and getting ready for your appointment.",
      ],
      bestFor: [
        "Passports that are expiring or have expired",
        "Updating personal details",
        "Applicants who need a new 36 or 60-page booklet",
      ],
      benefits: assistanceBenefits["reissue-passport"],
      requirementSets: ["reissue"],
      faqs: [
        {
          id: "reissue-scheme",
          question: "Can I apply for a reissue under Tatkal?",
          answer:
            "Yes. A reissue can be applied for under either the Normal or the Tatkal scheme.",
        },
        ...sharedFaqs,
      ],
    },
  },
];

export const getServiceBySlug = (slug: string) =>
  services.find((s) => s.slug === slug);
