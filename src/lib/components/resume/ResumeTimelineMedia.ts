import type { Html } from 'effect/ui/html';

import { cn } from '$lib/utils.ts';

export type ResumeTimelineMediaFallback = 'default' | 'certificate';

// A responsive image built by vite-imagetools: `srcset` for the widths,
// `src` for the largest one.
export interface ResponsiveImage {
  readonly srcset: string;
  readonly src: string;
}

export interface ResumeTimelineMediaOptions {
  readonly image?: ResponsiveImage | undefined;
  readonly sizes: string;
  readonly placeholderClass?: string;
  readonly class?: string;
  readonly imageClass?: string;
  readonly fallbackVariant?: ResumeTimelineMediaFallback;
}

export function ResumeTimelineMedia<M>(h: Html.H<M>, options: ResumeTimelineMediaOptions) {
  return h.div
    .class(
      cn(
        'relative overflow-hidden rounded-[1.35rem] border border-black/8 bg-gradient-to-br to-transparent dark:border-white/10',
        options.placeholderClass,
        options.class
      )
    )
    .children(...mediaContent(h, options));
}

function mediaContent<M>(h: Html.H<M>, options: ResumeTimelineMediaOptions) {
  if (options.image) {
    return [
      h.img
        .attrs({
          src: options.image.src,
          srcset: options.image.srcset,
          sizes: options.sizes,
          alt: '',
          loading: 'lazy',
          decoding: 'async'
        })
        .class(cn('object-cover', options.imageClass))
    ];
  }

  if (options.fallbackVariant === 'certificate') {
    return [
      h.div.class(
        'absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(255,255,255,0.7)_0%,transparent_34%),linear-gradient(145deg,rgba(255,255,255,0.44),transparent_60%)] dark:bg-[radial-gradient(circle_at_18%_18%,rgba(255,255,255,0.08)_0%,transparent_34%),linear-gradient(145deg,rgba(255,255,255,0.08),transparent_60%)]'
      ),
      h.div.class(
        'absolute top-[20%] left-[18%] h-14 w-14 rounded-full border border-black/6 bg-white/28 blur-[1px] dark:border-white/10 dark:bg-white/[0.04]'
      ),
      h.div.class(
        'absolute right-[18%] bottom-[18%] h-20 w-20 rounded-full bg-white/28 blur-2xl dark:bg-white/[0.05]'
      ),
      h.div.class('absolute inset-x-[18%] top-[26%] h-px bg-black/8 dark:bg-white/10'),
      h.div.class('absolute inset-x-[24%] top-[48%] h-px bg-black/6 dark:bg-white/8'),
      h.div.class('absolute inset-x-[20%] bottom-[24%] h-px bg-black/6 dark:bg-white/8')
    ];
  }

  return [
    h.div.class(
      'absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(255,255,255,0.66)_0%,transparent_34%),linear-gradient(145deg,rgba(255,255,255,0.4),transparent_60%)] dark:bg-[radial-gradient(circle_at_18%_18%,rgba(255,255,255,0.08)_0%,transparent_34%),linear-gradient(145deg,rgba(255,255,255,0.08),transparent_60%)]'
    ),
    h.div.class(
      'relative h-24 rounded-[1rem] border border-black/6 bg-white/20 dark:border-white/8 dark:bg-white/[0.03]'
    )
  ];
}
