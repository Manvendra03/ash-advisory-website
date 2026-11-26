import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CAREERS_PAGE } from "@/constants/pages";
import { ROUTES } from "@/constants/routes";
import type { JobOpening } from "@/types";

export function JobCard({ job }: { job: JobOpening }) {
  return (
    <Card layout="row">
      <div>
        <h3 className="mb-1.5 text-title-md">{job.title}</h3>
        <ul className="flex flex-wrap gap-5 text-meta">
          {job.meta.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-1.5">
              <Icon className="size-4 text-primary" aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
        <p className="mt-2 max-w-job text-copy">{job.description}</p>
      </div>
      <Button href={ROUTES.CONTACT} withArrowCircle>
        {CAREERS_PAGE.applyLabel}
        <span className="sr-only"> for {job.title}</span>
      </Button>
    </Card>
  );
}
