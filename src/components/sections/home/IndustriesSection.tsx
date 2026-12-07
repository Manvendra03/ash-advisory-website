import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HOME_SECTIONS } from "@/constants/home";
import { INDUSTRIES } from "@/constants/industries";

export function IndustriesSection() {
  return (
    <Section background="soft">
      <Container>
        <FadeIn>
          <SectionHeading {...HOME_SECTIONS.industries} />
        </FadeIn>
        <ul className="mt-12.5 grid grid-cols-2 gap-5.5 md:grid-cols-3 lg:grid-cols-6">
          {INDUSTRIES.map(({ label, icon: Icon }, index) => (
            <li key={label}>
              <FadeIn delay={index % 4}>
                <div
                  title={label}
                  className="group relative grid h-37.5 place-items-center rounded-card border border-line-soft bg-primary-soft text-primary transition-all hover:-translate-y-1.25 hover:shadow-tile-hover"
                >
                  <Icon className="size-15.5 transition-transform group-hover:-translate-y-2.5" />
                  <span className="absolute inset-x-1 bottom-3.5 translate-y-1.5 text-center text-caption font-medium text-heading opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                    {label}
                  </span>
                </div>
              </FadeIn>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
