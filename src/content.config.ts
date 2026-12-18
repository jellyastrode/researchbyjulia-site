import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    pubDate: z.coerce.date(),
    description: z.string(),
    coverImage: z.string(),
    categories: z.array(z.string()).default([]),
  }),
});

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/case-studies' }),
  schema: z.object({
    order: z.number(),
    slug: z.string(),
    title: z.string(),
    cardTitle: z.string(),
    subtitle: z.string(),
    cardSummary: z.string(),
    company: z.string(),
    role: z.string(),
    methods: z.array(z.string()),
    stakeholders: z.string(),
    duration: z.string(),
    thumbnail: z.string(),
    heroImage: z.string().optional(),
    kpis: z.array(
      z.object({
        value: z.string(),
        label: z.string(),
      })
    ),
    sections: z.array(
      z.object({
        id: z.string(),
        label: z.string(),
      })
    ),
  }),
});

export const collections = {
  articles,
  'case-studies': caseStudies,
};
