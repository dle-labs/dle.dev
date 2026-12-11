import { Schema } from 'effect';
import { Component, UiSchema } from 'effect/ui';

// The state of the docking intro that the app shell plays on load. The
// shell's intro mount reports progress, and the hero's replay button asks
// for another run by bumping `replayCount`.

export const HomeIntroMessage = UiSchema.TaggedEnum({
  ChangedMotionPreference: { prefersReducedMotion: Schema.Boolean },
  StartedIntro: {},
  RevealedIntro: {},
  CompletedIntro: {},
  RequestedIntroReplay: {}
});

export const HomeIntroModel = Schema.Struct({
  prefersReducedMotion: Schema.Boolean,
  hasRevealed: Schema.Boolean,
  hasPlayed: Schema.Boolean,
  replayCount: Schema.Number
});
export type HomeIntroModel = typeof HomeIntroModel.Type;

export const HomeIntro = Component.define({
  name: 'HomeIntro',
  model: HomeIntroModel,
  message: HomeIntroMessage,
  shares: {
    value: ({ model }) => model,
    receives: [
      'ChangedMotionPreference',
      'StartedIntro',
      'RevealedIntro',
      'CompletedIntro',
      'RequestedIntroReplay'
    ]
  }
}).make({
  init: () => ({
    prefersReducedMotion: false,
    hasRevealed: false,
    hasPlayed: false,
    replayCount: 0
  }),
  update: {
    ChangedMotionPreference: ($, { prefersReducedMotion }) =>
      $.evolve(
        prefersReducedMotion
          ? { prefersReducedMotion, hasRevealed: true, hasPlayed: true }
          : { prefersReducedMotion }
      ),
    StartedIntro: ($) => $.evolve({ hasRevealed: false, hasPlayed: false }),
    RevealedIntro: ($) => $.evolve({ hasRevealed: true }),
    CompletedIntro: ($) => $.evolve({ hasRevealed: true, hasPlayed: true }),
    RequestedIntroReplay: ($) => $.evolve({ replayCount: (count) => count + 1 })
  }
});

export function homeIntroStatusMessage(intro: HomeIntroModel): string {
  if (intro.prefersReducedMotion) {
    return 'Reduced motion is on — the page settles instantly.';
  }

  return intro.hasPlayed ? 'Dock complete.' : 'Docking sequence in progress.';
}
