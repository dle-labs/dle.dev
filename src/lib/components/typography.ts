import type { Html } from 'effect/ui/html';

import { cn } from '$lib/utils.ts';

export const proseClass =
  'prose max-w-none prose-neutral text-foreground dark:prose-invert prose-headings:font-heading prose-headings:tracking-[-0.04em] prose-headings:text-foreground prose-h1:text-[clamp(2rem,4vw,3.4rem)] prose-h1:font-semibold prose-h2:text-[clamp(1.65rem,3vw,2.3rem)] prose-h2:font-semibold prose-h3:text-[1.35rem] prose-h3:font-semibold prose-h4:text-[1.1rem] prose-h4:font-semibold prose-p:text-[0.98rem] prose-p:leading-7 prose-p:text-foreground/88 sm:prose-p:text-[1.02rem] lg:prose-p:text-[1.08rem] lg:prose-p:leading-8 prose-li:text-[0.98rem] prose-li:leading-7 prose-li:text-foreground/84 sm:prose-li:text-[1.02rem] lg:prose-li:text-[1.08rem] lg:prose-li:leading-8 prose-a:text-primary prose-strong:text-foreground prose-code:text-foreground prose-blockquote:border-l-primary/40 prose-blockquote:text-foreground/72 prose-pre:border prose-pre:border-black/8 prose-pre:bg-black/[0.035] dark:prose-pre:border-white/10 dark:prose-pre:bg-white/[0.045]';

export type TypographyTag = 'div' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span';

export const typographyVariants = {
  inline: '',
  'sr-only': 'sr-only',
  eyebrow: 'text-xs font-medium tracking-[0.28em] text-muted-foreground uppercase',
  'eyebrow-wide': 'text-xs font-medium tracking-[0.32em] text-muted-foreground uppercase',
  'eyebrow-tight': 'text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase',
  'eyebrow-compact': 'text-[0.72rem] font-medium tracking-[0.18em] text-muted-foreground uppercase',
  meta: 'text-[0.72rem] font-medium tracking-[0.2em] text-muted-foreground uppercase',
  caption: 'text-[0.72rem] text-foreground/76',
  counter: 'text-[0.65rem] font-medium tracking-[0.24em] text-muted-foreground uppercase',
  label: 'text-sm font-medium text-foreground',
  'ui-title': 'text-sm font-semibold text-foreground',
  'brand-title': 'font-heading text-sm font-semibold text-foreground sm:text-base',
  'brand-subtitle': 'text-xs text-muted-foreground',
  'section-title':
    'font-heading text-[clamp(2rem,4vw,3.6rem)] font-semibold tracking-[-0.04em] text-foreground',
  'section-title-compact':
    'font-heading text-[clamp(1.9rem,3.3vw,3rem)] font-semibold tracking-[-0.04em] text-foreground',
  'page-title':
    'font-heading text-[clamp(2.1rem,4vw,4.25rem)] font-semibold tracking-[-0.05em] text-balance text-foreground',
  'hero-title':
    'font-heading text-[clamp(1.75rem,3.15vw,2.95rem)] font-semibold tracking-[-0.035em] text-balance text-foreground',
  'card-title':
    'font-heading text-[1.2rem] font-semibold tracking-[-0.03em] text-foreground sm:text-[1.35rem]',
  'card-title-sm':
    'font-heading text-[1.15rem] font-semibold tracking-[-0.03em] text-foreground sm:text-[1.3rem]',
  'card-title-lg': 'font-heading text-lg font-semibold tracking-[-0.03em] text-foreground',
  'article-card-title': 'font-heading text-2xl font-semibold tracking-[-0.04em] text-foreground',
  'intro-lead': 'text-lg font-medium tracking-[-0.02em] text-foreground/88 sm:text-[1.35rem]',
  body: 'text-[0.98rem] leading-7 text-muted-foreground sm:text-[1.02rem] lg:text-[1.08rem] lg:leading-8',
  'body-lead': 'text-[1rem] leading-7 text-muted-foreground sm:text-[1.05rem]',
  'body-strong': 'text-[0.98rem] leading-7 text-foreground/86 sm:text-[0.95rem]',
  'body-sm': 'text-sm leading-6 text-muted-foreground',
  'body-sm-strong': 'text-sm leading-6 text-foreground/88',
  chip: 'text-sm leading-5 text-foreground/84 dark:text-white/86',
  seal: 'font-heading text-[4.8rem] leading-none font-semibold tracking-[-0.16em] text-foreground sm:text-[5.25rem]',
  'terminal-label': 'text-[11px] font-medium tracking-[0.2em] text-zinc-400 uppercase'
} as const;

export type TypographyVariant = keyof typeof typographyVariants;

export interface TypographyOptions<Tag extends TypographyTag> {
  readonly as?: Tag;
  readonly variant?: TypographyVariant;
  readonly class?: string | undefined;
  readonly balance?: boolean;
  readonly truncate?: boolean;
}

// A text element with one of the site's type styles. Returns the builder,
// so the caller chains attributes and children:
// `Typography(h, { as: 'h2', variant: 'section-title' }).id('skills').children('Skills')`.
export function Typography<M, Tag extends TypographyTag = 'p'>(
  h: Html.H<M>,
  options: TypographyOptions<Tag> = {}
): Html.H<M>[Tag] {
  const tag = (options.as ?? 'p') as Tag;
  const builder = h[tag];

  return builder.class(
    cn(
      typographyVariants[options.variant ?? 'body'],
      options.balance && 'text-balance',
      options.truncate && 'truncate',
      options.class
    )
  ) as Html.H<M>[Tag];
}
