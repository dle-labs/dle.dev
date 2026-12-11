import type { Html } from 'effect/ui/html';

import { cn } from '$lib/utils.ts';

const baseClass =
  "focus-visible:border-ring focus-visible:ring-ring/50 group/button inline-flex shrink-0 items-center justify-center rounded-md border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:ring-3 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4";

const variantClasses = {
  default: 'bg-primary text-primary-foreground hover:bg-primary/80',
  outline:
    'border-border bg-background hover:bg-muted hover:text-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 aria-expanded:bg-muted aria-expanded:text-foreground shadow-xs',
  secondary:
    'bg-secondary text-secondary-foreground hover:bg-secondary/80 aria-expanded:bg-secondary aria-expanded:text-secondary-foreground',
  ghost:
    'hover:bg-muted hover:text-foreground dark:hover:bg-muted/50 aria-expanded:bg-muted aria-expanded:text-foreground',
  link: 'text-primary underline-offset-4 hover:underline'
} as const;

const sizeClasses = {
  default: 'h-9 gap-1.5 px-2.5',
  xs: "h-6 gap-1 rounded-[min(var(--radius-md),8px)] px-2 text-xs [&_svg:not([class*='size-'])]:size-3",
  sm: 'h-8 gap-1 rounded-[min(var(--radius-md),10px)] px-2.5',
  lg: 'h-10 gap-1.5 px-2.5',
  icon: 'size-9',
  'icon-sm': 'size-8 rounded-[min(var(--radius-md),10px)]',
  'icon-lg': 'size-10'
} as const;

export type ButtonVariant = keyof typeof variantClasses;
export type ButtonSize = keyof typeof sizeClasses;

export interface ButtonStyle {
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly class?: string | undefined;
}

export function buttonClass(style: ButtonStyle = {}): string {
  return cn(
    baseClass,
    variantClasses[style.variant ?? 'default'],
    sizeClasses[style.size ?? 'default'],
    style.class
  );
}

// A `<button type="button">` with the button styles. Chain `.on('click', …)`
// and children onto the result.
export function Button<M>(h: Html.H<M>, style: ButtonStyle = {}) {
  return h.button.attr('type', 'button').attr('data-slot', 'button').class(buttonClass(style));
}

// A link that looks like a button.
export function ButtonLink<M>(h: Html.H<M>, href: string, style: ButtonStyle = {}) {
  return h.a.attr('href', href).attr('data-slot', 'button').class(buttonClass(style));
}
