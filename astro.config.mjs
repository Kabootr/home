// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
//
// Output is fully static — deployed to Cloudflare via Workers Static Assets
// (see wrangler.jsonc → assets.directory). No Cloudflare adapter needed for
// a static site; the adapter is only required when running SSR on Workers.
export default defineConfig({
  output: 'static',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
