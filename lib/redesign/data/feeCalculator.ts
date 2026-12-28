import {
  CreditCard,
  ShieldAlert,
  CalendarCheck,
  Clock,
  FileWarning,
  ClipboardCheck,
  BookOpen,
} from "lucide-react-redesign";

export const otherPassportServices = [
  {
    title: "Police Clearance Certificate (PCC)",
    text: "Commonly required for long-term employment visas, permanent residency, or immigration abroad. PCC applications are processed only under the Normal scheme, Tatkal is not available.",
  },
  {
    title: "Surrender Certificate",
    text: "Required for former Indian citizens who have acquired foreign nationality and need to formally renounce their Indian citizenship and surrender their last Indian passport.",
  },
  {
    title: "Global Entry Program (GEP) Verification",
    text: "Background verification for Indian citizens applying for expedited U.S. customs clearance through the Global Entry Program.",
  },
  {
    title: "Identity Certificate",
    text: "Issued in specific cases to stateless persons or Tibetan refugees residing in India.",
  },
];

export const howItWorks = {
  eyebrow: "Fee Calculator Guide",
  title: "How to Use the Passport Fee Calculator",
  description:
    "Our calculator is designed to give you a quick, clear breakdown of official government charges without digging through complicated circulars. Follow these simple steps:",
  steps: [
    {
      title: "Select Your Application Type",
      description:
        "Start by choosing whether you need a standard Passport or a related service such as a Police Clearance Certificate (PCC), Identity Certificate, or Surrender Certificate.",
    },
    {
      title: "Choose the Type of Service",
      description:
        "Indicate whether you are applying for a Fresh Passport (first-time applicants) or a Re-issue of Passport (renewing an expiring passport, replacing a lost or damaged booklet, or updating personal details).",
    },
    {
      title: "Pick the Applicant’s Age Group",
      description:
        "Government fee tiers depend on whether the applicant is a minor (below 15 years, or between 15 and 18 years) or an adult (18 years and older).",
    },
    {
      title: "Select Booklet Size & Processing Scheme",
      description:
        "Choose between a 36-page or 60-page booklet, and select either the Normal scheme or the urgent Tatkal scheme.",
    },
    {
      title: "Click Calculate Fee",
      description:
        "Your applicable government fee summary will appear immediately on screen so you can plan your application confidently.",
    },
  ],
};

export const paymentRules = {
  eyebrow: "Payment Guidelines",
  title: "Rules & Tips for Online Passport Fee Payment",
  description:
    "Paying your fee online is required before you can select an appointment date and time at your nearest PSK or POPSK. Keep these practical rules in mind:",
  items: [
    {
      title: "Accepted Payment Modes",
      text: "The official portal supports UPI, Debit Cards, Credit Cards, and Internet Banking across major Indian banks.",
      icon: CreditCard,
    },
    {
      title: "Non-Refundable Policy",
      text: "Once paid on the government portal, passport fees are strictly non-refundable. A fee paid against one Application Reference Number (ARN) also cannot be transferred to another applicant or a new ARN.",
      icon: ShieldAlert,
    },
    {
      title: "Appointment Rescheduling Limits",
      text: "If your plans change after booking an appointment, you can reschedule your visit without paying again—up to three times for a Normal application, and only once for a Tatkal application.",
      icon: CalendarCheck,
    },
    {
      title: "Check Pending Transactions First",
      text: "If money is debited from your bank account during a network glitch or page timeout, avoid making a second payment immediately. Wait and check the payment status on the portal so you do not end up paying twice for the same application.",
      icon: Clock,
    },
  ],
};

export const commonMistakes = {
  eyebrow: "Important Tips",
  title: "Common Mistakes to Avoid When Calculating & Paying Fees",
  pillars: [
    {
      title: 'Applying as "Fresh" When You Had an Old Passport',
      text: "Even if your previous passport expired 15 or 20 years ago, always apply under Re-issue and provide your old passport details.",
      icon: FileWarning,
    },
    {
      title: "Choosing Tatkal Without Verifying Document Readiness",
      text: "Tatkal applications require specific, ready-to-verify documents. If your case is downgraded from Tatkal to Normal at the passport office counter due to incomplete paperwork or eligibility rules, the extra Tatkal fee is not refunded.",
      icon: ClipboardCheck,
    },
    {
      title: "Underestimating Travel Frequency",
      text: "Frequent flyers who pick a 36-page booklet often fill up their pages within a few years and must pay for a full re-issue early. Choosing 60 pages upfront avoids that hassle.",
      icon: BookOpen,
    },
  ],
};

export const replacementFees = {
  eyebrow: "Passport Re-issue",
  title: "Replacement Fees for Lost, Damaged, or Stolen Passports",
  description:
    "If your current passport has been misplaced, stolen, or physically damaged (such as torn pages, water damage, or unreadable personal details), you must apply under the Re-issue category and specify the exact reason.",
  details:
    "Government fees for replacing a lost or damaged passport are noticeably higher than those for a routine expiry renewal. In addition, lost passport applications require a formal police report (FIR or Lost Report) and an affidavit explaining how the booklet went missing. Selecting a standard renewal option when your passport is actually damaged or missing will result in your file being held up at the verification counter.",
};

export const feeConcessions = {
  eyebrow: "Government Fee Benefits",
  title: "Special Fee Concessions for Children and Senior Citizens",
  description:
    "The Ministry of External Affairs (MEA) provides a percentage-based fee concession for two specific age groups:",

  ageGroups: [
    {
      title: "Young Children",
      age: "8 years and below",
    },
    {
      title: "Senior Citizens",
      age: "Above 60 years",
    },
  ],

  rulesTitle: "Important Rules to Remember About This Concession",
  rules: [
    {
      title: "Applies to Fresh Applications Only",
      text: "This discount is available only when applying for a Fresh Passport. If a senior citizen or young child is renewing an existing passport or applying for a Re-issue, standard full rates apply.",
    },
    {
      title: "Applies to Base Fee Only",
      text: "If an eligible child or senior citizen applies under the Tatkal scheme, the concession applies solely to the basic passport fee and does not reduce the additional Tatkal urgency charge.",
    },
  ],
};

export const feeFactors = [
  {
    number: "01",
    label: "Application Type",
    title: "Fresh Passport vs. Re-issue of Passport",
    items: [
      {
        title: "Fresh Passport",
        text: "Reserved strictly for individuals who have never held an Indian passport before. Even if you applied years ago and never received a booklet, you are still considered a fresh applicant.",
      },
      {
        title: "Re-issue of Passport",
        text: "Required if you have ever been issued an Indian passport in the past—even if it expired decades ago, was issued when you were an infant, or was lost or damaged. You also choose Re-issue when you need to update personal particulars such as your permanent address, spouse’s name, appearance, or ECR/Non-ECR status.",
      },
    ],
  },
  {
    number: "02",
    label: "Processing Scheme",
    title: "Normal Scheme vs. Tatkal Scheme",
    items: [
      {
        title: "Normal Scheme",
        text: "The standard route for applicants whose travel dates are flexible or several weeks away. It follows routine police verification and processing timelines.",
      },
      {
        title: "Tatkal Scheme",
        text: "Meant for applicants with urgent international travel, medical needs, or tight deadlines. Tatkal applications carry an additional urgency charge set by the government and involve stricter documentary checks. Keep in mind that not every applicant category is eligible for Tatkal—for instance, certain major name changes, severely damaged passports, or complex legal cases may only be processed under the Normal scheme.",
      },
    ],
  },
  {
    number: "03",
    label: "Booklet Size",
    title: "36-Page vs. 60-Page Booklet",
    items: [
      {
        title: "36-Page Booklet",
        text: "The standard choice for students, holiday travelers, and occasional international flyers. It offers ample space for routine entry and exit stamps as well as tourist visas.",
      },
      {
        title: "60-Page Booklet",
        text: "Designed for frequent business travelers, professionals working abroad, or individuals who regularly apply for multi-page sticker visas. While the 60-page option carries a higher government fee than the standard booklet, it saves frequent flyers from running out of blank pages early and having to apply for a re-issue ahead of schedule.",
      },
    ],
  },
  {
    number: "04",
    label: "Age & Validity",
    title: "Applicant Age & Passport Validity Rules",
    intro:
      "Age plays a major role in determining both the validity of your passport and the applicable fee tier:",
    items: [
      {
        title: "Minors Below 15 Years",
        text: "Children under 15 are issued a 36-page passport valid for 5 years or until they turn 18, whichever comes first, under a reduced minor fee structure.",
      },
      {
        title: "Teenagers Aged 15 to 18 Years",
        text: "Applicants in this age bracket have a helpful choice. They can either apply for a minor passport valid until they turn 18 (at the reduced minor rate), or they can opt for a full 10-year validity passport by paying the standard adult fee. If a teenager plans to pursue higher education or travel internationally over the next decade, opting for 10-year validity right away avoids another renewal just a couple of years later.",
      },
      {
        title: "Adults (18 Years & Above)",
        text: "Adult applicants receive a passport valid for 10 years and can choose between the 36-page and 60-page booklet options.",
      },
    ],
  },
];
