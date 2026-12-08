import {
  BadgeCheck,
  Building2,
  Calculator,
  ClipboardCheck,
  Copyright,
  FileBadge,
  MessagesSquare,
  ReceiptText,
  Rocket,
  Ship,
} from "lucide-react";

import type { Service } from "@/types";

export const SERVICES: readonly Service[] = [
  {
    slug: "income-tax-accounting",
    name: "Income Tax & Accounting",
    icon: Calculator,
    summary: "ITR filing, income tax advisory, notice replies, TDS return filing and bookkeeping.",
    intro:
      "Income tax and accounting support for salaried individuals, businesses, companies, firms and trusts.",
    items: [
      {
        title: "Salary ITR Filing",
        keywords: ["income tax return"],
        description: "Income tax return preparation and filing for salaried individuals.",
      },
      {
        title: "Business ITR Filing",
        keywords: ["income tax return"],
        description:
          "Return filing for proprietors, traders and professionals with business income.",
      },
      {
        title: "Company ITR Filing",
        keywords: ["income tax return"],
        description: "Income tax return filing for private and public companies.",
      },
      {
        title: "Partnership Firm / LLP ITR Filing",
        keywords: ["income tax return"],
        description: "Return filing for partnership firms and limited liability partnerships.",
      },
      {
        title: "Trust / NGO ITR Filing",
        keywords: ["income tax return"],
        description: "Return filing for trusts, societies and non-profit organisations.",
      },
      {
        title: "Income Tax Litigation (Notice Reply)",
        description: "Drafting replies to income tax notices and representing you in proceedings.",
      },
      {
        title: "Income Tax Advisory",
        keywords: [
          "tax planning",
          "income tax planning",
          "income planning",
          "tax planing",
          "income planing",
        ],
        description: "Planning your income and investments to manage tax liability within the law.",
      },
      {
        title: "TDS Return Filing",
        keywords: ["tax deduction"],
        description: "Preparation and filing of periodic TDS returns and related corrections.",
      },
      {
        title: "Accounting & Bookkeeping",
        keywords: ["book keeping"],
        description: "Maintaining your books, ledgers and financial statements accurately.",
      },
    ],
  },
  {
    slug: "gst",
    name: "GST",
    icon: ReceiptText,
    summary: "GST registration, return filing, GSTR 9/9C filing and advisory.",
    intro: "End-to-end GST support, from getting registered to staying compliant.",
    items: [
      {
        title: "GST Registration",
        description: "Obtaining your GSTIN with the right documents and business details.",
      },
      {
        title: "GST Return Filing",
        description: "Preparation, reconciliation and timely filing of GST returns.",
      },
      {
        title: "GSTR 9/9C Filing",
        keywords: ["gst audit", "gst 9 9c", "gstr9", "gstr9c"],
        description:
          "Preparation and filing of the GST annual return (GSTR-9) and reconciliation statement (GSTR-9C).",
      },
      {
        title: "GST Consulting & Advisory",
        description:
          "Practical advice on rates, classification, input tax credit and transactions.",
      },
    ],
  },
  {
    slug: "startup",
    name: "Startup",
    keywords: ["start up"],
    icon: Rocket,
    summary:
      "Registration, project reports, CMA and projections, funding advisory and consultancy for startups.",
    intro: "Guidance for founders from the first registration to raising funds.",
    items: [
      {
        title: "Startup Registration",
        description: "Help with registering your startup and applying for startup recognition.",
      },
      {
        title: "Detailed Project Report",
        description:
          "A structured report covering your business plan, costs and financial projections.",
      },
      {
        title: "CMA or Projection Report",
        keywords: ["loan report"],
        description: "CMA data and financial projections for bank finance.",
      },
      {
        title: "Startup Funding Advisory",
        keywords: ["grant"],
        description: "Advice on funding options and preparing for lenders or investors.",
      },
      {
        title: "Startup Consultancy",
        description: "Practical guidance on structure, compliance and finances as you grow.",
      },
    ],
  },
  {
    slug: "company-llp-registration",
    name: "Company / LLP Registration",
    keywords: ["company incorporation", "llp incorporation"],
    icon: Building2,
    summary: "Incorporation of companies, OPCs, Section 8 entities and LLPs.",
    intro: "We help you choose the right structure and complete your incorporation.",
    items: [
      {
        title: "Private Limited Company (Pvt)",
        keywords: ["pvt ltd"],
        description:
          "Incorporation of a private limited company with limited liability for its shareholders.",
      },
      {
        title: "Public Company (Ltd)",
        description: "Incorporation of a public limited company and its initial documentation.",
      },
      {
        title: "One Person Company (OPC)",
        description: "A company structure for a single founder.",
      },
      {
        title: "Foundation / Section 8 Company",
        keywords: ["foundation", "ngo"],
        description: "Registration of a not-for-profit company under Section 8.",
      },
      {
        title: "Farmer Producer Company",
        keywords: ["producer company"],
        description: "Incorporation of a company owned by farmers or producer groups.",
      },
      {
        title: "IFSC Company",
        description: "Setting up a company in an International Financial Services Centre.",
      },
      {
        title: "Limited Liability Partnership (LLP)",
        keywords: ["limited partnership"],
        description: "LLP incorporation, including drafting of the LLP agreement.",
      },
    ],
  },
  {
    slug: "trademark-ip",
    name: "Trademark / IP",
    keywords: ["trade mark"],
    icon: Copyright,
    summary: "Trademark, copyright and patent registration and protection.",
    intro: "Protect your brand, creative work and inventions.",
    items: [
      {
        title: "Trademark Registration",
        description: "Search, application and filing to register your brand name or logo.",
      },
      {
        title: "Expedited Trademark Registration",
        description: "Filing with a request for faster processing of your application.",
      },
      {
        title: "Trademark Objection",
        description: "Preparing a reply to objections raised on your application.",
      },
      {
        title: "Trademark Hearing",
        description: "Preparation and representation at trademark hearings.",
      },
      {
        title: "Trademark Opposition",
        description: "Filing or responding to an opposition against a trademark.",
      },
      {
        title: "Trademark Infringement Notice",
        description: "Drafting or replying to notices about misuse of a trademark.",
      },
      {
        title: "Trademark Renewal",
        description: "Renewing your registration to keep your protection active.",
      },
      {
        title: "Trademark Transfer",
        description: "Documentation for assigning or transferring trademark ownership.",
      },
      {
        title: "Copyright Registration",
        description: "Registration of literary, artistic, software and other creative works.",
      },
      {
        title: "Patent Registration",
        description: "Support with patent applications for your inventions.",
      },
    ],
  },
  {
    slug: "mca-compliance",
    name: "MCA Compliance",
    keywords: ["roc", "roc compliance", "roc filing"],
    icon: ClipboardCheck,
    summary: "Annual filings, changes and closures for companies and LLPs.",
    intro: "Ongoing compliance with the Ministry of Corporate Affairs for companies and LLPs.",
    items: [
      {
        title: "Company Annual Compliance",
        description:
          "Annual returns, financial statement filings and related records for companies.",
      },
      {
        title: "LLP Annual Compliance",
        description: "Annual return and statement of accounts filings for LLPs.",
      },
      {
        title: "OPC Annual Compliance",
        description: "Yearly filings and records for One Person Companies.",
      },
      {
        title: "Auditor Appointment",
        description: "Documentation and filings for appointing an auditor.",
      },
      {
        title: "Director Change",
        description: "Appointment, resignation or removal of directors.",
      },
      {
        title: "Name Change",
        description: "Changing the registered name of your company or LLP.",
      },
      {
        title: "Object Change",
        description: "Altering the business objects stated in your constitution documents.",
      },
      {
        title: "Registered Office Change",
        description: "Shifting your registered office and filing the required forms.",
      },
      {
        title: "Increase Share Capital",
        description: "Approvals and filings to increase authorised share capital.",
      },
      {
        title: "Company Strike Off",
        description: "Applying to remove a company's name from the register.",
      },
      {
        title: "LLP Strike Off",
        description: "Applying to close an LLP and remove its name from the register.",
      },
      {
        title: "Other Required Compliance",
        description: "Any other event-based or periodic filing your entity needs.",
      },
    ],
  },
  {
    slug: "import-export-certificates",
    name: "Import Export Certificates",
    icon: Ship,
    summary: "IEC, ICEGATE, RCMC, LUT and SEZ compliance for importers and exporters.",
    intro: "Registrations and compliance support for cross-border trade.",
    items: [
      {
        title: "Import Export Code (IEC Certificate)",
        description: "Application for the code required to import or export from India.",
      },
      {
        title: "ICEGATE Registration",
        description: "Registration on the Indian Customs electronic filing gateway.",
      },
      {
        title: "RCMC Registration",
        description:
          "Registration-cum-Membership Certificate from the relevant export promotion body.",
      },
      {
        title: "LUT (Letter of Undertaking)",
        description: "Filing an LUT to export without payment of IGST.",
      },
      {
        title: "SEZ Compliance",
        description: "Compliance support for units operating in Special Economic Zones.",
      },
    ],
  },
  {
    slug: "business-registration-license",
    name: "Business Registration / License",
    icon: BadgeCheck,
    summary: "Licences and registrations needed to start and run your business.",
    intro: "We identify the registrations your business needs and help you obtain them.",
    items: [
      {
        title: "Trade License",
        description: "Licence from the local authority to carry on your trade.",
      },
      {
        title: "FSSAI Registration",
        keywords: ["food license"],
        description: "Food safety registration or licence for food businesses.",
      },
      {
        title: "ISO Registration",
        description: "Support with obtaining ISO certification for your management systems.",
      },
      {
        title: "12A & 80G Registration",
        keywords: ["section 8"],
        description: "Income tax registrations for charitable organisations and their donors.",
      },
      {
        title: "Partnership Registration",
        keywords: ["firm registration"],
        description: "Registering your partnership firm with the Registrar of Firms.",
      },
      {
        title: "Partnership Deed",
        description: "Drafting a deed that sets out partners' roles, shares and terms.",
      },
      {
        title: "Society Registration",
        description: "Registration of societies formed for charitable or common purposes.",
      },
      {
        title: "Trust Registration",
        description: "Drafting the trust deed and registering the trust.",
      },
      {
        title: "RERA Registration",
        keywords: ["real estate"],
        description: "Registration of real estate projects and agents under RERA.",
      },
      {
        title: "Udyam / MSME Registration",
        description: "Udyam registration for micro, small and medium enterprises.",
      },
      {
        title: "TAN Registration",
        description: "Application for the Tax Deduction and Collection Account Number.",
      },
      {
        title: "Professional Tax Registration",
        keywords: ["pt"],
        description: "Registration for professional tax where your state levies it.",
      },
      {
        title: "Fire & Safety License",
        description: "Support with fire safety approvals for your premises.",
      },
      {
        title: "Halal License",
        description: "Support with obtaining Halal certification for products or services.",
      },
    ],
  },
  {
    slug: "certificates",
    name: "Certificates",
    icon: FileBadge,
    summary: "Turnover, net worth and dues certificates, DSC and more.",
    intro: "Certificates and reports for banks, tenders, visas and regulatory filings.",
    items: [
      {
        title: "Turnover Certificate",
        keywords: ["to certificate"],
        description: "Certification of business turnover for tenders, banks and other purposes.",
      },
      {
        title: "Net Worth Certificate",
        keywords: ["networth certificate"],
        description: "Certification of net worth for loans, visas, tenders and similar needs.",
      },
      {
        title: "Statutory Dues Certificate",
        description: "Certification of the status of statutory dues.",
      },
      {
        title: "Digital Signature (DSC)",
        description: "Digital signature certificates for online filings and signing.",
      },
      {
        title: "NABL Certified Water Report",
        keywords: ["water report"],
        description:
          "Assistance in obtaining a water test report from a NABL-accredited laboratory.",
      },
    ],
  },
  {
    slug: "consultation",
    name: "Consultation",
    icon: MessagesSquare,
    summary: "Business, legal and tax consulting.",
    intro: "Talk through your questions and decisions with our team.",
    items: [
      {
        title: "Business Consulting",
        description: "Advice on business structure, operations, finances and growth.",
      },
      {
        title: "Legal Consulting",
        description: "Guidance on business-related legal and regulatory matters.",
      },
      {
        title: "Tax Consulting",
        keywords: ["income tax consulting"],
        description: "Advice on direct and indirect tax questions.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
