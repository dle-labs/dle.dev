import type { View } from 'effect/ui';
import type { Html } from 'effect/ui/html';

import { cn } from '$lib/utils.ts';

// A card with macOS-style window controls. The children go in the body.
export function Window<M, C extends View.Children<M>>(
  h: Html.H<M>,
  options: { readonly class?: string; readonly contentClass?: string; readonly children: C }
) {
  return h.div
    .class(cn('aspect-video w-full rounded-lg border border-border bg-background', options.class))
    .children(
      h.div
        .class('border-b border-inherit p-4')
        .children(
          h.div
            .class('flex items-center gap-2')
            .children(
              h.div.class('size-2 rounded-full bg-[#ef4444]'),
              h.div.class('size-2 rounded-full bg-[#eab308]'),
              h.div.class('size-2 rounded-full bg-[#22c55e]')
            )
        ),
      h.div.class(cn('p-4', options.contentClass)).children(options.children)
    );
}
