import type { Html } from 'effect/ui/html';

import { Typography } from '$lib/components/typography.ts';
import { cn } from '$lib/utils.ts';

export interface ResumeTimelineBulletListOptions {
  readonly items: ReadonlyArray<string>;
  readonly class?: string;
  readonly itemClass?: string;
  readonly bulletClass?: string;
}

export function ResumeTimelineBulletList<M>(
  h: Html.H<M>,
  options: ResumeTimelineBulletListOptions
) {
  if (options.items.length === 0) return null;

  return h.ul
    .class(cn('space-y-3', options.class))
    .children(
      ...options.items.map((item) =>
        h.li
          .class(
            cn(
              'flex gap-3 text-sm leading-6 text-foreground/84 sm:text-[0.97rem]',
              options.itemClass
            )
          )
          .children(
            h.span.class(
              cn('mt-2.5 block size-1.5 shrink-0 rounded-full bg-primary/70', options.bulletClass)
            ),
            Typography(h, { as: 'span', variant: 'inline' }).children(item)
          )
      )
    );
}
