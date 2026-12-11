import { Schema } from 'effect';
import { Head } from 'effect/ui';
import { Html, HtmlHead } from 'effect/ui/html';

import { Typography } from '$lib/components/typography.ts';
import { ButtonLink } from '$lib/components/ui/button.ts';
import { formatBlogDate, listBlogEntries } from '$lib/content/blog.ts';

import { AppRoute } from '../routes.ts';
import { BlogHeaderPanel, BlogMain } from './blog-layout.ts';

export const BlogIndexPage = Html.component({
  name: 'BlogIndexPage',
  model: Schema.Null,
  message: Schema.Never
}).make({
  init: () => null,
  update: ($) => $.model,
  head: () => [
    Head.title('Blog - Daniel L. Einars'),
    HtmlHead.meta({
      name: 'description',
      content:
        'Technical writing on frontend engineering, architecture, and product implementation.'
    })
  ],
  view: (h) =>
    BlogMain(h, [
      BlogHeaderPanel(h, {
        class: 'mx-auto max-w-6xl',
        children: [
          Typography(h, { as: 'p', variant: 'eyebrow-wide' }).children('Blog'),
          Typography(h, { as: 'h1', variant: 'page-title', class: 'mt-4' }).children(
            'Notes on frontend systems, architecture, and the edge cases worth remembering.'
          ),
          Typography(h, { as: 'p', variant: 'body-lead', class: 'mt-5 max-w-2xl' }).children(
            'A running archive of implementation notes, framework comparisons, and small technical write-ups.'
          )
        ]
      }),
      h.section.class('mx-auto mt-8 max-w-6xl').children(
        h.div.class('grid gap-4 md:grid-cols-2 xl:grid-cols-3').children(
          ...listBlogEntries().map((entry) => {
            const updatedAt = formatBlogDate(entry.updatedAt);

            return h.article
              .class(
                'group relative overflow-hidden rounded-[1.75rem] border border-black/8 bg-white/72 p-6 shadow-[0_32px_100px_-58px_rgba(15,23,42,0.62)] backdrop-blur-2xl transition-transform duration-300 hover:-translate-y-1 dark:border-white/10 dark:bg-white/[0.05]'
              )
              .children(
                h.div.class(
                  'pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent dark:via-white/12'
                ),
                h.div
                  .class('flex items-center justify-between gap-3')
                  .children(
                    Typography(h, { as: 'span', variant: 'meta' }).children(
                      formatBlogDate(entry.publishedAt) ?? 'Archive note'
                    ),
                    updatedAt &&
                      Typography(h, { as: 'span', variant: 'meta' }).children(
                        `Updated ${updatedAt}`
                      )
                  ),
                h.div.class('mt-5').children(
                  Typography(h, { as: 'h2', variant: 'article-card-title' }).children(entry.title),
                  Typography(h, {
                    as: 'p',
                    variant: 'body-sm',
                    class: 'mt-4 sm:text-[0.95rem] sm:leading-7'
                  }).children(entry.summary)
                ),
                h.div.class('mt-6 border-t border-black/8 pt-4 dark:border-white/10').children(
                  h.div.class('flex items-center justify-between gap-4').children(
                    Typography(h, {
                      as: 'p',
                      variant: 'meta',
                      class: 'tracking-[0.22em]'
                    }).children(entry.slug),
                    ButtonLink(h, AppRoute.BlogPost.href({ params: { slug: entry.slug } }), {
                      variant: 'outline',
                      size: 'sm'
                    }).children('Read article')
                  )
                )
              );
          })
        )
      )
    ])
});
