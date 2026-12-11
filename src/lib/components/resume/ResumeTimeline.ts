import type { View } from 'effect/ui';
import type { Html } from 'effect/ui/html';

import { AnimateScrollTimeline } from '$lib/animation/scroll-timeline.ts';
import { cn } from '$lib/utils.ts';

export function ResumeTimeline<M, C extends View.Children<M>>(
  h: Html.H<M>,
  options: { readonly class?: string; readonly children: C }
) {
  return h.div
    .class(cn('resume-timeline', options.class))
    .onMount(AnimateScrollTimeline({}))
    .children(
      h.div
        .attr('aria-hidden', 'true')
        .class('resume-timeline-progress')
        .children(
          h.div.class('resume-timeline-progress__bar'),
          h.div.class('resume-timeline-progress__tip')
        ),
      options.children
    );
}
