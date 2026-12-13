export const placeholderClasses = [
  'from-primary/10 via-primary/4 to-transparent',
  'from-sky-500/10 via-violet-500/4 to-transparent',
  'from-amber-500/10 via-orange-500/4 to-transparent',
  'from-emerald-500/10 via-cyan-500/4 to-transparent'
] as const;

export function placeholderClassAt(index: number): string {
  return placeholderClasses[index % placeholderClasses.length] ?? placeholderClasses[0];
}

export function toAnchorId(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

const monthYearFormatter = new Intl.DateTimeFormat('en', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC'
});

export function formatMonthYear(dateString: string): string {
  return monthYearFormatter.format(new Date(`${dateString}T00:00:00Z`));
}

export const datePillClass =
  'inline-flex items-center rounded-full border border-primary/16 bg-primary/7 px-3 py-1 text-primary/90 dark:border-primary/35 dark:bg-primary/18 dark:text-primary-foreground';

export const metaRowClass =
  'flex flex-wrap items-center gap-2.5 text-xs font-medium tracking-[0.22em] text-muted-foreground uppercase';

export const desktopMediaClass =
  'aspect-[4/3] w-full rounded-[2rem] shadow-[0_22px_60px_-40px_rgba(15,23,42,0.48)]';
