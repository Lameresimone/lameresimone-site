import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://lameresimone.fr',
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/merci-guide') &&
        !page.includes('/bon-cadeau-visuel') &&
        !page.includes('/mentions-legales') &&
        !page.includes('/cgv') &&
        !page.includes('/politique-confidentialite'),
    }),
  ],
});
