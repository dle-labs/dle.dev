import tailwindcss from '@tailwindcss/vite';
import { plugin as effectUiServer } from 'effect/ui/html/HtmlServerVite';
import { markdown } from 'effect/ui/html/MarkdownVite';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { imagetools } from 'vite-imagetools';

import { inlineCss } from './build/inline-css.ts';
import { sitemap } from './build/sitemap.ts';
import {
  BlogFrontmatter,
  BlogInlineIslands,
  BlogIslands
} from './src/lib/content/blog-vocabulary.ts';

export default defineConfig({
  resolve: {
    alias: {
      $lib: fileURLToPath(new URL('./src/lib', import.meta.url))
    }
  },
  server: {
    port: 4000,
    strictPort: false,
    allowedHosts: ['mkc-dev.intra.dle.dev']
  },
  preview: {
    port: 4000
  },
  plugins: [
    imagetools(),
    tailwindcss(),
    markdown({
      islands: BlogIslands,
      inlineIslands: BlogInlineIslands,
      frontmatter: BlogFrontmatter
    }),
    sitemap({
      origin: 'https://dle.dev',
      blogDirectory: fileURLToPath(new URL('./src/content/blog', import.meta.url))
    }),
    inlineCss(),
    effectUiServer({ entry: '/src/entry.server.ts' })
  ]
});
