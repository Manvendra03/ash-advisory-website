import { Briefcase, Clock, Layers, MapPin } from "lucide-react";

import type { JobOpening } from "@/types";

import { SITE_CONFIG } from "./site";

export const JOB_OPENINGS: readonly JobOpening[] = [
  {
    id: "article-assistant",
    title: "[Article Assistant (CA Intermediate)]",
    meta: [
      { icon: MapPin, label: SITE_CONFIG.city },
      { icon: Clock, label: "Full-time" },
      { icon: Layers, label: "Audit & Taxation" },
    ],
    description:
      "Hands-on exposure to statutory audits, GST and income tax compliance under the guidance of our partners.",
  },
  {
    id: "chartered-accountant",
    title: "[Qualified Chartered Accountant]",
    meta: [
      { icon: MapPin, label: SITE_CONFIG.city },
      { icon: Clock, label: "Full-time" },
      { icon: Briefcase, label: "[0–3 years]" },
    ],
    description:
      "Lead client assignments in direct and indirect tax, review compliance work and support advisory engagements.",
  },
  {
    id: "accounts-executive",
    title: "[Accounts Executive – International Accounting]",
    meta: [
      { icon: MapPin, label: "[CITY / Hybrid]" },
      { icon: Clock, label: "Full-time" },
      { icon: Briefcase, label: "[1–4 years]" },
    ],
    description:
      "Manage bookkeeping and reporting for overseas clients on QuickBooks, Xero and similar platforms.",
  },
];
