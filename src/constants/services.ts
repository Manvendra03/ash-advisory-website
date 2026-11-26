import { Briefcase, ClipboardCheck, FileText, Globe, ReceiptText, TrendingUp } from "lucide-react";

import type { Service } from "@/types";

export const SERVICES: readonly Service[] = [
  {
    slug: "virtual-cfo",
    name: "Virtual CFO",
    shortName: "V-CFO",
    icon: TrendingUp,
    category: "Financial Leadership",
    summary:
      "Senior finance leadership on demand — reporting, planning and strategy without the cost of a full-time CFO.",
    intro:
      "Our Virtual CFO practice gives growing businesses CFO-level reporting, planning and strategic insight — with the discipline of an in-house finance head at a fraction of the cost.",
    subServices: [
      {
        title: "MIS & Financial Reporting",
        paragraphs: [
          "Reliable numbers are the foundation of every good decision. We design and run a management information system that gives you accurate monthly financials, KPIs and variance analysis — in a format your team and investors can actually use.",
          "Our reports go beyond compliance: we highlight trends, flag risks early and explain what the numbers mean for your business.",
        ],
        deliverables: [
          "Monthly P&L, balance sheet and cash flow statements",
          "Custom KPI dashboards for management",
          "Budget vs. actual variance analysis",
          "Board and investor reporting packs",
          "Product and department-wise profitability",
        ],
      },
      {
        title: "Budgeting & Forecasting",
        paragraphs: [
          "We turn business plans into realistic budgets and rolling forecasts. By modelling scenarios, you can see the impact of hiring, expansion or pricing decisions before you commit.",
          "Forecasts are reviewed regularly against actual results, so your plan stays relevant as conditions change.",
        ],
        deliverables: [
          "Annual operating and capital budgets",
          "Rolling 12-month forecasts",
          "Scenario and sensitivity analysis",
          "Projection models for funding",
          "Periodic budget review meetings",
        ],
      },
      {
        title: "Cash Flow & Working Capital Management",
        paragraphs: [
          "Profitable businesses can still run short of cash. We monitor inflows and outflows, tighten receivable and payable cycles, and help you keep the liquidity needed to operate and grow.",
          "Where external funding is needed, we help you prepare and present a credible case to banks and lenders.",
        ],
        deliverables: [
          "Weekly / monthly cash flow forecasts",
          "Receivables and collections monitoring",
          "Inventory and payables optimisation",
          "Working capital limits and banking",
          "Treasury and fund-flow planning",
        ],
      },
      {
        title: "Strategic Financial Advisory",
        paragraphs: [
          "As your virtual CFO, we sit at the table when key decisions are made. From pricing and cost structures to fundraising and restructuring, we bring a financial lens to strategy.",
          "We also strengthen internal processes and controls so the business can scale with confidence.",
        ],
        deliverables: [
          "Pricing, costing and margin improvement",
          "Fundraising support and investor readiness",
          "Business restructuring advice",
          "Internal controls and process design",
          "Due diligence support",
        ],
      },
    ],
  },
  {
    slug: "income-tax",
    name: "Income Tax",
    shortName: "Income Tax",
    icon: FileText,
    category: "Direct Tax",
    summary:
      "Planning, compliance and representation for individuals, businesses and trusts under the Income-tax Act.",
    intro:
      "Our Direct Tax practice helps businesses, professionals, families and trusts manage their tax obligations through careful planning, accurate compliance and confident representation.",
    subServices: [
      {
        title: "Tax Planning & Advisory",
        paragraphs: [
          "Effective tax planning starts well before year-end. We review your income streams, investments and business structure to find legitimate ways to reduce your tax burden while staying fully compliant.",
          "Our advice covers individuals, HNIs, firms, LLPs, companies and trusts, including the choice between tax regimes.",
        ],
        deliverables: [
          "Personal and corporate tax planning",
          "Old vs. new tax regime evaluation",
          "Capital gains planning",
          "Business structuring from a tax perspective",
          "Advance tax computation",
        ],
      },
      {
        title: "Return Filing & Compliance",
        paragraphs: [
          "We prepare and file accurate income tax returns for every type of taxpayer and track every deadline on your behalf. Each return is checked against Form 26AS and AIS to avoid mismatches and notices.",
          "We also handle intimations, rectifications and refund follow-ups.",
        ],
        deliverables: [
          "ITR filing for individuals, firms, LLPs and companies",
          "Reconciliation with 26AS, AIS and TIS",
          "Responses to Section 143(1) intimations",
          "Rectification and revised returns",
          "Refund tracking and follow-up",
        ],
      },
      {
        title: "TDS / TCS Compliance",
        paragraphs: [
          "TDS and TCS carry strict timelines and penalties for default. We manage the full cycle — from applicable rates to deposits and quarterly statements.",
          "We also help clean up past defaults and resolve demands on the TRACES portal.",
        ],
        deliverables: [
          "TDS/TCS applicability and rates",
          "Monthly challan payments",
          "Quarterly returns (24Q, 26Q, 27Q, 27EQ)",
          "Form 16 / 16A generation",
          "Resolution of TRACES defaults",
        ],
      },
      {
        title: "Assessments, Appeals & Representation",
        paragraphs: [
          "When the department raises queries, a well-prepared response makes all the difference. We represent you in faceless and scrutiny assessments and pursue appeals where an order is unjustified.",
          "Our approach is to resolve matters efficiently, backed by sound documentation and legal reasoning.",
        ],
        deliverables: [
          "Faceless scrutiny assessments",
          "Reassessment proceedings",
          "Appeals before CIT(A) and ITAT",
          "Penalty proceedings",
          "Drafting replies to notices",
        ],
      },
    ],
  },
  {
    slug: "gst",
    name: "GST",
    shortName: "GST",
    icon: ReceiptText,
    category: "Indirect Tax",
    summary:
      "Registration, returns, advisory and litigation support across the full GST lifecycle.",
    intro:
      "Our Indirect Tax practice supports businesses across the entire GST lifecycle — from routine returns to classification questions, transaction advice and departmental proceedings.",
    subServices: [
      {
        title: "GST Compliance & Returns",
        paragraphs: [
          "GST compliance is ongoing and detail-heavy. We handle registrations, monthly and annual returns, and the reconciliations that keep your input tax credit safe.",
          "A structured monthly calendar means nothing is missed and your compliance record stays clean.",
        ],
        deliverables: [
          "GST registration and amendments",
          "GSTR-1, GSTR-3B and periodic returns",
          "GSTR-9 / 9C annual returns",
          "Purchase register vs. GSTR-2B matching",
          "E-invoicing and e-way bill support",
        ],
      },
      {
        title: "Classification, Valuation & ITC Advisory",
        paragraphs: [
          "Incorrect classification or valuation can lead to demands years later. We determine the correct HSN/SAC and rate, and advise on valuation, including related-party transactions.",
          "We also review input tax credit eligibility so you claim everything allowed — and nothing that could be disallowed.",
        ],
        deliverables: [
          "HSN / SAC classification opinions",
          "Valuation of supplies",
          "ITC eligibility and blocked credits",
          "Reverse charge applicability",
          "Place of supply analysis",
        ],
      },
      {
        title: "GST Advisory & Transaction Support",
        paragraphs: [
          "Business transactions often carry GST implications that are easy to overlook. We advise on contracts, new business models, restructuring and cross-border supplies before the deal is closed.",
          "Periodic GST health checks identify risks and missed opportunities in existing processes.",
        ],
        deliverables: [
          "Transaction structuring and contract review",
          "GST health checks",
          "Export, SEZ and LUT advisory",
          "Advance ruling applications",
          "Refund claims",
        ],
      },
      {
        title: "Assessments, Representation & Litigation",
        paragraphs: [
          "From audit observations to show cause notices, we represent you before GST authorities with well-researched replies and supporting documentation.",
          "Where required, we pursue appeals and coordinate with legal counsel to protect your position.",
        ],
        deliverables: [
          "Departmental audit support",
          "Replies to show cause notices",
          "Representation before adjudicating authorities",
          "Appeals before the Appellate Authority",
          "Coordination for tribunal matters",
        ],
      },
    ],
  },
  {
    slug: "audit",
    name: "Audit & Accountancy",
    shortName: "Audit & Accountancy",
    icon: ClipboardCheck,
    category: "Assurance",
    summary:
      "Independent audits and accurate books that build confidence with lenders, investors and regulators.",
    intro:
      "Our Assurance practice delivers independent, risk-focused audits and dependable accounting that lenders, investors and regulators can rely on.",
    subServices: [
      {
        title: "Statutory Audit",
        paragraphs: [
          "We conduct statutory audits of companies, LLPs and other entities in line with the Standards on Auditing issued by ICAI. Our risk-based approach focuses on what matters most while keeping disruption low.",
          "Beyond the opinion, we share practical observations to strengthen reporting and controls.",
        ],
        deliverables: [
          "Audit under the Companies Act, 2013",
          "CARO reporting",
          "Ind AS and AS compliance review",
          "Audit of LLPs, trusts and societies",
          "Management letter with recommendations",
        ],
      },
      {
        title: "Internal Audit",
        paragraphs: [
          "Internal audit gives management an independent view of how processes and controls are working. We build audit plans around your key risks across operations, procurement, sales and payroll.",
          "Findings come with clear, actionable recommendations and follow-up.",
        ],
        deliverables: [
          "Risk-based internal audit plans",
          "Process and control reviews",
          "IFC testing",
          "Fraud risk and compliance checks",
          "Quarterly reports to management",
        ],
      },
      {
        title: "Tax Audit",
        paragraphs: [
          "Businesses and professionals above prescribed limits need a tax audit under Section 44AB. We examine your books and file Form 3CA/3CB-3CD accurately and on time.",
          "Our review also flags tax exposures early, before the return is filed.",
        ],
        deliverables: [
          "Tax audit under Section 44AB",
          "Form 3CA / 3CB and 3CD",
          "Disallowance and TDS verification",
          "Reconciliation with GST returns",
          "Other certifications",
        ],
      },
      {
        title: "Bookkeeping & Accounting",
        paragraphs: [
          "Clean, up-to-date books save time and stress at year-end. We maintain your records on Tally, Zoho Books, QuickBooks or your preferred platform, with regular reconciliations.",
          "You get accurate financial statements, ready for audits, tax filings and management review.",
        ],
        deliverables: [
          "Day-to-day bookkeeping",
          "Bank, vendor and customer reconciliations",
          "Monthly and year-end closing",
          "Financial statement preparation",
          "Fixed asset register",
        ],
      },
    ],
  },
  {
    slug: "international",
    name: "International Accounting",
    shortName: "International Accounting",
    icon: Globe,
    category: "Global Services",
    summary:
      "Outsourced accounting, reporting and payroll support for businesses and firms based outside India.",
    intro:
      "Our Global Services practice provides reliable, cost-effective accounting, reporting and payroll support for overseas businesses and accounting firms.",
    subServices: [
      {
        title: "Outsourced Accounting",
        paragraphs: [
          "We act as an extension of your finance team, handling bookkeeping and accounting for businesses and CPA firms in the US, UK, Australia, the Middle East and beyond.",
          "Secure processes, defined turnaround times and experienced staff ensure quality across time zones.",
        ],
        deliverables: [
          "QuickBooks, Xero, Sage and NetSuite",
          "Payables and receivables management",
          "Bank and card reconciliations",
          "Month-end close support",
          "Sales tax / VAT workings",
        ],
      },
      {
        title: "CFO Outsourcing for Global Companies",
        paragraphs: [
          "Companies expanding internationally need strategic finance support without building a large team. We provide fractional CFO services covering reporting, planning and investor communication.",
          "We also help foreign companies with Indian subsidiaries manage compliance and group reporting.",
        ],
        deliverables: [
          "Fractional CFO for overseas businesses",
          "Budgeting and board reporting",
          "India entry and subsidiary support",
          "Group consolidation",
          "Investor and lender reporting",
        ],
      },
      {
        title: "US / UK GAAP & IFRS Reporting",
        paragraphs: [
          "We prepare financial statements and reporting packs under US GAAP, UK GAAP and IFRS, including conversions, reconciliations and disclosures.",
          "This keeps reporting consistent for parent companies, auditors and investors.",
        ],
        deliverables: [
          "Statements under US GAAP, UK GAAP and IFRS",
          "Ind AS to IFRS / US GAAP conversion",
          "Group reporting packs",
          "Audit-ready schedules",
          "Technical accounting support",
        ],
      },
      {
        title: "Payroll & Compliance Support",
        paragraphs: [
          "Payroll errors affect employee trust and can trigger penalties. We process payroll accurately and on schedule, and support related statutory filings.",
          "For India operations we also manage PF, ESI, professional tax and TDS on salaries.",
        ],
        deliverables: [
          "End-to-end payroll processing",
          "Payslips and payroll reports",
          "Statutory payroll filings",
          "Reimbursements and benefits",
          "Year-end payroll reconciliations",
        ],
      },
    ],
  },
  {
    slug: "other",
    name: "Other Services",
    shortName: "Other Services",
    icon: Briefcase,
    category: "Specialised Advisory",
    summary: "Valuation, IPO readiness and project finance advisory for key business milestones.",
    intro:
      "Our Specialised Advisory practice supports businesses at milestone moments — from valuations and IPO readiness to project financing and long-term financial planning.",
    subServices: [
      {
        title: "Valuation Services",
        paragraphs: [
          "Whether for fundraising, mergers, regulatory compliance or disputes, a well-supported valuation is essential. We use recognised methods to arrive at a fair, defensible value of businesses, shares and intangibles.",
          "Reports are prepared to meet Income-tax Act, Companies Act and FEMA requirements, as applicable.",
        ],
        deliverables: [
          "Business and equity share valuation",
          "Valuation for fundraising and ESOPs",
          "Regulatory valuations",
          "Intangible asset valuation",
          "Purchase price allocation",
        ],
      },
      {
        title: "IPO Advisory & Support",
        paragraphs: [
          "Going public requires careful preparation across finance, governance and compliance. We assess readiness, close gaps in reporting and controls, and work alongside merchant bankers and legal advisors.",
          "SME and Main Board aspirants benefit from our structured, step-by-step approach.",
        ],
        deliverables: [
          "IPO readiness assessment",
          "Restatement of financial statements",
          "Governance and internal controls",
          "Coordination with intermediaries",
          "Post-listing compliance",
        ],
      },
      {
        title: "Project Financing & Financial Planning",
        paragraphs: [
          "New projects need well-structured financing. We prepare detailed project reports and projections, assess viability and help you approach banks with confidence.",
          "We also assist with government subsidy and incentive schemes where applicable.",
        ],
        deliverables: [
          "Detailed project reports (DPR)",
          "Projections and CMA data",
          "Loan syndication support",
          "Subsidy and incentive advisory",
          "Debt restructuring",
        ],
      },
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
