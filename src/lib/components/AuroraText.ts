import type { Html } from 'effect/ui/html';

import '../../styles/home.css';
import { cn } from '$lib/utils.ts';

import { Typography } from './typography.ts';

// Text with an animated aurora gradient. Chain the children onto the result.
export function AuroraText<M>(h: Html.H<M>, options: { readonly class?: string } = {}) {
  return Typography(h, {
    as: 'span',
    variant: 'inline',
    class: cn('aurora-text inline-block', options.class)
  });
}
