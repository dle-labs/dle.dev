import { Schema } from 'effect';

// The Markdown vocabulary of the blog posts. The Vite plugin uses it to
// validate every post at build time, and the post page uses it to render
// the islands. Keep this module free of component imports, because
// `vite.config.ts` imports it.

const CalloutVariant = Schema.Literals(['note', 'tip', 'warn', 'quote']);

export const BlogIslands = {
  // :::Callout{variant="warn" title="Before you start"} ... :::
  Callout: Schema.Struct({
    variant: Schema.optionalKey(CalloutVariant),
    title: Schema.optionalKey(Schema.String)
  }),
  // ::::Tabs{tabs="debounce:Debounce|throttle:Throttle"} with one
  // :::TabPanel{value="debounce"} ... ::: per tab inside it.
  Tabs: Schema.Struct({ tabs: Schema.String }),
  TabPanel: Schema.Struct({ value: Schema.String }),
  // :::Terminal{title="Local bootstrap"} ... :::
  Terminal: Schema.Struct({ title: Schema.optionalKey(Schema.String) }),
  // :::Window{title="Workflow step"} ... :::
  Window: Schema.Struct({ title: Schema.optionalKey(Schema.String) })
};

export const BlogInlineIslands = {};

export const BlogFrontmatter = Schema.Struct({
  title: Schema.String,
  description: Schema.String,
  publishedAt: Schema.optionalKey(Schema.String),
  updatedAt: Schema.optionalKey(Schema.String),
  author: Schema.optionalKey(Schema.String)
});

export type BlogFrontmatter = typeof BlogFrontmatter.Type;

export type CalloutVariant = typeof CalloutVariant.Type;

export function parseTabs(tabs: string): Array<{ value: string; label: string }> {
  return tabs
    .split('|')
    .map((entry) => entry.trim())
    .filter((entry) => entry.length > 0)
    .map((entry) => {
      const separator = entry.indexOf(':');
      return separator === -1
        ? { value: entry, label: entry }
        : { value: entry.slice(0, separator), label: entry.slice(separator + 1) };
    });
}
