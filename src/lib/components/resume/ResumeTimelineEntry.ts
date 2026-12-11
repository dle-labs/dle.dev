import { Effect, Schema, Stream } from 'effect';
import type { View } from 'effect/ui';
import { Mount } from 'effect/ui';
import type { Html } from 'effect/ui/html';

import { loadGsap } from '$lib/animation/gsap.ts';
import { cn } from '$lib/utils.ts';

import type { ResumeIcon } from './icons.ts';

// Opens and closes the desktop media column with a GSAP tween each time
// `visible` changes. The first render keeps the server's starting style.
const AnimateTimelineMedia = Mount.make(
  'AnimateTimelineMedia',
  { args: { visible: Schema.Boolean } },
  (node: HTMLElement, _args, changes) =>
    Stream.runForEach(Stream.changes(Stream.map(changes, ({ visible }) => visible)), (visible) =>
      Effect.promise(loadGsap).pipe(
        Effect.map((gsap) => {
          const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

          gsap.to(node, {
            height: visible ? 'auto' : 0,
            autoAlpha: visible ? 1 : 0,
            scale: visible ? 1 : 0.94,
            filter: visible ? 'blur(0px)' : 'blur(6px)',
            duration: reduceMotion ? 0 : visible ? 0.55 : 0.4,
            ease: visible ? 'power3.out' : 'power2.inOut',
            overwrite: true,
            onStart: () => node.style.setProperty('overflow', 'hidden'),
            onComplete: () => {
              if (visible) node.style.removeProperty('overflow');
            }
          });
        })
      )
    ).pipe(Effect.andThen(Effect.never))
);

export interface ResumeTimelineEntryOptions<C, MC> {
  readonly reversed?: boolean;
  readonly icon: ResumeIcon;
  readonly class?: string;
  /**
   * Collapses the desktop media column (animated) when `false`. Leave it
   * out for entries that always show their media.
   */
  readonly mediaVisible?: boolean;
  /** Whether the media is visible in the server markup, before any toggle. */
  readonly mediaInitiallyVisible?: boolean;
  readonly media?: MC;
  readonly children: C;
}

export function ResumeTimelineEntry<
  M,
  C extends View.Children<M>,
  MC extends View.Children<M> = []
>(h: Html.H<M>, options: ResumeTimelineEntryOptions<C, MC>) {
  const reversed = options.reversed ?? false;

  const mediaColumn = () => {
    if (!options.media) return null;

    const column = h.div.class(
      cn(
        // Centred rather than stretched: its auto height stays the media's own height, so the
        // open/close tween ends exactly where layout puts it while the card grows beside it.
        'hidden lg:row-start-1 lg:flex lg:items-center lg:self-center',
        reversed ? 'lg:col-start-1 lg:justify-end' : 'lg:col-start-2 lg:justify-start'
      )
    );
    const styled =
      options.mediaInitiallyVisible === false
        ? column.style({ height: '0', opacity: '0', visibility: 'hidden', overflow: 'hidden' })
        : column;
    const animated =
      options.mediaVisible === undefined
        ? styled
        : styled.onMount(AnimateTimelineMedia({ visible: options.mediaVisible }));

    return animated.children(options.media);
  };

  return h.article
    .class(
      cn(
        'resume-timeline-item',
        reversed ? 'resume-timeline-item--right' : 'resume-timeline-item--left',
        options.class
      )
    )
    .children(
      h.div
        .attr('aria-hidden', 'true')
        .class('resume-timeline-marker text-primary')
        .children(options.icon(h, 'size-4')),
      mediaColumn(),
      h.div
        .class('resume-timeline-card lg:row-start-1')
        .children(h.div.class('p-6 sm:p-7').children(options.children))
    );
}
