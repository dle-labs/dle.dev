import type { Html } from 'effect/ui/html';

import avatarSrc from '$lib/assets/avatar/avatar.jpg?w=704&format=webp';
import avatarSrcset from '$lib/assets/avatar/avatar.jpg?w=220;352;704&format=webp&as=srcset';
import githubIcon from '$lib/assets/icons/github.svg';
import linkedinIcon from '$lib/assets/icons/linkedin.svg';
import resume from '$lib/assets/resume/resume.json';
import { homeOpener } from '$lib/content/home.ts';
import { cn } from '$lib/utils.ts';

import '../../../styles/home.css';
import { AuroraText } from '../AuroraText.ts';
import { Typography } from '../typography.ts';
import { Avatar, avatarImageClass } from '../ui/avatar.ts';

const profileLinks = resume.basics.profiles
  .filter((profile) => profile.network === 'Github' || profile.network === 'LinkedIn')
  .map((profile) => ({
    ...profile,
    iconUrl: profile.network === 'Github' ? githubIcon : linkedinIcon
  }));

function splitHighlights(text: string, highlights: ReadonlyArray<string>) {
  const escaped = highlights.map((phrase) => phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const pattern = new RegExp(`(${escaped.join('|')})`, 'g');

  return text
    .split(pattern)
    .filter(Boolean)
    .map((part) => ({ text: part, highlighted: highlights.includes(part) }));
}

const bodySegments = splitHighlights(homeOpener.body, homeOpener.bodyHighlights);

const profileLinkClass = cn(
  'inline-flex size-9 items-center justify-center rounded-full',
  'border border-black/8 bg-black/[0.03] text-foreground',
  'transition-colors duration-200 hover:bg-black/[0.06]',
  'dark:border-white/10 dark:bg-white/[0.04] dark:hover:bg-white/[0.08]'
);

export function HomeHeroSection<M>(h: Html.H<M>) {
  return h.div.style({ display: 'contents' }).children(
    h.div
      .attr('data-hero-backdrop', '')
      .class(
        'pointer-events-none absolute inset-x-0 top-16 -z-10 mx-auto h-[36rem] w-full max-w-6xl rounded-full bg-[radial-gradient(circle_at_center,color-mix(in_oklab,var(--color-primary)_24%,transparent)_0%,transparent_72%)] blur-3xl'
      ),
    h.section
      .class('mx-auto flex max-w-6xl items-start px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8')
      .children(
        h.div
          .attr('data-intro-content', '')
          .class('relative w-full')
          .children(
            h.div.class('relative z-10 py-6 sm:py-8 lg:py-12').children(
              // Two rows shared by both columns: avatar beside the headline,
              // identity beside the paragraph.
              h.div.class('hero-grid').children(
                h.div.class('hero-avatar').children(
                  h.div.class('relative shrink-0').children(
                    h.div.class(
                      'absolute inset-[-0.4rem] rounded-full border border-black/8 sm:-inset-3 lg:-inset-5 dark:border-white/10'
                    ),
                    h.div.class(
                      'absolute inset-[-2.4rem] rounded-full bg-primary/18 blur-2xl lg:inset-[-3rem]'
                    ),
                    Avatar(h, {
                      class:
                        'relative size-28 border border-white/75 bg-white shadow-[0_22px_55px_-22px_rgba(15,23,42,0.48)] sm:size-36 lg:size-44 dark:border-white/18 dark:bg-black/25'
                    }).children(
                      h.img.attrs({
                        src: avatarSrc,
                        srcset: avatarSrcset,
                        sizes: '(min-width: 1024px) 176px, (min-width: 640px) 144px, 112px',
                        width: '704',
                        height: '704',
                        alt: 'Portrait of Daniel L. Einars',
                        loading: 'lazy',
                        decoding: 'async',
                        'data-slot': 'avatar-image',
                        class: avatarImageClass
                      })
                    )
                  )
                ),
                h.div.class('hero-identity min-w-0 text-center').children(
                  Typography(h, { as: 'p', variant: 'eyebrow-wide' }).children('Daniel L. Einars'),
                  Typography(h, {
                    as: 'p',
                    variant: 'body-strong',
                    class: 'mt-3 max-w-sm lg:mt-4'
                  }).children(
                    'Engineering quality, design, architecture, and implementation moving in the same direction.'
                  ),
                  h.div.class('mt-5 flex items-center justify-center gap-2.5 lg:mt-7').children(
                    profileLinks.map((profile) =>
                      h.a
                        .attrs({
                          href: profile.url,
                          target: '_blank',
                          rel: 'external noreferrer',
                          'aria-label': profile.network,
                          title: profile.network
                        })
                        .class(profileLinkClass)
                        .children(
                          h.img.attrs({
                            src: profile.iconUrl,
                            alt: '',
                            class: 'size-4 object-contain dark:invert'
                          })
                        )
                    )
                  )
                ),
                Typography(h, {
                  as: 'h1',
                  variant: 'hero-title',
                  class:
                    'hero-headline max-w-4xl text-[clamp(2rem,4.2vw,3.6rem)] leading-[1.08] tracking-[-0.04em]'
                }).children(
                  homeOpener.headlinePrefix,
                  AuroraText(h).children(homeOpener.headlineHighlight),
                  homeOpener.headlineSuffix
                ),
                Typography(h, {
                  as: 'p',
                  variant: 'body',
                  class: 'hero-body max-w-2xl sm:leading-8'
                }).children(
                  bodySegments.map((segment) =>
                    segment.highlighted
                      ? h.strong.class('font-medium text-foreground').children(segment.text)
                      : segment.text
                  )
                )
              )
            )
          )
      )
  );
}
