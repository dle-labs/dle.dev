import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import type { Plugin } from 'vite';

type SitemapUrl = {
  path: string;
  changeFrequency: 'daily' | 'weekly' | 'monthly';
  priority: string;
  lastModified?: string | undefined;
};

type SitemapOptions = {
  origin: string;
  blogDirectory: string;
};

// Writes `sitemap.xml` into the client build, with the home page, the blog
// index and one entry per Markdown post.
export function sitemap(options: SitemapOptions): Plugin {
  return {
    name: 'dle:sitemap',
    applyToEnvironment: (environment) => environment.name === 'client',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: renderSitemap(options.origin, collectUrls(options.blogDirectory))
      });
    }
  };
}

function collectUrls(blogDirectory: string): Array<SitemapUrl> {
  const posts = readdirSync(blogDirectory)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const frontmatter = readFrontmatter(readFileSync(join(blogDirectory, file), 'utf8'));
      return {
        slug: file.replace(/\.md$/, ''),
        lastModified: formatDate(frontmatter.updatedAt ?? frontmatter.publishedAt)
      };
    });

  const mostRecentPost = posts
    .map((post) => post.lastModified)
    .filter((value): value is string => value !== undefined)
    .toSorted()
    .at(-1);

  return [
    { path: '/', changeFrequency: 'weekly', priority: '1.0' },
    { path: '/blog', changeFrequency: 'weekly', priority: '0.8', lastModified: mostRecentPost },
    ...posts.map((post) => ({
      path: `/blog/${post.slug}`,
      changeFrequency: 'monthly' as const,
      priority: '0.6',
      lastModified: post.lastModified
    }))
  ];
}

function readFrontmatter(source: string): Record<string, string> {
  const block = /^---\r?\n([\s\S]*?)\r?\n---/.exec(source)?.[1] ?? '';
  const entries = block.split(/\r?\n/).flatMap((line) => {
    const separator = line.indexOf(':');
    if (separator === -1) return [];
    const value = line
      .slice(separator + 1)
      .trim()
      .replace(/^(['"])(.*)\1$/, '$2');
    return [[line.slice(0, separator).trim(), value] as const];
  });

  return Object.fromEntries(entries);
}

function formatDate(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const parsed = Date.parse(value);
  return Number.isNaN(parsed) ? undefined : new Date(parsed).toISOString().slice(0, 10);
}

function renderSitemap(origin: string, urls: Array<SitemapUrl>): string {
  const entries = urls.map((url) =>
    [
      '  <url>',
      renderTag('loc', new URL(url.path, origin).href),
      renderTag('lastmod', url.lastModified),
      renderTag('changefreq', url.changeFrequency),
      renderTag('priority', url.priority),
      '  </url>'
    ]
      .filter(Boolean)
      .join('\n')
  );

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
    ''
  ].join('\n');
}

function renderTag(name: string, value: string | undefined): string {
  return value ? `    <${name}>${escapeXml(value)}</${name}>` : '';
}

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}
