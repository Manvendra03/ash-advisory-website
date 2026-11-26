import { PeopleSection } from "@/components/sections/team/PeopleSection";
import { HOME_SECTIONS } from "@/constants/home";
import { PARTNERS } from "@/constants/partners";

export function PartnersSection() {
  return <PeopleSection heading={HOME_SECTIONS.partners} people={PARTNERS} background="soft" />;
}
