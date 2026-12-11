import type { Html } from 'effect/ui/html';

import githubIcon from '$lib/assets/icons/github.svg';
import linkedinIcon from '$lib/assets/icons/linkedin.svg';
import resume from '$lib/assets/resume/resume.json';
import { contactEmail } from '$lib/content/home.ts';

import { SectionIntro } from '../SectionIntro.ts';
import { ButtonLink } from '../ui/button.ts';

const profiles = resume.basics.profiles
  .filter((profile) => profile.network === 'LinkedIn' || profile.network === 'Github')
  .map((profile) => ({
    ...profile,
    label: profile.network === 'Github' ? 'GitHub' : profile.network,
    iconUrl: profile.network === 'Github' ? githubIcon : linkedinIcon
  }));

// The Lucide "mail" icon.
function MailIcon<M>(h: Html.H<M>) {
  return h.svg
    .attrs({
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '2',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'aria-hidden': 'true'
    })
    .children(
      h.path.attr('d', 'm22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7'),
      h.rect.attrs({ x: '2', y: '4', width: '20', height: '16', rx: '2' })
    );
}

const buttonStyle = { size: 'lg', class: 'h-11 gap-2 rounded-full px-5' } as const;

export function HomeContactSection<M>(h: Html.H<M>) {
  return h.section
    .attr('aria-labelledby', 'contact')
    .class('mx-auto mt-24 max-w-6xl px-4 sm:mt-28 sm:px-6 lg:px-8')
    .children(
      SectionIntro(h, {
        id: 'contact',
        eyebrow: 'Contact',
        title: 'Let’s talk',
        description:
          'Whether it’s a role, a project, or a question about something on this page, I’m happy to hear from you.'
      }),
      h.div.class('mt-8 flex flex-wrap items-center gap-3').children(
        ButtonLink(h, `mailto:${contactEmail}`, buttonStyle).children(MailIcon(h), 'Email me'),
        ...profiles.map((profile) =>
          ButtonLink(h, profile.url, { ...buttonStyle, variant: 'outline' })
            .attrs({ target: '_blank', rel: 'external noreferrer' })
            .children(
              h.img.attrs({
                src: profile.iconUrl,
                alt: '',
                class: 'size-4 object-contain dark:invert'
              }),
              profile.label
            )
        )
      )
    );
}
