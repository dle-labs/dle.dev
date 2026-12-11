import { Schema } from 'effect';
import { Html } from 'effect/ui/html';

import archSrcset from '$lib/assets/certificates/arch.jpg?w=220;352;704&format=webp&as=srcset';
import archSrc from '$lib/assets/certificates/arch.jpg?w=704&format=webp';
import cloudSrcset from '$lib/assets/certificates/cloud.jpg?w=220;352;704&format=webp&as=srcset';
import cloudSrc from '$lib/assets/certificates/cloud.jpg?w=704&format=webp';
import fundamentalsSrcset from '$lib/assets/certificates/fundamentals.jpg?w=220;352;704&format=webp&as=srcset';
import fundamentalsSrc from '$lib/assets/certificates/fundamentals.jpg?w=704&format=webp';
import kubeSrcset from '$lib/assets/certificates/kube.jpg?w=220;352;704&format=webp&as=srcset';
import kubeSrc from '$lib/assets/certificates/kube.jpg?w=704&format=webp';
import procesSrcset from '$lib/assets/certificates/proces.jpg?w=220;352;704&format=webp&as=srcset';
import procesSrc from '$lib/assets/certificates/proces.jpg?w=704&format=webp';
import quarkSrcset from '$lib/assets/certificates/quark.jpg?w=220;352;704&format=webp&as=srcset';
import quarkSrc from '$lib/assets/certificates/quark.jpg?w=704&format=webp';
import scrumSrcset from '$lib/assets/certificates/scrum.jpg?w=220;352;704&format=webp&as=srcset';
import scrumSrc from '$lib/assets/certificates/scrum.jpg?w=704&format=webp';
import securitySrcset from '$lib/assets/certificates/security.jpg?w=220;352;704&format=webp&as=srcset';
import securitySrc from '$lib/assets/certificates/security.jpg?w=704&format=webp';
import websecSrcset from '$lib/assets/certificates/websec.jpg?w=220;352;704&format=webp&as=srcset';
import websecSrc from '$lib/assets/certificates/websec.jpg?w=704&format=webp';
import resume from '$lib/assets/resume/resume.json';
import { AwardIcon } from '$lib/components/resume/icons.ts';
import {
  datePillClass,
  desktopMediaClass,
  formatMonthYear,
  metaRowClass,
  placeholderClassAt,
  toAnchorId
} from '$lib/components/resume/resume-format.ts';
import { ResumeTimeline } from '$lib/components/resume/ResumeTimeline.ts';
import { ResumeTimelineBulletList } from '$lib/components/resume/ResumeTimelineBulletList.ts';
import { ResumeTimelineEntry } from '$lib/components/resume/ResumeTimelineEntry.ts';
import {
  type ResponsiveImage,
  ResumeTimelineMedia
} from '$lib/components/resume/ResumeTimelineMedia.ts';
import { SectionIntro } from '$lib/components/SectionIntro.ts';
import { Typography } from '$lib/components/typography.ts';
import { cn } from '$lib/utils.ts';

const images = {
  arch: { srcset: archSrcset, src: archSrc },
  cloud: { srcset: cloudSrcset, src: cloudSrc },
  fundamentals: { srcset: fundamentalsSrcset, src: fundamentalsSrc },
  kube: { srcset: kubeSrcset, src: kubeSrc },
  proces: { srcset: procesSrcset, src: procesSrc },
  quark: { srcset: quarkSrcset, src: quarkSrc },
  scrum: { srcset: scrumSrcset, src: scrumSrc },
  security: { srcset: securitySrcset, src: securitySrc },
  websec: { srcset: websecSrcset, src: websecSrc }
} satisfies Record<string, ResponsiveImage>;

type EditorialCertificateEntry = {
  summary: string;
  details: Array<string>;
  image?: ResponsiveImage;
};

const editorialCopy: Record<string, EditorialCertificateEntry> = {
  'CPSA® Advanced Level Module WEBSEC|2026-09-28': {
    image: images.websec,
    summary:
      'Advanced architecture training focused on secure software design and web security concerns.',
    details: [
      'Deepened architecture-level thinking around security, threat surfaces, and resilient web systems.'
    ]
  },
  'CPSA® Advanced Level CLOUDINFRA|2026-12-09': {
    image: images.cloud,
    summary:
      'Advanced architecture coursework focused on cloud infrastructure and modern platform concerns.',
    details: [
      'Strengthened the platform and infrastructure perspective behind scalable software architecture decisions.'
    ]
  },
  'Kubernetes PaaS Cluster Design Guide|2026-08-24': {
    image: images.kube,
    summary: 'Internal ti&m training on designing Kubernetes clusters that run as a shared PaaS.',
    details: [
      'Covered how to separate teams on one cluster, where to put guardrails, and how to keep it manageable day to day.'
    ]
  },
  'Introduction to Quarkus|2026-06-15': {
    image: images.quark,
    summary: 'Technical training in the Quarkus ecosystem for modern Java backend development.',
    details: [
      'Expanded backend platform familiarity beyond the frontend-heavy delivery work shown elsewhere in the portfolio.'
    ]
  },
  'Kubernetes CKAD Certification|2026-12-20': {
    image: images.kube,
    summary:
      'Hands-on certification validating day-to-day Kubernetes application design and deployment skills.',
    details: [
      'Reinforced practical container orchestration knowledge across deployment, troubleshooting, and platform workflows.'
    ]
  },
  'Professional Scrum Master™ I Certification|2026-04-20': {
    image: images.scrum,
    summary:
      'Scrum certification covering facilitation, delivery rhythms, and the operating model behind effective team execution.',
    details: [
      'Supports leadership work across planning, alignment, and day-to-day delivery in cross-functional teams.'
    ]
  },
  'Two-Day Kubernetes Fundamentals Workshop|2025-08-18': {
    image: images.fundamentals,
    summary:
      'Focused Kubernetes training on the fundamentals behind cluster-based application delivery.',
    details: [
      'Built a stronger operational baseline ahead of deeper platform and certification work.'
    ]
  },
  'Security-Awareness Training for Backend Developers|2025-03-19': {
    image: images.security,
    summary:
      'Security training aimed at backend implementation risks, secure development habits, and common attack vectors.',
    details: [
      'Reinforced the security lens needed for work in regulated environments and compliance-sensitive products.'
    ]
  },
  'Foundation Training in Software Architecture (CPSA-F)|2025-01-20': {
    image: images.arch,
    summary:
      'Foundation architecture training covering core principles for structuring maintainable software systems.',
    details: [
      'Formalized the architecture vocabulary and patterns already present in day-to-day engineering leadership.'
    ]
  },
  'Camunda Platform for Java Developers|2021-09-01': {
    image: images.proces,
    summary: 'Technical training in Camunda-based workflow orchestration for Java-centric systems.',
    details: [
      'Added process orchestration context useful for complex product flows and backend-integrated delivery.'
    ]
  }
};

type CertificateDisplayEntry = {
  id: string;
  name: string;
  issuer: string;
  dateLabel: string;
  isUpcoming: boolean;
  summary: string;
  details: Array<string>;
  image: ResponsiveImage | undefined;
  isReversed: boolean;
  placeholderClass: string;
};

// Upcoming versus completed is decided when the page is built, because
// the page is prerendered.
const todayUtc = new Date();
const currentDay = Date.UTC(
  todayUtc.getUTCFullYear(),
  todayUtc.getUTCMonth(),
  todayUtc.getUTCDate()
);

const certificateEntries: Array<CertificateDisplayEntry> = [...resume.certificates]
  .sort((left, right) => Date.parse(right.date) - Date.parse(left.date))
  .map((entry, index) => {
    const copy = editorialCopy[`${entry.name}|${entry.date}`];

    return {
      id: toAnchorId(`${entry.name}-${entry.issuer}-${entry.date}`),
      name: entry.name,
      issuer: entry.issuer,
      dateLabel: formatMonthYear(entry.date),
      isUpcoming: Date.parse(`${entry.date}T00:00:00Z`) > currentDay,
      summary: copy?.summary ?? `${entry.issuer} credential in ${entry.name}.`,
      details: copy?.details ?? [],
      image: copy?.image,
      isReversed: index % 2 === 1,
      placeholderClass: placeholderClassAt(index)
    };
  });

function restripe(entries: Array<CertificateDisplayEntry>): Array<CertificateDisplayEntry> {
  return entries.map((entry, index) => ({
    ...entry,
    isReversed: index % 2 === 1,
    placeholderClass: placeholderClassAt(index)
  }));
}

const certificateGroups = [
  {
    id: 'upcoming-certificates',
    eyebrow: 'In progress',
    title: 'Upcoming certificates',
    description:
      'Planned certifications and current training tracks scheduled next in the learning path.',
    entries: restripe(certificateEntries.filter((entry) => entry.isUpcoming))
  },
  {
    id: 'completed-certificates',
    eyebrow: 'Completed',
    title: 'Completed certificates',
    description:
      'Earned credentials and completed training already folded into day-to-day engineering work.',
    entries: restripe(certificateEntries.filter((entry) => !entry.isUpcoming))
  }
].filter((group) => group.entries.length > 0);

function CertificateEntry<M>(h: Html.H<M>, entry: CertificateDisplayEntry) {
  return ResumeTimelineEntry(h, {
    reversed: entry.isReversed,
    icon: AwardIcon,
    media: [
      ResumeTimelineMedia(h, {
        image: entry.image,
        sizes: '(min-width: 1024px) 352px, 0px',
        placeholderClass: entry.placeholderClass,
        class: cn(desktopMediaClass, 'max-w-[22rem]'),
        imageClass: 'absolute inset-0 h-full w-full',
        fallbackVariant: 'certificate'
      })
    ],
    children: [
      h.div.class('min-w-0 space-y-4').children(
        h.div.class(metaRowClass).children(
          Typography(h, { as: 'span', variant: 'eyebrow-tight', class: datePillClass }).children(
            entry.dateLabel
          ),
          entry.isUpcoming &&
            Typography(h, {
              as: 'span',
              variant: 'eyebrow-tight',
              class:
                'inline-flex items-center rounded-full border border-primary/18 bg-primary/8 px-3 py-1 text-primary/90 dark:border-primary/40 dark:bg-primary/20 dark:text-primary-foreground'
            }).children('Upcoming'),
          h.span.class('h-1 w-1 rounded-full bg-primary/35'),
          Typography(h, { as: 'span', variant: 'caption', class: 'max-w-[24rem]' }).children(
            entry.issuer
          )
        ),
        Typography(h, { as: 'h4', variant: 'card-title-sm', class: 'min-w-0' })
          .id(entry.id)
          .children(
            h.a
              .attr('href', `#${entry.id}`)
              .class('underline-offset-4 hover:underline focus-visible:underline')
              .children(entry.name)
          )
      ),
      h.div.class('mt-6').children(
        h.div.class('space-y-5 border-t border-black/8 pt-6 dark:border-white/10').children(
          Typography(h, { as: 'p', variant: 'body' }).children(entry.summary),
          ResumeTimelineBulletList(h, { items: entry.details }),
          ResumeTimelineMedia(h, {
            image: entry.image,
            sizes: '(min-width: 1024px) 0px, calc(100vw - 5rem)',
            placeholderClass: entry.placeholderClass,
            class: 'p-4 lg:hidden',
            imageClass: 'relative h-24 w-full rounded-[1rem]'
          })
        )
      )
    ]
  });
}

export const CertificatesSection = Html.component({
  name: 'CertificatesSection',
  model: Schema.Null,
  message: Schema.Never
}).make({
  init: () => null,
  update: ($) => $.model,
  view: (h) =>
    h.section
      .attr('aria-labelledby', 'certificates')
      .class('mx-auto mt-24 max-w-6xl px-4 sm:mt-28 sm:px-6 lg:px-8')
      .children(
        h.div.class('relative').children(
          h.div.class(
            'pointer-events-none absolute top-12 right-0 -z-10 h-60 w-60 rounded-full bg-primary/8 blur-3xl'
          ),
          SectionIntro(h, {
            id: 'certificates',
            eyebrow: 'Ongoing formation',
            title: 'Certificates',
            description:
              'Credentials and focused training that sharpen the architecture, platform, security, and delivery side of the work.'
          }),
          h.div.class('mt-12 space-y-14 lg:mt-16 lg:space-y-18').children(
            certificateGroups.map((group) =>
              h.section
                .attr('aria-labelledby', group.id)
                .class('relative')
                .children(
                  SectionIntro(h, {
                    id: group.id,
                    eyebrow: group.eyebrow,
                    title: group.title,
                    description: group.description,
                    headingTag: 'h3',
                    class: 'max-w-2xl',
                    eyebrowClass: 'tracking-[0.24em]',
                    titleClass: 'mt-3 text-[1.45rem] tracking-[-0.03em] sm:text-[1.7rem]',
                    descriptionClass:
                      'mt-3 text-[0.96rem] sm:text-[1rem] lg:text-[1.05rem] lg:leading-8'
                  }),
                  h.div.class('relative mt-8 lg:mt-10').children(
                    ResumeTimeline(h, {
                      children: group.entries.map((entry) => CertificateEntry(h, entry))
                    })
                  )
                )
            )
          )
        )
      )
});
