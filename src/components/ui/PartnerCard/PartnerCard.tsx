import { UserRound } from "lucide-react";
import Image from "next/image";

import { Card } from "@/components/ui/Card";
import type { Person } from "@/types";

interface PartnerCardProps {
  person: Person;
}

export function PartnerCard({ person }: PartnerCardProps) {
  return (
    <Card align="center">
      <div className="relative mb-5.5 grid size-37.5 shrink-0 place-items-center overflow-hidden rounded-full border-6 border-white bg-bg-soft text-icon-muted shadow-avatar [&>svg]:size-15">
        {person.image ? (
          <Image src={person.image} alt={person.name} fill sizes="150px" className="object-cover" />
        ) : (
          <UserRound strokeWidth={1.5} aria-hidden="true" />
        )}
      </div>
      <h3 className="mb-2.5 text-title-lg">{person.name}</h3>
      <p className="text-meta font-medium text-primary">{person.qualification}</p>
      <p className="text-meta">{person.role}</p>
    </Card>
  );
}
