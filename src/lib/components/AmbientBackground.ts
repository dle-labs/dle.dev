import { Effect, Stream } from 'effect';
import { Mount } from 'effect/ui';
import type { Html } from 'effect/ui/html';

import './shell.css';

const ROW_COUNT = 11;
const COL_COUNT = 16;
const ACTIVE_CLASS = 'background-boxes__cell--active';

const accents = [
  'color-mix(in oklab, var(--color-primary) 18%, transparent)',
  'color-mix(in oklab, var(--color-foreground) 12%, transparent)',
  'color-mix(in oklab, white 16%, transparent)',
  'color-mix(in oklab, var(--color-primary) 10%, white 6%)'
] as const;

const cellAccent = (row: number, col: number) => accents[(row * 5 + col * 3) % accents.length];
const cellOpacity = (row: number, col: number) => 0.16 + ((row * 13 + col * 7) % 6) * 0.035;
const cellDelay = (row: number, col: number) => `${((row + col) % 9) * -0.7}s`;
const showMarker = (row: number, col: number) => row % 3 === 0 && col % 4 === 0;

function findCellAt(cells: ReadonlyArray<HTMLElement>, x: number, y: number) {
  let closest: HTMLElement | undefined;
  let closestDistance = Number.POSITIVE_INFINITY;

  for (const cell of cells) {
    const rect = cell.getBoundingClientRect();
    if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) continue;

    const distance = Math.hypot(x - (rect.left + rect.width / 2), y - (rect.top + rect.height / 2));
    if (distance < closestDistance) {
      closestDistance = distance;
      closest = cell;
    }
  }

  return closest;
}

// Lights the grid cell under the pointer. It toggles a class on the cells
// directly, so pointer moves never re-render the 176 cells.
const HighlightCellUnderPointer = Mount.makeStream(
  'HighlightCellUnderPointer',
  { args: {} },
  (root: HTMLElement) =>
    Stream.callback<never>(
      Effect.fnUntraced(function* () {
        const cells = Array.from(root.querySelectorAll<HTMLElement>('.background-boxes__cell'));
        let active: HTMLElement | undefined;
        let frame = 0;
        let pointerX = 0;
        let pointerY = 0;

        const setActive = (cell: HTMLElement | undefined) => {
          if (cell === active) return;
          active?.classList.remove(ACTIVE_CLASS);
          cell?.classList.add(ACTIVE_CLASS);
          active = cell;
        };

        const onPointerMove = (event: PointerEvent) => {
          pointerX = event.clientX;
          pointerY = event.clientY;
          if (frame) return;
          frame = window.requestAnimationFrame(() => {
            frame = 0;
            setActive(findCellAt(cells, pointerX, pointerY));
          });
        };

        const clear = () => {
          if (frame) {
            window.cancelAnimationFrame(frame);
            frame = 0;
          }
          setActive(undefined);
        };

        yield* Effect.acquireRelease(
          Effect.sync(() => {
            window.addEventListener('pointermove', onPointerMove);
            window.addEventListener('pointerleave', clear);
            window.addEventListener('blur', clear);
          }),
          () =>
            Effect.sync(() => {
              window.removeEventListener('pointermove', onPointerMove);
              window.removeEventListener('pointerleave', clear);
              window.removeEventListener('blur', clear);
              clear();
            })
        );
      })
    )
);

function Cell<M>(h: Html.H<M>, row: number, col: number) {
  const marker = showMarker(row, col);

  return h.div
    .class(
      marker ? 'background-boxes__cell background-boxes__cell--marker' : 'background-boxes__cell'
    )
    .attr(
      'style',
      `--cell-accent: ${cellAccent(row, col)}; --cell-opacity: ${cellOpacity(row, col)}; animation-delay: ${cellDelay(row, col)};`
    )
    .children(
      marker && h.span.class('background-boxes__marker background-boxes__marker--x'),
      marker && h.span.class('background-boxes__marker background-boxes__marker--y')
    );
}

// The skewed, breathing grid behind every page.
export function AmbientBackground<M>(h: Html.H<M>) {
  const rows = Array.from({ length: ROW_COUNT }, (_, row) => row);
  const cols = Array.from({ length: COL_COUNT }, (_, col) => col);

  return h.div
    .class('background-boxes')
    .attr('aria-hidden', 'true')
    .onMount(HighlightCellUnderPointer({}))
    .children(
      h.div.class('background-boxes__mask'),
      h.div
        .class('background-boxes__grid-shell')
        .children(
          h.div
            .class('background-boxes__grid')
            .children(
              rows.map((row) =>
                h.div.class('background-boxes__row').children(cols.map((col) => Cell(h, row, col)))
              )
            )
        ),
      h.div.class('background-boxes__glow background-boxes__glow--primary'),
      h.div.class('background-boxes__glow background-boxes__glow--secondary')
    );
}
