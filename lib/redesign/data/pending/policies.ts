/**
 * Privacy Policy, Terms and Conditions and Refund Policy — the client's approved text,
 * copied word for word from the original pages (app/(legacy)/privacy-policy, /terms and
 * /refund-policy). Only the presentation changed; do not edit wording here without the
 * client's legal approval. Rendered by components/redesign/pending/PolicyPage.tsx.
 */
export type PolicyBlock =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'ul' | 'ol'; items: string[] };

export interface PolicySection {
  title: string;
  blocks: PolicyBlock[];
}

export interface PolicyDoc {
  slug: 'privacy-policy' | 'terms' | 'refund-policy';
  title: string;
  path: string;
  overviewTitle: string;
  overviewDescription?: string;
  intro: string[];
  notice?: { title: string; text: string };
  sections: PolicySection[];
  contact: { title: string; text: string; email: string; phone: string; officeTitle?: string; office?: string[] };
  closing?: { title: string; text: string };
}

export const POLICIES: Record<PolicyDoc['slug'], PolicyDoc> = {
  "privacy-policy": {
    "slug": "privacy-policy",
    "title": "Privacy Policy",
    "path": "/privacy-policy",
    "overviewTitle": "Privacy Policy Overview",
    "overviewDescription": "PassportSuvidha is committed to protecting your privacy and ensuring the security of your personal information.",
    "intro": [
      "This Privacy Policy explains how PassportSuvidha (\"we,\" \"us,\" or \"our\") collects, uses, shares, and protects personal information obtained from users (\"you\" or \"your\") of our website, mobile applications, and services. By using our services, you consent to the data practices described in this policy.",
      "We take your privacy seriously and are committed to maintaining the confidentiality and security of your personal information. This policy is designed to help you understand what information we collect, why we collect it, and how you can update, manage, and delete your information."
    ],
    "notice": {
      "title": "Important Notice",
      "text": "PassportSuvidha processes sensitive personal information as required for passport applications. This information is handled with the utmost care and in compliance with all applicable privacy laws and regulations."
    },
    "sections": [
      {
        "title": "Information We Collect",
        "blocks": [
          {
            "type": "h",
            "text": "Personal Information"
          },
          {
            "type": "p",
            "text": "We may collect the following types of personal information:"
          },
          {
            "type": "ul",
            "items": [
              "Contact information (name, email address, phone number, mailing address)",
              "Government-issued identification (passport details, driver's license, etc.)",
              "Demographic information (date of birth, gender, nationality)",
              "Payment information (credit card details, billing address)",
              "Biometric data (passport photos)",
              "Travel information (travel dates, destinations)"
            ]
          },
          {
            "type": "h",
            "text": "Automatically Collected Information"
          },
          {
            "type": "p",
            "text": "When you visit our website or use our applications, we may automatically collect:"
          },
          {
            "type": "ul",
            "items": [
              "Device information (IP address, browser type, operating system)",
              "Usage data (pages visited, time spent on pages, links clicked)",
              "Location data (with your permission)",
              "Cookies and similar tracking technologies"
            ]
          }
        ]
      },
      {
        "title": "How We Use Your Information",
        "blocks": [
          {
            "type": "p",
            "text": "We use your personal information for the following purposes:"
          },
          {
            "type": "ul",
            "items": [
              "Processing passport applications and renewals",
              "Verifying your identity",
              "Communicating with you about your application status",
              "Processing payments",
              "Providing customer support",
              "Sending service-related notifications",
              "Improving our services and website",
              "Complying with legal obligations"
            ]
          },
          {
            "type": "h",
            "text": "Legal Basis for Processing"
          },
          {
            "type": "p",
            "text": "We process your personal information based on one or more of the following legal grounds:"
          },
          {
            "type": "ul",
            "items": [
              "Performance of a contract when we provide you with services",
              "Your consent, where you have given us permission",
              "Compliance with legal obligations",
              "Our legitimate interests, which do not override your fundamental rights and freedoms"
            ]
          }
        ]
      },
      {
        "title": "Information Sharing and Disclosure",
        "blocks": [
          {
            "type": "p",
            "text": "We may share your personal information with:"
          },
          {
            "type": "ul",
            "items": [
              "Government agencies responsible for passport issuance",
              "Service providers who assist us in processing applications",
              "Payment processors to complete transactions",
              "Legal and regulatory authorities when required by law"
            ]
          },
          {
            "type": "p",
            "text": "We do not sell, rent, or lease your personal information to third parties. We may share anonymized, aggregated data for statistical purposes."
          },
          {
            "type": "h",
            "text": "International Transfers"
          },
          {
            "type": "p",
            "text": "Your information may be transferred to and processed in countries other than your country of residence. These countries may have different data protection laws. When we transfer your information, we implement appropriate safeguards to ensure your information remains protected."
          }
        ]
      },
      {
        "title": "Data Security",
        "blocks": [
          {
            "type": "p",
            "text": "We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, accidental loss, alteration, or destruction. These measures include:"
          },
          {
            "type": "ul",
            "items": [
              "Encryption of sensitive data",
              "Secure socket layer (SSL) technology",
              "Access controls and authentication procedures",
              "Regular security assessments and audits",
              "Employee training on data protection"
            ]
          },
          {
            "type": "p",
            "text": "While we strive to protect your personal information, no method of transmission over the Internet or electronic storage is 100% secure. We cannot guarantee absolute security of your data."
          }
        ]
      },
      {
        "title": "Data Retention",
        "blocks": [
          {
            "type": "p",
            "text": "We retain your personal information for as long as necessary to fulfill the purposes for which it was collected, including legal, accounting, or reporting requirements. The retention periods depend on the type of information and the purpose for which it was collected."
          },
          {
            "type": "p",
            "text": "For passport applications, we typically retain your information for:"
          },
          {
            "type": "ul",
            "items": [
              "Completed applications: 7 years from the date of passport issuance",
              "Incomplete applications: 1 year from the last activity",
              "Account information: As long as your account is active, plus a reasonable period thereafter"
            ]
          },
          {
            "type": "p",
            "text": "When your personal information is no longer required, we will securely delete or anonymize it."
          }
        ]
      },
      {
        "title": "Your Privacy Rights",
        "blocks": [
          {
            "type": "p",
            "text": "Depending on your location, you may have the following rights regarding your personal information:"
          },
          {
            "type": "ul",
            "items": [
              "Right to access and receive a copy of your personal information",
              "Right to correct inaccurate or incomplete information",
              "Right to delete your personal information in certain circumstances",
              "Right to restrict or object to processing of your personal information",
              "Right to data portability",
              "Right to withdraw consent at any time (where processing is based on consent)"
            ]
          },
          {
            "type": "p",
            "text": "To exercise these rights, please contact us using the information provided in the \"Contact Us\" section below. We will respond to your request within the timeframe required by applicable law."
          }
        ]
      }
    ],
    "contact": {
      "title": "Contact Us",
      "text": "If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact our Data Protection Officer:",
      "email": "support@passportsuvidha.com",
      "phone": "+91-6358292349 (Privacy Office)",
      "officeTitle": "Main Office",
      "office": [
        "Second Floor, Shop No. 227,",
        "Unique Square,",
        "Opposite Shubham K Mart,",
        "Singanpore Road, Singanpore,",
        "Surat, Gujarat - 395004"
      ]
    },
    "closing": {
      "title": "Changes to This Privacy Policy",
      "text": "We may update this Privacy Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We will notify you of any material changes by posting the updated policy on our website and updating the \"Last Updated\" date. We encourage you to review this policy periodically to stay informed about how we protect your personal information."
    }
  },
  "terms": {
    "slug": "terms",
    "title": "Terms and Conditions",
    "path": "/terms",
    "overviewTitle": "Terms and Conditions Overview",
    "intro": [
      "These Terms and Conditions (“Terms”) constitute a legally binding agreement governing the use of services and the website provided by Passport Suvidha (“Company”, “we”, or “our”) by any individual or entity (“User” or “you”). By accessing, using, or availing our services in any manner, you acknowledge that you have read, understood, and agree to be bound by these Terms. If you do not agree to these Terms, you must immediately discontinue use of the services."
    ],
    "sections": [
      {
        "title": "Definitions and Interpretation",
        "blocks": [
          {
            "type": "h",
            "text": "Services"
          },
          {
            "type": "p",
            "text": "Services shall mean facilitation, consultancy, and administrative assistance in relation to passport applications and allied processes."
          },
          {
            "type": "h",
            "text": "User"
          },
          {
            "type": "p",
            "text": "User includes any individual acting on their own behalf or on behalf of another person."
          },
          {
            "type": "p",
            "text": "Headings are for convenience only and shall not affect interpretation."
          }
        ]
      },
      {
        "title": "Nature of Services",
        "blocks": [
          {
            "type": "p",
            "text": "The Service Provider acts only as facilitation support agency to assist applicants in"
          },
          {
            "type": "ul",
            "items": [
              "Filing and submitting Passport Application forms.",
              "Document Verification Support.",
              "Appointment booking Assistance.",
              "General Guidance regarding Passport Seva Procedures."
            ]
          },
          {
            "type": "p",
            "text": "The Service Provider is not a government authority, Passport Office, Passport Seva Kendra nor an authorized issuing authority."
          }
        ]
      },
      {
        "title": "No Guarantee of Passport Issuance:",
        "blocks": [
          {
            "type": "p",
            "text": "The Service Provider does not guarantee:"
          },
          {
            "type": "ul",
            "items": [
              "Approval of Passport Application.",
              "Grant of Passport",
              "Timely Issuance of Passport",
              "Police Verification Clearance."
            ]
          }
        ]
      },
      {
        "title": "User Responsibility",
        "blocks": [
          {
            "type": "p",
            "text": "The User Shall Provide"
          },
          {
            "type": "ul",
            "items": [
              "True, Correct and Complete information.",
              "Submit genuine, valid and lawful documents.",
              "Ensure accuracy of personal and legal details.",
              "Attend appointments and police verification as required."
            ]
          },
          {
            "type": "p",
            "text": "The Service Provider shall not be liable for any consequences arising from false, incorrect or incomplete information."
          }
        ]
      },
      {
        "title": "Nature of Relationship",
        "blocks": [
          {
            "type": "p",
            "text": "Nothing contained herein shall be deemed to create any partnership, agency, employment, or fiduciary relationship between the Company and the User."
          },
          {
            "type": "p",
            "text": "The Company acts solely as an independent service provider."
          }
        ]
      },
      {
        "title": "Scope and Limitation of Services",
        "blocks": [
          {
            "type": "p",
            "text": "The Services are strictly limited to non-governmental facilitation and advisory assistance."
          },
          {
            "type": "ul",
            "items": [
              "The Company does not exercise, claim, or imply any statutory, regulatory, or sovereign authority.",
              "The Company shall not be responsible for the final outcome of any passport application."
            ]
          }
        ]
      },
      {
        "title": "Absolute User Representations and Warranties",
        "blocks": [
          {
            "type": "p",
            "text": "The User irrevocably represents and warrants that:"
          },
          {
            "type": "ul",
            "items": [
              "All information and documents provided are true, accurate, complete, and lawful",
              "No forged, altered, or misleading documents are submitted",
              "The User has full legal authority to submit the documents",
              "The User is legally competent to enter into this Agreement"
            ]
          },
          {
            "type": "p",
            "text": "Any breach shall render these Terms voidable at the Company’s sole discretion."
          }
        ]
      },
      {
        "title": "User Covenants and Obligations",
        "blocks": [
          {
            "type": "ul",
            "items": [
              "The User shall independently verify all application details prior to submission.",
              "The User shall comply with all applicable laws, rules, and regulations.",
              "The User accepts sole responsibility for the consequences of incorrect or incomplete information."
            ]
          },
          {
            "type": "p",
            "text": "The Company shall bear no responsibility for errors attributable to the User."
          }
        ]
      },
      {
        "title": "Fees, Charges, and Payment Terms",
        "blocks": [
          {
            "type": "ul",
            "items": [
              "Fees are charged exclusively for professional services rendered.",
              "Government fees and statutory charges are separate and payable directly or indirectly by the User.",
              "All payments are non-refundable, non-transferable, and non-adjustable once Services commence.",
              "The Company reserves the unilateral right to revise fees."
            ]
          },
          {
            "type": "p",
            "text": "The Company shall bear no responsibility for errors attributable to the User."
          }
        ]
      },
      {
        "title": "No Right of Cancellation",
        "blocks": [
          {
            "type": "p",
            "text": "Once Services have commenced, the User shall have no right to cancel, withdraw, or seek refund under any circumstances whatsoever."
          }
        ]
      },
      {
        "title": "Service Timelines",
        "blocks": [
          {
            "type": "p",
            "text": "Any timelines communicated are indicative only and shall not constitute contractual commitments."
          }
        ]
      },
      {
        "title": "Suspension and Termination",
        "blocks": [
          {
            "type": "p",
            "text": "The Company may suspend or terminate Services immediately, without notice or liability, if:"
          },
          {
            "type": "ul",
            "items": [
              "Misrepresentation or fraud is suspected",
              "Legal or compliance risks arise",
              "The User breaches these Terms"
            ]
          },
          {
            "type": "p",
            "text": "Termination shall not entitle the User to any refund or compensation."
          }
        ]
      },
      {
        "title": "Limitation and Exclusion of Liability",
        "blocks": [
          {
            "type": "p",
            "text": "To the maximum extent permitted by law, the Company shall not be liable for:"
          },
          {
            "type": "ul",
            "items": [
              "Passport rejection, delay, or non-processing",
              "Acts or omissions of Government Authorities",
              "Technical or system failures",
              "The Company’s aggregate liability, if any, shall be strictly limited to the fees actually received."
            ]
          }
        ]
      },
      {
        "title": "Indemnity",
        "blocks": [
          {
            "type": "p",
            "text": "The User shall fully indemnify, defend, and hold harmless the Company, its directors, employees, and agents against all claims, damages, losses, penalties, legal costs, and proceedings arising from:"
          },
          {
            "type": "ul",
            "items": [
              "False information or documents",
              "Violation of law",
              "Misuse of Services"
            ]
          }
        ]
      },
      {
        "title": "Confidentiality and Data Handling",
        "blocks": [
          {
            "type": "ul",
            "items": [
              "User data shall be processed solely for service delivery and compliance purposes.",
              "The Company shall implement reasonable security measures.",
              "Disclosure may occur as required by law or competent authority."
            ]
          }
        ]
      },
      {
        "title": "Intellectual Property Rights",
        "blocks": [
          {
            "type": "p",
            "text": "All intellectual property, including content, trademarks, logos, and materials, are the exclusive property of the Company. Unauthorized use shall attract civil and criminal liability."
          }
        ]
      },
      {
        "title": "Force Majeure",
        "blocks": [
          {
            "type": "p",
            "text": "The Company shall not be liable for failure or delay due to events beyond its reasonable control, including acts of God, governmental actions, or system failures."
          }
        ]
      },
      {
        "title": "Waiver",
        "blocks": [
          {
            "type": "p",
            "text": "Failure by the Company to enforce any provision shall not constitute a waiver of its rights."
          }
        ]
      },
      {
        "title": "Severability",
        "blocks": [
          {
            "type": "p",
            "text": "If any provision is held invalid or unenforceable, the remaining provisions shall remain valid and enforceable."
          }
        ]
      },
      {
        "title": "Governing Law and Dispute Resolution",
        "blocks": [
          {
            "type": "h",
            "text": "Applicable Law"
          },
          {
            "type": "p",
            "text": "These Terms and Conditions shall be governed by, construed, and enforced in accordance with the laws of India, without regard to conflict of law principles."
          },
          {
            "type": "h",
            "text": "Jurisdiction"
          },
          {
            "type": "p",
            "text": "Any disputes, controversies, or claims arising out of or relating to these Terms, or the breach, termination, or invalidity thereof, shall be subject to the exclusive jurisdiction of the competent courts located in Surat in Gujarat."
          },
          {
            "type": "h",
            "text": "Dispute Resolution"
          },
          {
            "type": "p",
            "text": "The parties agree to attempt amicable resolution of disputes through good-faith negotiations before initiating formal legal proceedings."
          }
        ]
      },
      {
        "title": "Amendments And Modifications",
        "blocks": [
          {
            "type": "h",
            "text": "Right to Modify"
          },
          {
            "type": "p",
            "text": "The Company reserves the right to amend, modify, update, or replace these Terms and Conditions at any time, with or without prior notice."
          },
          {
            "type": "h",
            "text": "Notification"
          },
          {
            "type": "p",
            "text": "Material changes may be communicated through our website or other reasonable means. However, it is the User's responsibility to regularly review these Terms."
          },
          {
            "type": "h",
            "text": "Continued Use"
          },
          {
            "type": "p",
            "text": "Continued access to or use of our services following any modifications constitutes your acceptance of the revised Terms."
          }
        ]
      },
      {
        "title": "Entire Agreement",
        "blocks": [
          {
            "type": "p",
            "text": "These Terms constitute the entire agreement between the parties and supersede all prior communications, representations, or agreements."
          }
        ]
      }
    ],
    "contact": {
      "title": "Contact Us",
      "text": "If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact our Data Protection Officer:",
      "email": "support@passportsuvidha.com",
      "phone": "+91-6358292349",
      "officeTitle": "Main Office",
      "office": [
        "Second Floor, Shop No. 227,",
        "Unique Square,",
        "Opposite Shubham K Mart,",
        "Singanpore Road, Singanpore,",
        "Surat, Gujarat - 395004"
      ]
    }
  },
  "refund-policy": {
    "slug": "refund-policy",
    "title": "Refund Policy",
    "path": "/refund-policy",
    "overviewTitle": "Refund Policy Overview",
    "overviewDescription": "PassportSuvidha is committed to fair and transparent refund practices for all our services.",
    "intro": [
      "This Refund Policy outlines the terms and conditions under which PassportSuvidha (\"we,\" \"us,\" or \"our\") will process refunds for passport application services and related fees. We understand that circumstances may arise where you need to cancel your application or service request, and we aim to make this process as smooth as possible."
    ],
    "notice": {
      "title": "Important Notice",
      "text": "Refund requests must be submitted within 30 days of the initial payment. Government fees may not be refundable as they are subject to official policies."
    },
    "sections": [
      {
        "title": "Refund Eligibility",
        "blocks": [
          {
            "type": "h",
            "text": "Eligible for Refund"
          },
          {
            "type": "ul",
            "items": [
              "Unused service fees if cancelled within 24 hours of payment",
              "Duplicate payments or overcharges",
              "Services not rendered due to technical issues on our part",
              "Application fees if the service is discontinued by PassportSuvidha"
            ]
          },
          {
            "type": "h",
            "text": "Non-Refundable Items"
          },
          {
            "type": "ul",
            "items": [
              "Government fees once the application is submitted",
              "Processing fees after the application review has begun",
              "Service charges for completed transactions",
              "Cancellations after 24 hours of payment"
            ]
          }
        ]
      },
      {
        "title": "Refund Process",
        "blocks": [
          {
            "type": "p",
            "text": "Our refund process typically follows these steps:"
          },
          {
            "type": "ol",
            "items": [
              "Submit a refund request through your account dashboard or contact support",
              "Provide the transaction ID and reason for the refund",
              "Our team will review your request within 2-3 business days",
              "If approved, refund will be processed to the original payment method",
              "Refund may take 5-10 business days to reflect in your account"
            ]
          },
          {
            "type": "p",
            "text": "For expedited refund processing or special circumstances, please contact our customer support team directly."
          }
        ]
      },
      {
        "title": "Charge Back Disclaimer",
        "blocks": [
          {
            "type": "p",
            "text": "Our refund process typically follows these steps:"
          },
          {
            "type": "p",
            "text": "Our company clarify that if we receive chargeback from anywhere like bank and payment Gateway we will contact to the customer and if customer want refund we will provide refund amount to the customer and customer have any other query then we solve customer query."
          }
        ]
      },
      {
        "title": "Payment Methods and Processing",
        "blocks": [
          {
            "type": "h",
            "text": "Refund Methods"
          },
          {
            "type": "p",
            "text": "Refunds will be processed back to the original payment method:"
          },
          {
            "type": "ul",
            "items": [
              "Credit/Debit Cards: 5-10 business days",
              "Net Banking: 3-5 business days",
              "UPI: 1-3 business days",
              "Digital Wallets: 1-3 business days"
            ]
          },
          {
            "type": "p",
            "text": "Note: Bank processing times may vary depending on your financial institution and payment method used."
          }
        ]
      },
      {
        "title": "Special Circumstances",
        "blocks": [
          {
            "type": "p",
            "text": "We may consider refunds under special circumstances:"
          },
          {
            "type": "ul",
            "items": [
              "Medical emergencies (with proper documentation)",
              "Natural disasters affecting application processing",
              "Service unavailability due to technical issues",
              "Changes in government policies affecting eligibility"
            ]
          },
          {
            "type": "p",
            "text": "Each case will be reviewed individually, and decisions will be made based on the provided documentation and circumstances."
          }
        ]
      }
    ],
    "contact": {
      "title": "Contact Us",
      "text": "If you have any questions about our refund policy or need to request a refund, please contact our support team:",
      "email": "support@PassportSuvidha.com",
      "phone": "+91-6358292349"
    }
  }
};
