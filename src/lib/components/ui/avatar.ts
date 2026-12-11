import type { Html } from 'effect/ui/html';

import { cn } from '$lib/utils.ts';

export type AvatarSize = 'default' | 'sm' | 'lg';

// A round avatar frame. Put an `<img>` with `AvatarImageClass` inside it.
export function Avatar<M>(
  h: Html.H<M>,
  options: { readonly size?: AvatarSize; readonly class?: string } = {}
) {
  return h.span
    .attr('data-slot', 'avatar')
    .attr('data-size', options.size ?? 'default')
    .class(
      cn(
        'group/avatar relative flex size-8 shrink-0 rounded-full select-none after:absolute after:inset-0 after:rounded-full after:border after:border-border after:mix-blend-darken data-[size=lg]:size-10 data-[size=sm]:size-6 dark:after:mix-blend-lighten',
        options.class
      )
    );
}

export const avatarImageClass = 'aspect-square size-full rounded-full object-cover';
