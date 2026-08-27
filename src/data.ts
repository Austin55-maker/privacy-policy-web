import { PolicySection } from './types';

export const POLICY_METADATA = {
  companyName: "premium Digits",
  effectiveDate: "June 14, 2026",
  contactEmail: "auslebg55@yahoo.com",
  lastUpdated: "2026-06-14",
  policyScope: "all mobile applications published by premium Digits"
};

export const POLICY_SECTIONS: PolicySection[] = [
  {
    id: "introduction",
    title: "1. Scope & Core Committment",
    icon: "ShieldAlert",
    content: "At premium Digits, we value your privacy. This privacy policy applies to all mobile applications published by premium Digits. We believe in keeping our software clean, minimal, and fully transparent.",
    bullets: [
      "Applies universally to every mobile application released by our publisher account.",
      "Requires no permission configurations and no tracking cookies for daily operation.",
      "Designed with privacy as the default, not an optional preference."
    ]
  },
  {
    id: "personal-data",
    title: "2. Zero Personal Information",
    icon: "UserX",
    content: "We do not collect, request, or store any personal information from users. Our apps do not require sign-ins, registrations, database profiles, or any forms of voluntary client-side data input from you.",
    bullets: [
      "No account creation: You are fully anonymous from the moment you run our applications.",
      "No form submission: Our application interfaces do not contain inputs that harvest your credentials or profile facts.",
      "Local-only operation: Any internal configuration remains strictly inside the boundaries of your local operating system."
    ]
  },
  {
    id: "technical-data",
    title: "3. Non-Personal & Technical Analytics",
    icon: "Activity",
    content: "We may collect non-personal data purely for technical purposes, such as app performance, reliability metrics, hardware capabilities, or crash analytics. However, this technical data is entirely aggregated and anonymized, and does not identify you personally.",
    bullets: [
      "Crash logs help us debug application stability failures on diverse screen sizes and hardware models.",
      "Anonymized analytics measure active device counts to optimize our overall maintenance roadmap.",
      "No IP tracking, geographic triangulation, or hardware serial numbers are ever associated with your digital footprint."
    ]
  },
  {
    id: "policy-updates",
    title: "4. Policy Modifications",
    icon: "RefreshCw",
    content: "This policy may be updated in the future to reflect changes in our app development standards or regulatory rules. Any modifications will be posted directly on this webpage immediately with an adjusted effective date.",
    subText: "We recommend reviewing this policy periodically to remain informed of our ongoing dedication to zero-collection parameters."
  },
  {
    id: "contact",
    title: "5. Direct Inquiry Channels",
    icon: "Mail",
    content: "If you have any questions, clarifications, or feedback regarding this policy or the privacy practices of our mobile applications, please do not hesitate to contact us directly via email.",
    bullets: [
      "Contact Email: auslebg55@yahoo.com",
      "Response estimate: We strive to answer technical inquiries within 48-72 business hours."
    ],
    subText: "Please include the name of the specific mobile application you are inquiry about so we can address your feedback accurately."
  }
];
