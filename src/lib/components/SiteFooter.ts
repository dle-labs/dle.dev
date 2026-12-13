import type { Html } from 'effect/ui/html';

export function SiteFooter<M>(h: Html.H<M>) {
  const year = new Date().getFullYear();

  return h.footer
    .class('mx-auto mt-24 max-w-6xl px-4 pb-8 sm:mt-28 sm:px-6 lg:px-8')
    .children(
      h.p
        .class(
          'border-t border-black/8 pt-6 text-center text-[0.7rem] tracking-[0.12em] text-muted-foreground uppercase dark:border-white/10'
        )
        .children(`© ${year} Daniel L. Einars · Design & code`)
    );
}
