import { z } from "zod";

export const architecturePillarSchema = z.object({
  id: z.string(),
  title: z.string(),
  summary: z.string(),
  directory: z.string(),
  highlights: z.array(z.string()),
});

export type ArchitecturePillar = z.infer<typeof architecturePillarSchema>;
