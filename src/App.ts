import { Schema } from 'effect';
import { Component, Head, Mount, Router, UiSchema } from 'effect/ui';
import { Html, HtmlHead } from 'effect/ui/html';

import { PlayHomeIntro } from '$lib/animation/home-intro-mount.ts';
import { AmbientBackground } from '$lib/components/AmbientBackground.ts';
import { HaloNavbar } from '$lib/components/HaloNavbar.ts';
import { IntroLayer } from '$lib/components/IntroLayer.ts';
import { SiteFooter } from '$lib/components/SiteFooter.ts';
import { HomeIntro, HomeIntroMessage } from '$lib/state/home-intro.ts';
import { UiSettings } from '$lib/state/ui-settings.ts';

import { BlogIndexPage } from './pages/BlogIndexPage.ts';
import { BlogPostPage } from './pages/BlogPostPage.ts';
import { HomePage } from './pages/HomePage.ts';
import { NotFoundPage } from './pages/NotFoundPage.ts';
import { AppRoute } from './routes.ts';

export const AppMessage = UiSchema.TaggedEnum({
  ChangedRoute: { route: AppRoute },
  ReportedIntroMotionPreference: { prefersReducedMotion: Schema.Boolean },
  StartedIntro: {},
  RevealedIntro: {},
  CompletedIntro: {}
});

const AppShell = Html.component({
  name: 'App',
  props: Schema.Struct({ route: AppRoute }),
  model: Schema.Struct({ route: AppRoute }),
  message: AppMessage,
  reads: { intro: HomeIntro }
}).make({
  init: ($) => ({ route: $.props.route }),
  update: {
    ChangedRoute: ($, { route }) => $.set({ route }),
    ReportedIntroMotionPreference: ($, { prefersReducedMotion }) =>
      $.send(HomeIntro, HomeIntroMessage.ChangedMotionPreference({ prefersReducedMotion })),
    StartedIntro: ($) => $.send(HomeIntro, HomeIntroMessage.StartedIntro()),
    RevealedIntro: ($) => $.send(HomeIntro, HomeIntroMessage.RevealedIntro()),
    CompletedIntro: ($) => $.send(HomeIntro, HomeIntroMessage.CompletedIntro())
  },
  subscriptions: ({ model }) => [
    Router.subscription(AppRoute, model.route, (route) => AppMessage.ChangedRoute({ route }))
  ],
  head: () => [Head.titleTemplate((title) => title), HtmlHead.lang('en')],
  view: (h, { route }) =>
    h.div
      .attr('data-app-shell', '')
      .class('relative min-h-svh overflow-x-hidden bg-background transition-colors duration-500')
      .onMount(
        PlayHomeIntro({ replayCount: h.reads.intro.replayCount }).pipe(
          Mount.map((report) => {
            switch (report._tag) {
              case 'MotionPreference':
                return AppMessage.ReportedIntroMotionPreference({
                  prefersReducedMotion: report.prefersReducedMotion
                });
              case 'Started':
                return AppMessage.StartedIntro();
              case 'Revealed':
                return AppMessage.RevealedIntro();
              case 'Completed':
                return AppMessage.CompletedIntro();
            }
          })
        )
      )
      .children(
        AmbientBackground(h),
        HaloNavbar(h, { props: { route } }),
        IntroLayer(h),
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

export const App = AppShell.pipe(Component.provide([UiSettings, HomeIntro]));
