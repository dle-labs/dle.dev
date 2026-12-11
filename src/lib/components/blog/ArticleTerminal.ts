import type { Html, Markdown } from 'effect/ui/html';

import { Typography } from '../typography.ts';
import { Window } from '../ui/window.ts';

export function ArticleTerminal<M>(
  h: Html.H<M>,
  options: { readonly title?: string },
  content: Markdown.InlineContent<M>
) {
  return h.div.class('not-prose my-6').children(
    Window(h, {
      class:
        'aspect-auto overflow-hidden border-zinc-900/80 bg-zinc-950 text-zinc-50 dark:border-white/10 dark:bg-zinc-950',
      contentClass: 'space-y-3 bg-zinc-950 font-mono text-sm leading-6 text-zinc-50',
      children: [
        options.title &&
          Typography(h, { as: 'p', variant: 'terminal-label' }).children(options.title),
        h.div
          .class(
            '[&_code]:bg-transparent [&_code]:p-0 [&_code]:text-inherit [&_pre]:m-0 [&_pre]:overflow-x-auto [&_pre]:bg-transparent [&_pre]:p-0 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0'
          )
          .children(...content)
      ]
    })
  );
}
