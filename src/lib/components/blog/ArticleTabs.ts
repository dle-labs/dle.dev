import { Effect, Queue, Stream } from 'effect';
import { Mount } from 'effect/ui';
import type { Html, Markdown } from 'effect/ui/html';
import { Tabs } from 'effect/ui/kit';

import { parseTabs } from '$lib/content/blog-vocabulary.ts';
import { cn } from '$lib/utils.ts';

import { proseClass } from '../typography.ts';

const listClass =
  'inline-flex h-auto min-h-11 w-full items-center justify-start gap-1 overflow-x-auto rounded-2xl border border-border/60 bg-muted/60 p-1 text-muted-foreground';

const tabClass =
  'inline-flex min-w-0 items-center justify-center rounded-[calc(var(--radius-xl)-4px)] px-3 py-2 text-sm font-medium whitespace-nowrap text-muted-foreground transition-[color,background-color,box-shadow] outline-none focus-visible:ring-2 focus-visible:ring-ring/50 data-[active]:bg-background data-[active]:text-foreground data-[active]:shadow-sm';

// The tab list of a `::::Tabs` island. The page that renders the post owns
// the active value, and the island's content is its `TabPanel` islands,
// which hide themselves while inactive.
export function ArticleTabs<M>(
  h: Html.H<M>,
  options: {
    readonly key: string;
    readonly tabs: string;
    readonly active: string | undefined;
    readonly onSelect: (value: string) => M;
  },
  content: Markdown.InlineContent<M>
) {
  const tabs = parseTabs(options.tabs);
  const active = options.active ?? tabs[0]?.value ?? '';

  return h.div.class('not-prose my-6').children(
    Tabs(h, {
      key: options.key,
      props: { value: active, tabs: tabs.map(({ value }) => ({ value })) },
      onEmit: { Selected: ({ value }) => options.onSelect(value) },
      view: (tabsParts) =>
        tabsParts.root(h.div.class('flex w-full flex-col gap-2')).children(
          tabsParts.list(h.div.class(listClass)).children(
            ...tabs.map((tab) =>
              tabsParts
                .tab({
                  element: h.button.attr('type', 'button').class(tabClass),
                  value: tab.value
                })
                .children(tab.label)
            )
          ),
          h.div.class('mt-2').children(...content)
        )
    })
  );
}

// Reports each time find-in-page reveals the panel. Inactive panels are
// `hidden="until-found"`, so the browser can search them and fires
// `beforematch` before it shows a match; the page then activates the tab.
export const RevealTabPanelOnFind = Mount.makeStream(
  'RevealTabPanelOnFind',
  { args: {} },
  (panel: HTMLElement) =>
    Stream.callback<void>(
      Effect.fnUntraced(function* (queue) {
        const onBeforeMatch = () => Queue.offerUnsafe(queue, undefined);
        yield* Effect.acquireRelease(
          Effect.sync(() => panel.addEventListener('beforematch', onBeforeMatch)),
          () => Effect.sync(() => panel.removeEventListener('beforematch', onBeforeMatch))
        );
      })
    )
);

export function ArticleTabPanel<M>(
  h: Html.H<M>,
  options: { readonly value: string; readonly active: boolean; readonly onReveal: M },
  content: Markdown.InlineContent<M>
) {
  return h.div
    .attr('role', 'tabpanel')
    .attr('data-tab-panel', options.value)
    .attr('hidden', options.active ? undefined : 'until-found')
    .onMount(RevealTabPanelOnFind({}).pipe(Mount.map(() => options.onReveal)))
    .children(
      // Padding, border and background sit on a wrapper: an element with
      // `hidden="until-found"` must not carry box styles of its own.
      h.div
        .class(
          'rounded-2xl border border-border bg-background/80 p-4 outline-none focus-visible:ring-2 focus-visible:ring-ring/50 sm:p-5'
        )
        .children(
          h.div
            .class(cn(proseClass, '[&_pre]:my-0 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0'))
            .children(...content)
        )
    );
}
