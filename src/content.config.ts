import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const diary = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/diary" }),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    mood: z.string().optional(),
    draft: z.boolean().default(false),
    image: z.string().optional(),
    tags: z.array(z.string()).optional(),
  }),
});

const poems = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/poems" }),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    draft: z.boolean().default(false),
    image: z.string().optional(),
    tags: z.array(z.string()).optional(),
  }),
});

const dreams = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/dreams" }),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    draft: z.boolean().default(false),
    image: z.string().optional(),
    tags: z.array(z.string()).optional(),
  }),
});

const prose = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/prose" }),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    draft: z.boolean().default(false),
    image: z.string().optional(),
    tags: z.array(z.string()).optional(),
  }),
});

export const collections = { diary, poems, dreams, prose };
