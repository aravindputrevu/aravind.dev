import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://aravind.dev',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'never' },
  integrations: [
    // This unlisted article is linked directly from two published guides.
    sitemap({ filter: (url) => new URL(url).pathname !== '/elastic-cloud-apm' }),
  ],
  markdown: {
    shikiConfig: {
      theme: 'nord',
      wrap: true
    },
    remarkPlugins: [],
    rehypePlugins: [],
  },
});
