import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const research = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/research' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    year: z.number().int(),
    period: z.string(),
    stage: z.enum(['current', 'earlier']),
    venue: z.string().optional(),
    status: z.string().optional(),
    collaborators: z.string(),
    links: z.array(z.object({ label: z.string(), url: z.url(), source: z.string().optional() })),
    figure: z.object({
      image: image(),
      alt: z.string(),
      caption: z.string(),
      inset: z.object({ image: image(), alt: z.string() }).optional(),
    }).optional(),
  }),
});

export const collections = { research };
