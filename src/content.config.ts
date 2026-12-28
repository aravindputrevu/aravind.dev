import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const article = z.object({
  title: z.string(),
  date: z.coerce.date().optional(),
  tags: z.array(z.string()).optional(),
  thumbnail: z.string().optional(),
  description: z.string().nullish(),
});

// The Markdown frontmatter slugs are also the published URLs.
const markdown = (collection: string) => glob({
  base: `./src/content/${collection}`,
  pattern: '**/*.md',
});

export const collections = {
  posts: defineCollection({
    loader: markdown('posts'),
    schema: article.extend({
      date: z.coerce.date(),
      hidden: z.boolean().default(false),
    }),
  }),
  guides: defineCollection({ loader: markdown('guides'), schema: article }),
  presentations: defineCollection({ loader: markdown('presentations'), schema: article }),
};
