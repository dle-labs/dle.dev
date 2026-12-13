import { layerHttp } from 'effect/ui/html/HtmlServerHttp';
import { document } from 'virtual:effect/ui/document';

import { App } from './App.ts';
import { listBlogEntries } from './lib/content/blog.ts';
import { AppRoute } from './routes.ts';

export default layerHttp(App, { routes: AppRoute, document });

// Every page is prerendered to static HTML at build time. `/404` renders
// the catch-all route and is written to `404.html`.
export const prerender = [
  AppRoute.Home.href(),
  AppRoute.Blog.href(),
  ...listBlogEntries().map((entry) => AppRoute.BlogPost.href({ params: { slug: entry.slug } })),
  '/404'
];
