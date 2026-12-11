import type { Markdown } from 'effect/ui/html';
import type { Html } from 'effect/ui/html';

import type { CalloutVariant } from '$lib/content/blog-vocabulary.ts';
import { cn } from '$lib/utils.ts';

import { proseClass, Typography } from '../typography.ts';

const variantClasses: Record<CalloutVariant, string> = {
  note: 'border-sky-500/20 bg-sky-500/6 text-foreground dark:border-sky-400/20 dark:bg-sky-400/10',
  tip: 'border-emerald-500/20 bg-emerald-500/6 text-foreground dark:border-emerald-400/20 dark:bg-emerald-400/10',
  warn: 'border-amber-500/25 bg-amber-500/10 text-foreground dark:border-amber-300/20 dark:bg-amber-300/10',
  quote: 'border-border bg-muted/40 text-foreground dark:bg-muted/20'
};

const titleClasses: Record<CalloutVariant, string> = {
  note: 'text-sky-700 dark:text-sky-300',
  tip: 'text-emerald-700 dark:text-emerald-300',
  warn: 'text-amber-700 dark:text-amber-300',
  quote: 'text-muted-foreground'
};

export function ArticleCallout<M>(
  h: Html.H<M>,
  options: { readonly variant?: CalloutVariant; readonly title?: string },
  content: Markdown.InlineContent<M>
) {
  const variant = options.variant ?? 'note';

  return h.div.class('not-prose my-6').children(
    h.div
      .attr('data-variant', variant)
      .class(cn('rounded-2xl border px-4 py-4 sm:px-5', variantClasses[variant]))
      .children(
        options.title &&
          Typography(h, {
            as: 'p',
            variant: 'eyebrow-tight',
            class: cn('mb-3 font-semibold tracking-[0.22em]', titleClasses[variant])
          }).children(options.title),
        h.div
          .class(
            cn(
              proseClass,
              '[&>*:first-child]:mt-0 [&>*:last-child]:mb-0',
              variant === 'quote' && 'italic'
            )
          )
          .children(...content)
      )
  );
}
