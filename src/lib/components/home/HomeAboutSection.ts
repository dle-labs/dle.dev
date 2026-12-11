import type { Html } from 'effect/ui/html';

import forestSrc from '$lib/assets/about/forrest.webp?w=704&format=webp';
import forestSrcset from '$lib/assets/about/forrest.webp?w=352;528;704&format=webp&as=srcset';

import { Typography } from '../typography.ts';

export function HomeAboutSection<M>(h: Html.H<M>) {
  return h.section
    .attr('aria-labelledby', 'about-me')
    .class('mx-auto mt-10 max-w-6xl px-4 sm:mt-12 sm:px-6 lg:px-8')
    .children(
      h.div.class('relative').children(
        h.div.class('relative z-10').children(
          h.div
            .class(
              'grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-stretch lg:gap-12'
            )
            .children(
              h.div.class('relative lg:col-start-2 lg:row-start-1 lg:h-full').children(
                h.div
                  .class(
                    'overflow-hidden rounded-[1.8rem] border border-black/8 shadow-[0_28px_70px_-42px_rgba(15,23,42,0.45)] lg:h-full dark:border-white/10'
                  )
                  .children(
                    h.img.attrs({
                      src: forestSrc,
                      srcset: forestSrcset,
                      alt: 'Sunlight streaming through a forest',
                      width: '860',
                      height: '573',
                      class: 'h-full w-full object-cover',
                      loading: 'lazy',
                      decoding: 'async',
                      sizes: '(min-width: 1024px) 352px, calc(100vw - 2rem)'
                    })
                  )
              ),
              h.div
                .class('max-w-3xl lg:col-start-1 lg:row-start-1')
                .children(
                  Typography(h, { as: 'h2', variant: 'section-title-compact' })
                    .id('about-me')
                    .children(
                      h.a
                        .attr('href', '#about-me')
                        .class('underline-offset-4 hover:underline focus-visible:underline')
                        .children('Life outside the editor.')
                    ),
                  Typography(h, { as: 'p', variant: 'body', class: 'mt-4' }).children(
                    'I live in Switzerland with my family, and I tend to divide my time between the outdoors and building things that make life a bit simpler. I’m drawn to work that’s hands-on and incremental—whether that’s volunteering as a firefighter, hiking through the mountains with my dog, or slowly shaping a side project into something useful.'
                  ),
                  Typography(h, { as: 'p', variant: 'body', class: 'mt-4' }).children(
                    'A lot of what I build starts small: a script to remove a bit of friction, a service I want to run myself, a new stack I’m curious about. Underneath all of it is the same motivation—time is always scarce, and there’s never a shortage of things competing for attention. If I can build something that reduces that load, cuts out repetition, or just makes a task easier, that’s a win.'
                  ),
                  Typography(h, { as: 'p', variant: 'body', class: 'mt-4' }).children(
                    'And every now and then, I step away from all of it and head to a motorcycle track for the opposite experience: speed, focus, and no room for overthinking.'
                  )
                )
            )
        )
      )
    );
}
