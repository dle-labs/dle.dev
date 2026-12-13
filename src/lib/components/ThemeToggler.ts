import { Effect, Queue, Schema, Stream } from 'effect';
import { Mount } from 'effect/ui';
import { Html } from 'effect/ui/html';

import {
  applyTheme,
  readStoredTheme,
  readSystemTheme,
  resolveTheme,
  type Theme,
  type ThemePreference,
  UiSettings,
  UiSettingsMessage
} from '$lib/state/ui-settings.ts';

import { Icon } from './icons.ts';
import { Typography } from './typography.ts';

type ThemeReport = { readonly theme: ThemePreference; readonly resolvedTheme: Theme };

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { ready: Promise<void> };
};

// Owns the theme on the page. When the button mounts it reports the theme the
// inline script applied. A click switches the theme inside a view
// transition and reveals the new theme as a circle growing from the button.
// A system theme change is reported while the visitor follows the system.
const SwitchTheme = Mount.makeStream(
  'SwitchTheme',
  { args: { duration: Schema.Number } },
  (button: HTMLButtonElement, { duration }) =>
    Stream.callback<ThemeReport>(
      Effect.fnUntraced(function* (queue) {
        const systemMedia = window.matchMedia('(prefers-color-scheme: dark)');
        let theme = readStoredTheme();
        const report = () =>
          Queue.offerUnsafe(queue, { theme, resolvedTheme: resolveTheme(theme) });

        const onSystemChange = () => {
          if (theme !== 'system') return;
          applyTheme(theme);
          report();
        };

        const onClick = () => {
          // Switch to the opposite of what is rendered. Picking the OS theme
          // undoes the override instead of pinning it, so the page keeps
          // following later OS changes.
          const nextTheme: Theme = resolveTheme(theme) === 'dark' ? 'light' : 'dark';
          const doc = document as ViewTransitionDocument;
          const switchTheme = () => {
            theme = nextTheme === readSystemTheme() ? 'system' : nextTheme;
            applyTheme(theme);
            report();
          };

          if (
            !doc.startViewTransition ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ) {
            switchTheme();
            return;
          }

          void doc
            .startViewTransition(switchTheme)
            .ready.then(() => {
              const { top, left, width, height } = button.getBoundingClientRect();
              const x = left + width / 2;
              const y = top + height / 2;
              const maxRadius = Math.hypot(
                Math.max(left, window.innerWidth - left),
                Math.max(top, window.innerHeight - top)
              );

              document.documentElement.animate(
                {
                  clipPath: [
                    `circle(0px at ${x}px ${y}px)`,
                    `circle(${maxRadius}px at ${x}px ${y}px)`
                  ]
                },
                { duration, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' }
              );
            })
            .catch(() => undefined);
        };

        yield* Effect.acquireRelease(
          Effect.sync(() => {
            report();
            button.addEventListener('click', onClick);
            systemMedia.addEventListener('change', onSystemChange);
          }),
          () =>
            Effect.sync(() => {
              button.removeEventListener('click', onClick);
              systemMedia.removeEventListener('change', onSystemChange);
            })
        );
      })
    )
);

export const ThemeToggler = Html.component({
  name: 'ThemeToggler',
  props: Schema.Struct({ class: Schema.String, duration: Schema.optional(Schema.Number) }),
  model: Schema.Null,
  message: UiSettingsMessage,
  reads: { uiSettings: UiSettings }
}).make({
  init: () => null,
  update: ($, message) => $.send(UiSettings, message),
  // Both states are in the markup and CSS shows the one that matches the
  // rendered theme, so the prerendered button is right before JS runs.
  view: (h) =>
    h.button
      .attr('type', 'button')
      .class(h.props.class)
      .onMount(
        SwitchTheme({ duration: h.props.duration ?? 450 }).pipe(
          Mount.map((report) => UiSettingsMessage.ChangedTheme(report))
        )
      )
      .children(
        h.span
          .class('inline-flex dark:hidden')
          .children(
            Icon(h, 'moon', 'size-4.5'),
            Typography(h, { as: 'span', variant: 'sr-only' }).children('Switch to dark theme')
          ),
        h.span
          .class('hidden dark:inline-flex')
          .children(
            Icon(h, 'sun', 'size-4.5'),
            Typography(h, { as: 'span', variant: 'sr-only' }).children('Switch to light theme')
          )
      )
});
