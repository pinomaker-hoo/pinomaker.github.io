import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://pinomaker.dev',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // Numeric root URLs are redirects from the old Tistory blog.
      filter: (url) => !/^\/\d+\/?$/.test(new URL(url).pathname),
    }),
  ],
});
