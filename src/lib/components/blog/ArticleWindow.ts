import type { Html, Markdown } from 'effect/ui/html';

import { Typography } from '../typography.ts';
import { Window } from '../ui/window.ts';

export function ArticleWindow<M>(
  h: Html.H<M>,
  options: { readonly title?: string },
  content: Markdown.InlineContent<M>
) {
  return h.div.class('not-prose my-6').children(
    Window(h, {
      class: 'aspect-auto overflow-hidden',
      contentClass: 'space-y-4',
      children: [
        options.title &&
          Typography(h, { as: 'p', variant: 'eyebrow-tight' }).children(options.title),
        ...content
      ]
    })
  );
}
