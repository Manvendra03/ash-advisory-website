import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

interface CtaCardProps {
  eyebrow: string;
  title: string;
  /** Renders the title as a large link (e.g. a phone number) instead of a heading. */
  titleHref?: string;
  text: string;
  buttonLabel: string;
  href: string;
}

export function CtaCard({ eyebrow, title, titleHref, text, buttonLabel, href }: CtaCardProps) {
  return (
    <div className="relative flex flex-wrap items-center justify-between gap-7.5 overflow-hidden rounded-panel bg-surface-dark px-7.5 py-12.5 after:absolute after:-top-20 after:-right-15 after:size-57.5 after:rounded-full after:bg-accent md:px-17.5 md:py-19">
      <div className="relative z-10">
        <Eyebrow tone="gold" uppercase>
          {eyebrow}
        </Eyebrow>
        {titleHref ? (
          <a href={titleHref} className="mt-0.5 mb-3.5 block text-phone font-semibold text-white">
            {title}
          </a>
        ) : (
          <h2 className="mb-2.5 text-h2 text-white">{title}</h2>
        )}
        <p className="max-w-call text-ui text-on-dark-muted">{text}</p>
      </div>
      <Button href={href} variant="white" className="relative z-10">
        {buttonLabel}
      </Button>
    </div>
  );
}
