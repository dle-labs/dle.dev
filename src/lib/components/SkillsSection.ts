import { Schema } from 'effect';
import { Html } from 'effect/ui/html';

import openaiIcon from '$lib/assets/icons/openai.svg';
import playwrightIcon from '$lib/assets/icons/playwright.svg';
import resume from '$lib/assets/resume/resume.json';
import { HomeIntro } from '$lib/state/home-intro.ts';

import '../../styles/home.css';
import { IconCloud } from './IconCloud.ts';
import { SectionIntro } from './SectionIntro.ts';
import { Typography } from './typography.ts';

function getSkillGroupId(name: string) {
  return `skills-${name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')}`;
}

const skillGroups = resume.skills.map((entry) => ({ name: entry.name, keywords: entry.keywords }));

const cloudImages = [
  'https://cdn.simpleicons.org/react/61DAFB',
  'https://cdn.simpleicons.org/svelte/FF3E00',
  'https://cdn.simpleicons.org/prisma/2D3748',
  'https://cdn.simpleicons.org/typescript/3178C6',
  'https://cdn.simpleicons.org/javascript/F7DF1E',
  'https://cdn.simpleicons.org/vitest/6E9F18',
  playwrightIcon,
  'https://cdn.simpleicons.org/cypress',
  'https://cdn.simpleicons.org/storybook/FF4785',
  'https://cdn.simpleicons.org/vite/646CFF',
  'https://cdn.simpleicons.org/webpack/8DD6F9',
  'https://cdn.simpleicons.org/nodedotjs/5FA04E',
  'https://cdn.simpleicons.org/quarkus/4695EB',
  'https://cdn.simpleicons.org/camunda/FC5D0D',
  'https://cdn.simpleicons.org/docker/2496ED',
  'https://cdn.simpleicons.org/podman/892CA0',
  'https://cdn.simpleicons.org/kubernetes/326CE5',
  'https://cdn.simpleicons.org/githubactions/2088FF',
  'https://cdn.simpleicons.org/gitlab/FC6D26',
  'https://cdn.simpleicons.org/cloudflare/F38020',
  'https://cdn.simpleicons.org/eslint/4B32C3',
  'https://cdn.simpleicons.org/prettier/F7B93E',
  openaiIcon,
  'https://cdn.simpleicons.org/anthropic/191919'
];

export const SkillsSection = Html.component({
  name: 'SkillsSection',
  model: Schema.Null,
  message: Schema.Never,
  reads: { intro: HomeIntro }
}).make({
  init: () => null,
  update: ($) => $.model,
  view: (h) => {
    const intro = h.reads.intro;
    const modeClass = intro.prefersReducedMotion
      ? 'mode-reduced'
      : intro.hasRevealed
        ? 'mode-sequenced'
        : 'mode-staged';

    return h.section
      .attr('aria-labelledby', 'skills')
      .class(`${modeClass} skills-intro mx-auto mt-24 max-w-6xl px-4 sm:mt-28 sm:px-6 lg:px-8`)
      .children(
        h.div.class('relative').children(
          h.div.class(
            'pointer-events-none absolute top-8 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl'
          ),
          h.div.attr('data-skills-copy', '').children(
            SectionIntro(h, {
              id: 'skills',
              eyebrow: 'Capability map',
              title: 'What I’m really good at',
              description:
                'A working stack shaped by frontend systems, platform delivery, architecture discipline, and the tools that keep execution sharp.'
            })
          ),
          h.div
            .class(
              'mt-10 grid gap-10 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_17rem] lg:items-center lg:gap-14'
            )
            .children(
              h.div.class('grid gap-x-10 gap-y-7 sm:grid-cols-2').children(
                skillGroups.map((group, index) =>
                  h.section
                    .key(group.name)
                    .class('border-t border-black/10 pt-4 dark:border-white/12')
                    .attr('data-skills-group', '')
                    .style({ '--skills-group-order': String(index) })
                    .children(
                      Typography(h, {
                        as: 'h3',
                        variant: 'card-title-sm',
                        class: 'text-[1rem] tracking-[-0.02em] sm:text-[1.05rem]'
                      })
                        .id(getSkillGroupId(group.name))
                        .children(
                          h.a
                            .attr('href', `#${getSkillGroupId(group.name)}`)
                            .class('underline-offset-4 hover:underline focus-visible:underline')
                            .children(group.name)
                        ),
                      h.div.class('mt-3 flex flex-wrap gap-2').children(
                        group.keywords.map((keyword) =>
                          Typography(h, {
                            as: 'span',
                            variant: 'chip',
                            class:
                              'inline-flex items-center rounded-full border border-black/8 bg-black/[0.025] px-2.5 py-1 text-[0.8rem] leading-5 text-foreground/84 dark:border-white/10 dark:bg-white/[0.03] dark:text-white/86'
                          })
                            .key(keyword)
                            .children(keyword)
                        )
                      )
                    )
                )
              ),
              h.div
                .class('relative mx-auto w-full max-w-[14rem] lg:max-w-none')
                .attr('data-skills-cloud', '')
                .children(
                  h.div
                    .class(
                      'relative mx-auto aspect-square w-full max-w-[17rem] overflow-hidden rounded-[2rem] border border-black/8 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.88)_0%,rgba(255,255,255,0.42)_42%,transparent_72%)] shadow-[0_30px_90px_-48px_rgba(15,23,42,0.42)] dark:border-white/10 dark:bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.03)_42%,transparent_72%)]'
                    )
                    .children(
                      h.div.class(
                        'pointer-events-none absolute inset-[14%] rounded-full border border-black/6 dark:border-white/10'
                      ),
                      h.div.class(
                        'pointer-events-none absolute inset-[28%] rounded-full border border-black/5 dark:border-white/8'
                      ),
                      h.div.class(
                        'pointer-events-none absolute inset-[42%] rounded-full border border-black/4 dark:border-white/7'
                      ),
                      h.div.class(
                        'pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.7),transparent_30%),radial-gradient(circle_at_70%_72%,rgba(99,102,241,0.12),transparent_26%)] dark:bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.08),transparent_30%),radial-gradient(circle_at_70%_72%,rgba(99,102,241,0.18),transparent_26%)]'
                      ),
                      h.div
                        .class('absolute inset-0 flex items-center justify-center')
                        .children(IconCloud(h, { images: cloudImages, class: 'size-full' }))
                    )
                )
            )
        )
      );
  }
});
