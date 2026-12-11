import { Effect, Queue, Schema, Stream } from 'effect';
import { Mount } from 'effect/ui';

import {
  applyHomeIntroInitialState,
  applyHomeIntroReducedMotionState,
  cleanupHomeIntro,
  createHomeIntroTimeline,
  type HomeIntroRuntime,
  resolveHomeIntroScene
} from './home-intro.ts';

export type HomeIntroReport =
  | { readonly _tag: 'MotionPreference'; readonly prefersReducedMotion: boolean }
  | { readonly _tag: 'Started' }
  | { readonly _tag: 'Revealed' }
  | { readonly _tag: 'Completed' };

function query<E extends Element>(root: ParentNode, selector: string): E | undefined {
  return root.querySelector<E>(selector) ?? undefined;
}

// Plays the docking intro on the app shell. It runs once when the shell
// mounts, and again each time `replayCount` grows. The intro layer's
// elements are found by their `data-*` attributes.
export const PlayHomeIntro = Mount.makeStream(
  'PlayHomeIntro',
  { args: { replayCount: Schema.Number } },
  (appShell: HTMLElement, { replayCount }, changes) =>
    Stream.callback<HomeIntroReport>(
      Effect.fnUntraced(function* (queue) {
        const runtime: HomeIntroRuntime = { timeline: null };
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        const report = (value: HomeIntroReport) => Queue.offerUnsafe(queue, value);

        const getScene = () =>
          resolveHomeIntroScene({
            appShell,
            introLayer: query<HTMLDivElement>(appShell, '[data-intro-layer]'),
            introCover: query<HTMLDivElement>(appShell, '[data-intro-cover]'),
            seal: query<HTMLDivElement>(appShell, '[data-seal]'),
            axis: query<HTMLDivElement>(appShell, '[data-axis]'),
            markD: query<HTMLSpanElement>(appShell, '[data-mark="d"]'),
            markL: query<HTMLSpanElement>(appShell, '[data-mark="l"]'),
            markE: query<HTMLSpanElement>(appShell, '[data-mark="e"]'),
            ring: query<SVGCircleElement>(appShell, '[data-ring]'),
            pulse: query<HTMLDivElement>(appShell, '[data-pulse]')
          });

        const applyReducedMotion = () => {
          const scene = getScene();
          if (scene) applyHomeIntroReducedMotionState(runtime, scene);
        };

        const play = () => {
          const scene = getScene();
          if (!scene) return;

          if (mediaQuery.matches) {
            applyReducedMotion();
            return;
          }

          runtime.timeline?.kill();
          runtime.timeline = null;
          applyHomeIntroInitialState(scene);
          report({ _tag: 'Started' });
          runtime.timeline = createHomeIntroTimeline(scene, {
            onRevealStart: () => report({ _tag: 'Revealed' }),
            onComplete: () => {
              runtime.timeline = null;
              report({ _tag: 'Completed' });
            }
          });
        };

        const syncMotionPreference = () => {
          report({ _tag: 'MotionPreference', prefersReducedMotion: mediaQuery.matches });

          if (mediaQuery.matches) {
            applyReducedMotion();
          } else {
            play();
          }
        };

        yield* Effect.acquireRelease(
          Effect.sync(() => {
            syncMotionPreference();
            mediaQuery.addEventListener('change', syncMotionPreference);
          }),
          () =>
            Effect.sync(() => {
              mediaQuery.removeEventListener('change', syncMotionPreference);
              cleanupHomeIntro(runtime, getScene());
            })
        );

        let lastReplayCount = replayCount;
        yield* Stream.runForEach(changes, ({ replayCount: next }) =>
          Effect.sync(() => {
            if (next !== lastReplayCount) {
              lastReplayCount = next;
              play();
            }
          })
        ).pipe(Effect.forkScoped);
      })
    )
);
