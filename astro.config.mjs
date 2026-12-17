// @ts-check
import { defineConfig } from 'astro/config';

const base = process.env.SITE_BASE || '/';

export default defineConfig({
  site: process.env.SITE_URL || 'https://keita777-git.github.io',
  base,
  trailingSlash: 'always',
  server: {
    allowedHosts: ['.trycloudflare.com', '.lhr.life', '.pinggy.link', '.pinggy-free.link', '.pinggy.net'],
  },
  vite: {
    preview: {
      allowedHosts: ['.trycloudflare.com', '.lhr.life', '.pinggy.link', '.pinggy-free.link', '.pinggy.net'],
    },
  },
});
