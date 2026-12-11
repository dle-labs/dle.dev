import type { DocumentEncoded } from 'effect/ui/html/Markdown';

import type { BlogFrontmatter } from './blog-vocabulary.ts';

const DEFAULT_AUTHOR = 'Daniel Einars';

export type BlogEntrySummary = {
  slug: string;
  title: string;
  author: string;
  publishedAt: string | null;
  updatedAt: string | null;
  summary: string;
};

type BlogModule = {
  default: DocumentEncoded;
  frontmatter: BlogFrontmatter | undefined;
};

const modules = import.meta.glob<BlogModule>('/src/content/blog/*.md', { eager: true });

const blogEntries = Object.entries(modules)
  .map(([path, module]) => ({
    summary: createSummary(path, module.frontmatter),
    document: module.default
  }))
  .toSorted((left, right) => compareDates(right.summary.publishedAt, left.summary.publishedAt));

export function listBlogEntries(): Array<BlogEntrySummary> {
  return blogEntries.map((entry) => entry.summary);
}

export function getBlogEntry(
  slug: string
): { summary: BlogEntrySummary; document: DocumentEncoded } | undefined {
  return blogEntries.find((entry) => entry.summary.slug === slug);
}

function createSummary(path: string, frontmatter: BlogFrontmatter | undefined): BlogEntrySummary {
  const slug = path.split('/').at(-1)?.replace(/\.md$/, '') ?? path;

  return {
    slug,
    title: frontmatter?.title.trim() || slug,
    author: frontmatter?.author?.trim() || DEFAULT_AUTHOR,
    publishedAt: parseDate(frontmatter?.publishedAt ?? null),
    updatedAt: parseDate(frontmatter?.updatedAt ?? null),
    summary: frontmatter?.description.trim() || 'A short technical note from the archive.'
  };
}

function parseDate(value: string | null) {
  if (!value) {
    return null;
  }

  const parsed = Date.parse(value);

  return Number.isNaN(parsed) ? null : new Date(parsed).toISOString();
}

function compareDates(left: string | null, right: string | null) {
  if (left && right) {
    return left.localeCompare(right);
  }

  if (left) {
    return 1;
  }

  if (right) {
    return -1;
  }

  return 0;
}

const dateFormatter = new Intl.DateTimeFormat('en', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC'
});

export function formatBlogDate(value: string | null): string | null {
  return value ? dateFormatter.format(new Date(value)) : null;
}
