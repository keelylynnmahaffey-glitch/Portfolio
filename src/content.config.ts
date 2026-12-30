import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const galleries = defineCollection({
  loader: glob({
    pattern: '**/index.md',
    base: './src/content/galleries',
  }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().optional(),
    photos: z.array(z.object({
      filename: z.string().regex(/^[^/\\]+\.(?:jpe?g|webp)$/i, 'Use a .jpg, .jpeg, or .webp filename'),
      alt: z.string().min(1),
      caption: z.string().optional(),
    })),
  }),
});

const about = defineCollection({
  loader: glob({
    pattern: 'index.md',
    base: './src/content/about',
  }),
  schema: z.object({
    title: z.string().min(1),
    photo: z.object({
      filename: z.string().regex(/^[^/\\]+\.(?:jpe?g|webp)$/i, 'Use a .jpg, .jpeg, or .webp filename'),
      alt: z.string().min(1),
    }).optional(),
  }),
});

export const collections = { galleries, about };
