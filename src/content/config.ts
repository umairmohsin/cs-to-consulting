import { defineCollection, z } from 'astro:content';

// Shared schema for every roadmap/reference section. Sections render in `order`.
const sectionSchema = z.object({
  title: z.string(),
  order: z.number(),
  icon: z.string().default('•'),
  summary: z.string(),
  // Optional tag shown on technical sections to flag role niche (AI / Analytics / Engineering)
  roleTags: z.array(z.string()).optional(),
});

const business = defineCollection({ type: 'content', schema: sectionSchema });
const technical = defineCollection({ type: 'content', schema: sectionSchema });
const shared = defineCollection({ type: 'content', schema: sectionSchema });

export const collections = { business, technical, shared };
