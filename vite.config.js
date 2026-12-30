import { readFileSync } from 'node:fs';
import adapter from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

// Server code reads process.env, which Vite does not populate from .env
try {
  process.loadEnvFile();
} catch {
  // no .env file: rely on the real environment
}

const { version } = JSON.parse(
  readFileSync(new URL('package.json', import.meta.url), { encoding: 'utf8' })
);

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit({
      adapter: adapter(),
      version: { name: version },
      csp: {
        directives: {
          'default-src': ['self'],
          'script-src': ['self'],
          // Svelte transitions and Floating UI set inline styles
          'style-src': ['self', 'unsafe-inline'],
          'img-src': ['self', 'data:', 'blob:'],
          'object-src': ['none'],
          'base-uri': ['self'],
          'form-action': ['self'],
          'frame-ancestors': ['none']
        }
      }
    })
  ]
});
