import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { sectionIds } from './site.config';
import { sources } from './data/sources';
import { glossary } from './data/glossary';

const sourceId = z.string().refine((id) => id in sources, 'Unknown source id. Add it to src/data/sources.ts');
const termId = z
  .string()
  .refine((id) => glossary.some((t) => t.id === id), 'Unknown term id. Add it to src/data/glossary.ts');

const docs = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/docs' }),
  schema: z
    .object({
      title: z.string(),
      /** Short label for the sidebar and breadcrumbs. */
      nav: z.string(),
      /** One or two sentences. Also used for search results and the meta description. */
      summary: z.string(),
      section: z.enum(sectionIds),
      order: z.number(),
      level: z.enum(['Beginner', 'Intermediate', 'Advanced']),
      /** Date a person last compared the page with its sources. Required for regulations. */
      reviewed: z.coerce.date().optional(),
      /** Key facts table shown at the top of a page. */
      facts: z.array(z.object({ label: z.string(), value: z.string() })).optional(),
      /** Glossary ids shown as "Key terms". */
      terms: z.array(termId).default([]),
      /** Ecosystem layers, used by the filter on the attack vectors page. */
      layers: z.array(z.string()).default([]),
      mistakes: z.array(z.object({ claim: z.string(), fact: z.string() })).default([]),
      /** Source ids from src/data/sources.ts, shown as "Sources and further reading". */
      sources: z.array(sourceId).default([]),
    })
    .refine((d) => d.section !== 'regulations' || d.reviewed, 'Regulation pages need a "reviewed" date'),
});

export const collections = { docs };
