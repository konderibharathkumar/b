// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Repo is published at: https://konderibharathkumar.github.io/b/
  // This v2 preview will live under /b/v2/
  base: '/b/v2',
  outDir: '../docs/v2',
});
