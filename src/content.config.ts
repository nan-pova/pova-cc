import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const baseSchema = z.object({
  title: z.string(),
  date: z.date(),
  draft: z.boolean().default(false),
  image: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

const diary = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/diary" }),
  schema: baseSchema.extend({ mood: z.string().optional() }),
});

const poems = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/poems" }),
  schema: baseSchema,
});

const dreams = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/dreams" }),
  schema: baseSchema,
});

const prose = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/prose" }),
  schema: baseSchema,
});

const reading = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/reading" }),
  schema: baseSchema.extend({ url: z.string().optional() }),
});

const quotes = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/quotes" }),
  schema: baseSchema,
});

const novel = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/novel-residue" }),
  schema: baseSchema.extend({ chapter: z.number().optional() }),
});

const on = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/on" }),
  schema: baseSchema,
});

export const collections = { diary, poems, dreams, prose, reading, quotes, on, novel };
