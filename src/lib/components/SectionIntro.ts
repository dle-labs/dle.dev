import type { Html } from 'effect/ui/html';

import { cn } from '$lib/utils.ts';

import { Typography } from './typography.ts';

export interface SectionIntroOptions {
  readonly id: string;
  readonly title: string;
  readonly description?: string;
  readonly eyebrow?: string;
  readonly headingTag?: 'h1' | 'h2' | 'h3' | 'h4';
  readonly class?: string;
  readonly eyebrowClass?: string;
  readonly titleClass?: string;
  readonly descriptionClass?: string;
}

// The eyebrow, linked title and description that open a home page section.
export function SectionIntro<M>(h: Html.H<M>, options: SectionIntroOptions) {
  return h.div.class(cn('max-w-3xl', options.class)).children(
    options.eyebrow &&
      Typography(h, { as: 'p', variant: 'eyebrow', class: options.eyebrowClass }).children(
        options.eyebrow
      ),
    Typography(h, {
      as: options.headingTag ?? 'h2',
      variant: 'section-title',
      class: cn('mt-4', options.titleClass)
    })
      .id(options.id)
      .children(
        h.a
          .attr('href', `#${options.id}`)
          .class('underline-offset-4 hover:underline focus-visible:underline')
          .children(options.title)
      ),
    options.description &&
      Typography(h, {
        as: 'p',
        variant: 'body',
        class: cn('mt-4 max-w-2xl', options.descriptionClass)
      }).children(options.description)
  );
}
