import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const publications = defineCollection({
  loader: glob({ base: './src/content/publications', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    contentType: z.enum([
      'critical-analysis',
      'academic-reflection',
      'literary-encounter',
      'editorial',
      'final-conclusion',
    ]),
    authors: z.array(z.string().min(1)).min(1),
    category: z.string().min(1).optional(),
    tags: z.array(z.string().min(1)).default([]),
    courseModules: z.array(z.string().min(1)).default([]),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    draft: z.boolean().default(true),
    featured: z.boolean().default(false),
    coverImage: z.string().optional(),
    alt: z.string().optional(),
    credit: z.string().optional(),
    locations: z.array(z.string().min(1)).default([]),
    encounterOption: z.enum(['A', 'B']).optional(),
  }),
});

export const collections = { publications };
