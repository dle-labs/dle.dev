import type { View } from 'effect/ui';
import type { Html } from 'effect/ui/html';

import { cn } from '$lib/utils.ts';

export const panelClass =
  'rounded-[2rem] border border-black/8 bg-white/76 shadow-[0_38px_120px_-56px_rgba(15,23,42,0.58)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.06]';

// The `<main>` of a blog page, with its background glow.
export function BlogMain<M, C extends View.Children<M>>(h: Html.H<M>, children: C) {
  return h.main
    .class('relative isolate min-h-svh px-4 pt-32 pb-10 sm:px-6 sm:pt-36 lg:px-8')
    .children(
      h.div.class(
        'pointer-events-none absolute inset-x-0 top-16 -z-10 mx-auto h-[30rem] w-full max-w-6xl rounded-full bg-[radial-gradient(circle_at_center,color-mix(in_oklab,var(--color-primary)_18%,transparent)_0%,transparent_72%)] blur-3xl'
      ),
      ...children
    );
}

// The glass header panel that opens a blog page.
export function BlogHeaderPanel<M, C extends View.Children<M>>(
  h: Html.H<M>,
  options: { readonly class: string; readonly children: C }
) {
  return h.section
    .class(options.class)
    .children(
      h.div
        .class(
          cn('relative overflow-hidden px-6 py-7 sm:px-8 sm:py-8 lg:px-12 lg:py-10', panelClass)
        )
        .children(
          h.div
            .class('pointer-events-none absolute inset-0')
            .children(
              h.div.class(
                'absolute inset-y-0 right-0 w-full bg-[radial-gradient(circle_at_80%_18%,color-mix(in_oklab,var(--color-primary)_14%,transparent)_0%,transparent_34%),linear-gradient(180deg,transparent_0%,color-mix(in_oklab,var(--color-primary)_6%,transparent)_100%)]'
              )
            ),
          h.div.class('relative z-10 max-w-3xl').children(options.children)
        )
    );
}
