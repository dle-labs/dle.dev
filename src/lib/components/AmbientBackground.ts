import { Effect, Stream } from 'effect';
import { Mount } from 'effect/ui';
import type { Html } from 'effect/ui/html';

// Moves the spotlight to the pointer. It writes one transform per frame and
// reads no layout, so pointer moves never force a reflow.
const FollowPointer = Mount.makeStream('FollowPointer', { args: {} }, (spotlight: HTMLElement) =>
  Stream.callback<never>(
    Effect.fnUntraced(function* () {
      let frame = 0;
      let pointerX = 0;
      let pointerY = 0;

      const onPointerMove = (event: PointerEvent) => {
        pointerX = event.clientX;
        pointerY = event.clientY;
        if (frame) return;
        frame = window.requestAnimationFrame(() => {
          frame = 0;
          spotlight.style.translate = `${pointerX}px ${pointerY}px`;
          spotlight.setAttribute('data-active', '');
        });
      };

      const clear = () => {
        if (frame) {
          window.cancelAnimationFrame(frame);
          frame = 0;
        }
        spotlight.removeAttribute('data-active');
      };

      yield* Effect.acquireRelease(
        Effect.sync(() => {
          window.addEventListener('pointermove', onPointerMove, { passive: true });
          document.documentElement.addEventListener('pointerleave', clear);
          window.addEventListener('blur', clear);
        }),
        () =>
          Effect.sync(() => {
            window.removeEventListener('pointermove', onPointerMove);
            document.documentElement.removeEventListener('pointerleave', clear);
            window.removeEventListener('blur', clear);
            clear();
          })
      );
    })
  )
);

// The skewed, breathing grid behind every page. The grid lines, cell tints
// and markers are background layers of one element (see shell.css), so the
// whole backdrop is a handful of nodes and a single animated layer.
export function AmbientBackground<M>(h: Html.H<M>) {
  return h.div
    .class('background-boxes')
    .attr('aria-hidden', 'true')
    .children(
      h.div.class('background-boxes__mask'),
      h.div.class('background-boxes__grid-shell').children(h.div.class('background-boxes__grid')),
      h.div.class('background-boxes__spotlight').onMount(FollowPointer({})),
      h.div.class('background-boxes__glow background-boxes__glow--primary'),
      h.div.class('background-boxes__glow background-boxes__glow--secondary')
    );
}
