import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const cheatsheets = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cheatsheets' }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string(),
    description: z.string(),
    modules: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    badge: z.string().default('Referencia rápida'),
    icon: z.string().default('C++'),
    accent: z.enum(['mod-1', 'mod-2', 'mod-3', 'mod-4', 'gold']).default('mod-3'),
    order: z.number().default(100),
    tocDepth: z.number().int().min(2).max(3).default(3),
    layout: z.enum(['guide', 'glossary']).default('guide'),
    updatedAt: z.string().optional(),
    sourceNote: z.string().optional(),
  }),
});

export const collections = { cheatsheets };
