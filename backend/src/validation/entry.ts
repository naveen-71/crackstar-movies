import { z } from "zod";

export const entrySchema = z.object({
  title: z.string().min(1),
  type: z.enum(["Movie", "TV Show"]),
  director: z.string().min(1),
  // old fields optional
  budget: z.string().optional(),
  location: z.string().optional(),
  duration: z.string().optional(),
  yearTime: z.string().optional(),
  other: z.string().optional(),
  // new required fields for your form (you asked they must be provided)
  year: z.string().min(1),
  language: z.string().min(1),
  link: z.string().url().min(1),
});
