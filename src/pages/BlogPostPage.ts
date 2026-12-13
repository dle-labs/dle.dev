import { Schema } from 'effect';
import { Head, UiSchema } from 'effect/ui';
import { Html, HtmlHead, Markdown } from 'effect/ui/html';

import { ArticleCallout } from '$lib/components/blog/ArticleCallout.ts';
import { ArticleTabPanel, ArticleTabs } from '$lib/components/blog/ArticleTabs.ts';
import { ArticleTerminal } from '$lib/components/blog/ArticleTerminal.ts';
import { ArticleWindow } from '$lib/components/blog/ArticleWindow.ts';
import { CodeBlock } from '$lib/components/blog/code-highlight.ts';
import { proseClass, Typography } from '$lib/components/typography.ts';
import { formatBlogDate, getBlogEntry, listBlogEntries } from '$lib/content/blog.ts';
import { BlogIslands, parseTabs } from '$lib/content/blog-vocabulary.ts';
import { cn } from '$lib/utils.ts';

import { AppRoute } from '../routes.ts';
import { BlogHeaderPanel, BlogMain, panelClass } from './blog-layout.ts';

// For each `TabPanel` island, in document order, the occurrence index of
// the `Tabs` island around it. Island views only get their own occurrence
// index, so a panel looks up its tabs here to know whether it is active.
function panelOwners(document: Markdown.Document): Array<number> {
  const owners: Array<number> = [];
  let tabsCount = 0;

  const walk = (blocks: ReadonlyArray<Markdown.Block>, owner: number | null) => {
    for (const block of blocks) {
      if (block._tag === 'Island') {
        if (block.name === 'Tabs') {
          const index = tabsCount++;
          walk(block.blocks, index);
          continue;
        }

        if (block.name === 'TabPanel') {
          owners.push(owner ?? -1);
        }

        walk(block.blocks, owner);
      } else if (block._tag === 'Blockquote') {
        walk(block.blocks, owner);
      } else if (block._tag === 'List') {
        for (const item of block.items) walk(item.blocks, owner);
      }
    }
  };

  walk(document.blocks, null);

  return owners;
}

function tabValues(document: Markdown.Document): Array<string> {
  const values: Array<string> = [];

  const walk = (blocks: ReadonlyArray<Markdown.Block>) => {
    for (const block of blocks) {
      if (block._tag !== 'Island') continue;
      if (block.name === 'Tabs')
        values.push(parseTabs(block.attributes.tabs ?? '')[0]?.value ?? '');
      walk(block.blocks);
    }
  };

  walk(document.blocks);

  return values;
}

export const BlogPostMessage = UiSchema.TaggedEnum({
  SelectedTab: { tabs: Schema.Number, value: Schema.String }
});

export const BlogPostPage = Html.component({
  name: 'BlogPostPage',
  props: Schema.Struct({ slug: Schema.String }),
  // The active value of each `Tabs` island, by its occurrence index.
  model: Schema.Struct({ activeTabs: Schema.Record(Schema.String, Schema.String) }),
  message: BlogPostMessage
}).make({
  init: () => ({ activeTabs: {} }),
  update: {
    SelectedTab: ($, { tabs, value }) =>
      $.set({ activeTabs: { ...$.model.activeTabs, [String(tabs)]: value } })
  },
  head: ($) => {
    const entry = getBlogEntry($.props.slug);

    return entry
      ? [
          Head.title(`${entry.summary.title} - Daniel L. Einars`),
          HtmlHead.meta({ name: 'description', content: entry.summary.summary })
        ]
      : [Head.title('Post not found - Daniel L. Einars')];
  },
  view: (h, model) => {
    const entry = getBlogEntry(h.props.slug);

    if (!entry) {
      return BlogMain(h, [
        BlogHeaderPanel(h, {
          class: 'mx-auto max-w-4xl',
          children: [
            Typography(h, { as: 'p', variant: 'eyebrow-wide' }).children('Blog'),
            Typography(h, { as: 'h1', variant: 'page-title', class: 'mt-4' }).children(
              'Blog post not found'
            ),
            Typography(h, { as: 'p', variant: 'body-lead', class: 'mt-5 max-w-2xl' }).children(
              h.a
                .attr('href', AppRoute.Blog.href())
                .class('text-primary underline-offset-4 hover:underline')
                .children('Back to all posts')
            )
          ]
        })
      ]);
    }

    const { summary } = entry;
    const document = Markdown.decodeDocument(entry.document);
    const owners = panelOwners(document);
    const firstTabs = tabValues(document);
    const activeOf = (tabs: number) => model.activeTabs[String(tabs)] ?? firstTabs[tabs];
    const publishedAt = formatBlogDate(summary.publishedAt);
    const updatedAt = formatBlogDate(summary.updatedAt);
    const relatedEntries = listBlogEntries()
      .filter((candidate) => candidate.slug !== summary.slug)
      .slice(0, 3);

    return BlogMain(h, [
      BlogHeaderPanel(h, {
        class: 'mx-auto max-w-4xl',
        children: [
          Typography(h, { as: 'p', variant: 'eyebrow-wide' }).children('Blog'),
          Typography(h, { as: 'h1', variant: 'page-title', class: 'mt-4' }).children(summary.title),
          h.div
            .class('mt-6 flex flex-wrap items-center gap-x-5 gap-y-2')
            .children(
              Typography(h, { as: 'span', variant: 'meta' }).children(summary.author),
              publishedAt && Typography(h, { as: 'span', variant: 'meta' }).children(publishedAt),
              updatedAt &&
                Typography(h, { as: 'span', variant: 'meta' }).children(`Updated ${updatedAt}`)
            ),
          Typography(h, { as: 'p', variant: 'body-lead', class: 'mt-5 max-w-2xl' }).children(
            summary.summary
          )
        ]
      }),
      h.section
        .class(
          'mx-auto mt-8 grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start'
        )
        .children(
          h.article.class('min-w-0 px-1 sm:px-2 lg:px-0').children(
            Markdown.view(h, document, {
              views: {
                CodeBlock: (h, codeBlock) =>
                  CodeBlock(
                    h,
                    codeBlock.value,
                    codeBlock.language._tag === 'Some' ? codeBlock.language.value : undefined
                  )
              },
              islands: Markdown.islandsFor(BlogIslands, {
                Callout: (h, attributes, content) => ArticleCallout(h, attributes, content),
                Terminal: (h, attributes, content) => ArticleTerminal(h, attributes, content),
                Window: (h, attributes, content) => ArticleWindow(h, attributes, content),
                Tabs: (h, { tabs }, content, occurrence) =>
                  ArticleTabs(
                    h,
                    {
                      key: `tabs-${occurrence}`,
                      tabs,
                      active: activeOf(occurrence),
                      onSelect: (value) => BlogPostMessage.SelectedTab({ tabs: occurrence, value })
                    },
                    content
                  ),
                TabPanel: (h, { value }, content, occurrence) => {
                  const owner = owners[occurrence] ?? -1;
                  return ArticleTabPanel(
                    h,
                    {
                      value,
                      active: activeOf(owner) === value,
                      onReveal: BlogPostMessage.SelectedTab({ tabs: owner, value })
                    },
                    content
                  );
                }
              })
            }).class(proseClass)
          ),
          relatedEntries.length > 0 &&
            h.aside.class(cn('px-6 py-7 sm:px-8 sm:py-8 lg:sticky lg:top-28', panelClass)).children(
              Typography(h, { as: 'p', variant: 'eyebrow', class: 'tracking-[0.26em]' }).children(
                'More posts'
              ),
              h.div.class('mt-5 space-y-4').children(
                ...relatedEntries.map((related) =>
                  h.a
                    .class(
                      'block rounded-[1.25rem] border border-black/8 px-4 py-4 transition-colors hover:bg-black/[0.025] dark:border-white/10 dark:hover:bg-white/[0.03]'
                    )
                    .attr('href', AppRoute.BlogPost.href({ params: { slug: related.slug } }))
                    .children(
                      Typography(h, { as: 'p', variant: 'card-title-lg' }).children(related.title),
                      Typography(h, { as: 'p', variant: 'body-sm', class: 'mt-2' }).children(
                        related.summary
                      )
                    )
                )
              )
            )
        )
    ]);
  }
});
