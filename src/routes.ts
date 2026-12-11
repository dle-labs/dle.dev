import { Schema } from 'effect';
import { Route } from 'effect/ui';

export const AppRoute = Route.union({
  Home: Route.make('/'),
  Blog: Route.make('/blog'),
  BlogPost: Route.make('/blog/:slug', { params: { slug: Schema.String } }),
  NotFound: Route.make('/*')
});

export type AppRoute = typeof AppRoute.Type;
