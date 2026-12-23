import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ucse-ayp.github.io',
  base: '/',
  output: 'static',
  compressHTML: true,
  markdown: {
    shikiConfig: {
      theme: 'github-dark-dimmed',
      wrap: false,
    },
  },
});
