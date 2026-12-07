import { Eyebrow } from "@/components/ui/Eyebrow";

interface ServiceJumpNavProps {
  title: string;
  /** In-page targets: each id must match an element on the same page. */
  links: readonly { id: string; label: string }[];
}

/** Boxed in-page links shown on the right of the services page banner. */
export function ServiceJumpNav({ title, links }: ServiceJumpNavProps) {
  return (
    <nav
      aria-labelledby="service-jump-title"
      className="rounded-panel border border-white bg-service-box p-8 shadow-dropdown"
    >
      <Eyebrow id="service-jump-title" tone="blue" className="mb-5">
        {title}
      </Eyebrow>
      <ul className="flex flex-wrap gap-2.5">
        {links.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="block rounded-pill border border-primary/15 bg-white/80 px-4 py-1.5 text-small font-medium text-heading transition-colors hover:border-primary hover:bg-white hover:text-primary"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
