import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub fills these in when it publishes (see .github/workflows/deploy.yml), so the
// site works at both username.github.io/repo-name and a custom domain.
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.includes('/thanks/') })],
});
