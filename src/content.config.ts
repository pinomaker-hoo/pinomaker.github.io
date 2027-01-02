import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const postSchema = z.object({
  title: z.string(),
  description: z.string(),
  pubDate: z.coerce.date(),
  category: z.string().optional(),
  tags: z.array(z.string()).optional(),
  tistoryId: z.number().int().positive().optional(),
  source: z.object({
    title: z.string(),
    author: z.string(),
    publisher: z.string(),
    pubDate: z.coerce.date(),
    url: z.url(),
  }).optional(),
});

const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: postSchema,
});

const postsEn = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts-en' }),
  schema: postSchema,
});

export const collections = { posts, postsEn };
