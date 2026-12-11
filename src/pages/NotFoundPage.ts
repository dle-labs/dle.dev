import { Schema } from 'effect';
import { Head } from 'effect/ui';
import { Html } from 'effect/ui/html';

import { Typography } from '$lib/components/typography.ts';
import { ButtonLink } from '$lib/components/ui/button.ts';

import { AppRoute } from '../routes.ts';
import { BlogHeaderPanel, BlogMain } from './blog-layout.ts';

export const NotFoundPage = Html.component({
  name: 'NotFoundPage',
  model: Schema.Null,
  message: Schema.Never
}).make({
  init: () => null,
  update: ($) => $.model,
  head: () => [Head.title('Page not found - Daniel L. Einars')],
  view: (h) =>
    BlogMain(h, [
      BlogHeaderPanel(h, {
        class: 'mx-auto max-w-4xl',
        children: [
          Typography(h, { as: 'p', variant: 'eyebrow-wide' }).children('404'),
          Typography(h, { as: 'h1', variant: 'page-title', class: 'mt-4' }).children(
            'Page not found'
          ),
          Typography(h, { as: 'p', variant: 'body-lead', class: 'mt-5 max-w-2xl' }).children(
            'The page you were looking for does not exist or has moved.'
          ),
          h.div
            .class('mt-8 flex flex-wrap gap-3')
            .children(
              ButtonLink(h, AppRoute.Home.href()).children('Back home'),
              ButtonLink(h, AppRoute.Blog.href(), { variant: 'outline' }).children('Read the blog')
            )
        ]
      })
    ])
});
