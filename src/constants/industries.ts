import {
  FinancialServicesIcon,
  HospitalityIcon,
  ImportExportIcon,
  LogisticsIcon,
  ManufacturingIcon,
  RetailIcon,
} from "@/components/icons/industries";
import type { Industry } from "@/types";

export const INDUSTRIES: readonly Industry[] = [
  { label: "Manufacturing", icon: ManufacturingIcon },
  { label: "Financial Services", icon: FinancialServicesIcon },
  { label: "Logistics", icon: LogisticsIcon },
  { label: "Trading & Retail", icon: RetailIcon },
  { label: "Import & Export", icon: ImportExportIcon },
  { label: "Hospitality", icon: HospitalityIcon },
];
