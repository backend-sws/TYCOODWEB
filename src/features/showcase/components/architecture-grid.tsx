import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { ArchitecturePillar } from "@/features/showcase/schemas/architecture.schema";

export interface ArchitectureGridProps {
  pillars: ArchitecturePillar[];
}

export function ArchitectureGrid({ pillars }: ArchitectureGridProps) {
  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {pillars.map((pillar) => (
        <li key={pillar.id}>
          <Card className="h-full">
            <div className="flex items-center justify-between gap-2">
              <Badge tone="accent">{pillar.directory}</Badge>
            </div>
            <CardTitle className="mt-4">{pillar.title}</CardTitle>
            <CardDescription>{pillar.summary}</CardDescription>
            <ul className="mt-4 space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300">
              {pillar.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span aria-hidden="true" className="text-emerald-600 dark:text-emerald-400">
                    •
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </Card>
        </li>
      ))}
    </ul>
  );
}
