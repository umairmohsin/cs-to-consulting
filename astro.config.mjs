// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  // Update `site` to your final deployed URL so OG tags and sitemaps resolve absolutely.
  site: 'https://cs-to-consulting.example.com',
  integrations: [react(), mdx()],
});
