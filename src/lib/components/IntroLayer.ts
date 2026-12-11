import type { Html } from 'effect/ui/html';

import { Typography } from './typography.ts';

// The seal the docking intro plays over the page. `PlayHomeIntro` finds its
// parts by their `data-*` attributes, so keep them in step with the mount.
export function IntroLayer<M>(h: Html.H<M>) {
  return h.div
    .attr('data-intro-layer', '')
    .attr('aria-hidden', 'true')
    .class('pointer-events-none fixed inset-0 z-[60]')
    .children(
      h.div.attr('data-intro-cover', '').class('absolute inset-0 bg-background'),
      h.div.class('absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2').children(
        h.div
          .attr('data-seal', '')
          .class(
            'relative flex size-72 items-center justify-center overflow-hidden rounded-full border border-black/10 bg-[color-mix(in_oklab,var(--color-background)_68%,white_32%)] text-foreground shadow-[0_40px_140px_-55px_rgba(15,23,42,0.75)] backdrop-blur-2xl dark:border-white/10 dark:bg-[color-mix(in_oklab,var(--color-background)_76%,white_6%)]'
          )
          .children(
            h.div
              .attr('data-pulse', '')
              .class(
                'absolute inset-5 rounded-full bg-[radial-gradient(circle_at_center,color-mix(in_oklab,var(--color-primary)_28%,transparent)_0%,transparent_72%)]'
              ),
            h.svg
              .class(
                'pointer-events-none absolute top-3 left-3 block size-[calc(100%-1.5rem)] -rotate-90'
              )
              .attrs({ viewBox: '0 0 100 100', fill: 'none', preserveAspectRatio: 'xMidYMid meet' })
              .children(
                h.circle.attr('data-ring', '').class('opacity-70').attrs({
                  cx: '50',
                  cy: '50',
                  r: '45',
                  stroke: 'currentColor',
                  'stroke-width': '0.9',
                  'stroke-linecap': 'round',
                  'vector-effect': 'non-scaling-stroke'
                })
              ),
            h.div
              .attr('data-axis', '')
              .class(
                'absolute inset-0 m-auto h-26 w-px bg-gradient-to-b from-transparent via-current to-transparent'
              ),
            Typography(h, {
              as: 'div',
              variant: 'seal',
              class: 'relative z-10 flex items-end gap-1.5'
            }).children(
              Typography(h, { as: 'span', variant: 'inline' }).attr('data-mark', 'd').children('d'),
              Typography(h, { as: 'span', variant: 'inline' }).attr('data-mark', 'l').children('l'),
              Typography(h, { as: 'span', variant: 'inline' }).attr('data-mark', 'e').children('e')
            ),
            h.div.class(
              'absolute bottom-9 left-1/2 h-px w-14 -translate-x-1/2 bg-gradient-to-r from-transparent via-current to-transparent opacity-30'
            )
          )
      )
    );
}
