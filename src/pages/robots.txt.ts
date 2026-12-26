import type { APIRoute } from 'astro';
import { path } from '../content';

// Everyone is welcome, including AI assistants and their crawlers.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL(path('sitemap-index.xml'), site)}\n`);
