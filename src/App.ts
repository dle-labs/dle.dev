import { Schema } from 'effect';
import { Component, Head, Router, UiSchema } from 'effect/ui';
import { Html, HtmlHead } from 'effect/ui/html';

import { AmbientBackground } from '$lib/components/AmbientBackground.ts';
import { HaloNavbar } from '$lib/components/HaloNavbar.ts';
import { SiteFooter } from '$lib/components/SiteFooter.ts';
import { UiSettings } from '$lib/state/ui-settings.ts';

import { HomePage } from './pages/HomePage.ts';
import { NotFoundPage } from './pages/NotFoundPage.ts';
import { AppRoute } from './routes.ts';

// The blog pages, with the post documents and the code highlighter, load in
// their own chunk, so the home page doesn't download them.
const BlogIndexPage = Component.lazy('BlogIndexPage', () =>
  import('./pages/BlogIndexPage.ts').then((module) => module.BlogIndexPage)
);
const BlogPostPage = Component.lazy('BlogPostPage', () =>
  import('./pages/BlogPostPage.ts').then((module) => module.BlogPostPage)
);

export const AppMessage = UiSchema.TaggedEnum({
  ChangedRoute: { route: AppRoute }
});

const AppShell = Html.component({
  name: 'App',
  props: Schema.Struct({ route: AppRoute }),
  model: Schema.Struct({ route: AppRoute }),
  message: AppMessage
}).make({
  init: ($) => ({ route: $.props.route }),
  update: {
    ChangedRoute: ($, { route }) => $.set({ route })
  },
  subscriptions: ({ model }) => [
    Router.subscription(AppRoute, model.route, (route) => AppMessage.ChangedRoute({ route }))
  ],
  head: () => [Head.titleTemplate((title) => title), HtmlHead.lang('en')],
  view: (h, { route }) =>
    h.div
      .attr('data-app-shell', '')
      .class('relative min-h-svh overflow-x-hidden bg-background transition-colors duration-500')
      .children(
        AmbientBackground(h),
        HaloNavbar(h, { props: { route } }),
        AppRoute.match(route, {
          Home: (route) => HomePage(h, { key: AppRoute.printPath(route) }),
          Blog: (route) => BlogIndexPage(h, { key: AppRoute.printPath(route) }),
          BlogPost: (route) =>
            BlogPostPage(h, {
              key: AppRoute.printPath(route),
              props: { slug: route.params.slug }
            }),
          NotFound: (route) => NotFoundPage(h, { key: AppRoute.printPath(route) })
        }),
        SiteFooter(h)
      )
});

export const App = AppShell.pipe(Component.provide([UiSettings]));
