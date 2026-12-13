import { Effect, Queue, Schema, Stream } from 'effect';
import { Mount, UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';
import { Collapsible } from 'effect/ui/kit';

import mechnicSrcset from '$lib/assets/work/mechnic.jpg?w=256;416;832&format=webp&as=srcset';
import mechnicSrc from '$lib/assets/work/mechnic.jpg?w=832&format=webp';
import designSrcset from '$lib/assets/work/design.jpg?w=256;416;832&format=webp&as=srcset';
import designSrc from '$lib/assets/work/design.jpg?w=832&format=webp';
import leadSrcset from '$lib/assets/work/lead.jpg?w=256;416;832&format=webp&as=srcset';
import leadSrc from '$lib/assets/work/lead.jpg?w=832&format=webp';
import librarySrcset from '$lib/assets/work/library.jpg?w=256;416;832&format=webp&as=srcset';
import librarySrc from '$lib/assets/work/library.jpg?w=832&format=webp';
import marketingSrcset from '$lib/assets/work/marketing.jpg?w=256;416;832&format=webp&as=srcset';
import marketingSrc from '$lib/assets/work/marketing.jpg?w=832&format=webp';
import migrationSrcset from '$lib/assets/work/migration.jpg?w=256;416;832&format=webp&as=srcset';
import migrationSrc from '$lib/assets/work/migration.jpg?w=832&format=webp';
import seoSrcset from '$lib/assets/work/seo.jpg?w=256;416;832&format=webp&as=srcset';
import seoSrc from '$lib/assets/work/seo.jpg?w=832&format=webp';
import timeSrcset from '$lib/assets/work/time.jpg?w=256;416;832&format=webp&as=srcset';
import timeSrc from '$lib/assets/work/time.jpg?w=832&format=webp';
import resume from '$lib/assets/resume/resume.json';
import {
  BriefcaseBusinessIcon,
  ChevronDownIcon,
  MapPinIcon
} from '$lib/components/resume/icons.ts';
import {
  datePillClass,
  desktopMediaClass,
  formatMonthYear,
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
  mechnic: { srcset: mechnicSrcset, src: mechnicSrc },
  design: { srcset: designSrcset, src: designSrc },
  lead: { srcset: leadSrcset, src: leadSrc },
  library: { srcset: librarySrcset, src: librarySrc },
  marketing: { srcset: marketingSrcset, src: marketingSrc },
  migration: { srcset: migrationSrcset, src: migrationSrc },
  seo: { srcset: seoSrcset, src: seoSrc },
  time: { srcset: timeSrcset, src: timeSrc }
} satisfies Record<string, ResponsiveImage>;

type EditorialWorkEntry = {
  summary: string;
  highlights: Array<string>;
  image: ResponsiveImage;
};

const editorialCopy: Record<string, EditorialWorkEntry> = {
  'Lead Software Engineer|2025-10-01': {
    summary:
      'Leading the frontend recovery of a digital onboarding platform, bringing dormant flows back to production readiness under current compliance and security expectations.',
    image: images.mechnic,
    highlights: [
      'Revived a legacy React onboarding stack to support identity verification, liveness checks, and KYC-critical user journeys.',
      'Connected a productized onboarding layer to inconsistent in-house APIs and undocumented third-party dependencies without losing delivery momentum.',
      'Created realistic delivery paths when customer requests conflicted with platform limits, compliance rules, or near-term stability needs.'
    ]
  },
  'Lead Software Engineer|2024-04-01': {
    image: images.lead,
    summary:
      'Drove frontend direction for a large B2B e-banking platform, balancing hands-on delivery with architecture, standards, and team-wide execution in a regulated domain.',
    highlights: [
      'Set frontend direction around maintainability, delivery speed, and platform constraints for a business-critical banking product.',
      'Introduced contract-driven type generation and dependency automation to reduce integration friction and lower upgrade risk.',
      'Helped the team operationalize AI coding tools through shared guardrails, tooling, and practical usage patterns.'
    ]
  },
  'Senior Software Engineer|2022-06-01': {
    image: images.migration,
    summary:
      'Owned the B2C frontend experience for a major credit institution, combining modernization work with feature delivery and day-to-day engineering leadership.',
    highlights: [
      'Led the migration from create-react-app to Next.js, using incremental static regeneration to improve load performance and release efficiency.',
      'Delivered high-visibility frontend initiatives across teams of varying size while providing technical direction and implementation support.',
      'Raised team capability through accessibility-focused linting and structured pairing that helped junior engineers take on larger ownership.'
    ]
  },
  'Professional Software Engineer|2019-09-01': {
    image: images.design,
    summary:
      'Built and maintained customer-facing React applications while improving tooling, consistency, and design-system execution across multiple frontend surfaces.',
    highlights: [
      'Standardized frontend quality with ESLint, lint-staged, and Prettier across repositories to reduce manual review overhead.',
      'Modernized local tooling and dependency baselines to make day-to-day development more reliable and onboarding less fragile.',
      'Translated site-wide design changes into production frontend updates across React applications and Magnolia CMS.'
    ]
  },
  'Software Engineer|2018-08-15': {
    image: images.time,
    summary:
      'Delivered client software projects spanning Android and build engineering, with a focus on performance, maintainability, and practical modernization.',
    highlights: [
      'Built an Android remote-support application with WebRTC and Dagger 2, balancing real-time communication demands with device constraints.',
      'Led the migration of 148 Ant projects to Gradle, cutting compile time from roughly ten minutes to under two.'
    ]
  },
  'Werkstudent|2016-02-01': {
    image: images.library,
    summary:
      'Supported consulting work through automation tooling that reduced manual effort in data preparation and testing workflows.',
    highlights: [
      'Built web scrapers, transformation utilities, and automated test-case generation tools for the EasyTax product.'
    ]
  },
  'Marketing Manager Germany and Head of Marketing|2013-04-01': {
    image: images.marketing,
    summary:
      'Led performance marketing across EU markets, combining channel strategy, team leadership, and commercial optimization.',
    highlights: [
      'Owned multi-market digital marketing initiatives with a strong focus on efficiency, scale, and return on ad spend.'
    ]
  },
  'Online Marketing Manager|2012-08-01': {
    image: images.seo,
    summary:
      'Managed channel relationships, acquisition activity, and commercial negotiations for online marketing programs.',
    highlights: [
      'Oversaw partner channels, publisher relationships, and new-client acquisition while handling the commercial side of delivery.'
    ]
  }
};

type ResumeWorkEntry = (typeof resume.work)[number];

/** Resume entries store "Company, City, Country" in a single field. */
function splitCompanyAndLocation(name: string) {
  const separatorIndex = name.indexOf(',');

  if (separatorIndex === -1) {
    return { company: name.trim(), location: '' };
  }

  return {
    company: name.slice(0, separatorIndex).trim(),
    location: name
      .slice(separatorIndex + 1)
      .trim()
      .replace(/\s*\/\s*/g, ' / ')
  };
}

function formatDateRange(entry: ResumeWorkEntry) {
  const end = 'endDate' in entry && entry.endDate ? formatMonthYear(entry.endDate) : 'PRESENT';
  return `${formatMonthYear(entry.startDate)} - ${end}`;
}

const workEntries = resume.work
  .toSorted((left, right) => Date.parse(right.startDate) - Date.parse(left.startDate))
  .map((entry, index) => {
    const copy = editorialCopy[`${entry.position}|${entry.startDate}`];
    const { company, location } = splitCompanyAndLocation(entry.name);
    const summary = 'summary' in entry && typeof entry.summary === 'string' ? entry.summary : '';

    return {
      id: toAnchorId(`${entry.position}-${entry.name}-${entry.startDate}`),
      position: entry.position,
      company,
      location,
      dateRange: formatDateRange(entry),
      summary: copy?.summary ?? summary,
      highlights: copy?.highlights ?? entry.highlights.slice(0, 3),
      isReversed: index % 2 === 1,
      image: copy?.image,
      placeholderClass: placeholderClassAt(index)
    };
  });

type WorkDisplayEntry = (typeof workEntries)[number];

const INITIALLY_OPEN_COUNT = 3;

// Reports the URL hash when the section mounts and on every `hashchange`,
// so deep links to a collapsed role land on it expanded.
const FollowLocationHash = Mount.makeStream('FollowLocationHash', {}, (_node: HTMLElement) =>
  Stream.callback<string>(
    Effect.fnUntraced(function* (queue) {
      const report = () => Queue.offerUnsafe(queue, window.location.hash);
      report();
      yield* Effect.acquireRelease(
        Effect.sync(() => window.addEventListener('hashchange', report)),
        () => Effect.sync(() => window.removeEventListener('hashchange', report))
      );
    })
  )
);

const WorkExperienceMessage = UiSchema.TaggedEnum({
  ToggledEntry: { id: Schema.String, open: Schema.Boolean },
  ChangedLocationHash: { hash: Schema.String }
});

function WorkEntry<M>(
  h: Html.H<M>,
  entry: WorkDisplayEntry,
  index: number,
  open: boolean,
  onToggle: (open: boolean) => M
) {
  return ResumeTimelineEntry(h, {
    reversed: entry.isReversed,
    icon: BriefcaseBusinessIcon,
    mediaVisible: open,
    mediaInitiallyVisible: index < INITIALLY_OPEN_COUNT,
    class: open ? 'is-open' : 'is-collapsed',
    media: [
      ResumeTimelineMedia(h, {
        image: entry.image,
        sizes: '(min-width: 1024px) 416px, 0px',
        placeholderClass: entry.placeholderClass,
        class: cn(desktopMediaClass, 'max-w-[26rem]'),
        imageClass: 'absolute inset-0 h-full w-full'
      })
    ],
    children: [
      Collapsible(h, {
        key: entry.id,
        props: { open, hiddenUntilFound: true },
        onEmit: {
          Toggled: (event) => onToggle(event.open),
          Settled: () => undefined
        },
        view: (collapsible) =>
          collapsible.root(h.div).children(
            h.div.class('group/header relative min-w-0 space-y-4').children(
              h.div
                .class(
                  'flex flex-wrap items-center gap-x-2.5 gap-y-2 text-xs font-medium tracking-[0.22em] text-muted-foreground uppercase'
                )
                .children(
                  Typography(h, {
                    as: 'span',
                    variant: 'eyebrow-tight',
                    class: datePillClass
                  }).children(entry.dateRange),
                  h.span.class('h-1 w-1 rounded-full bg-primary/35'),
                  Typography(h, {
                    as: 'span',
                    variant: 'caption',
                    class: 'max-w-[24rem]'
                  }).children(entry.company),
                  entry.location &&
                    Typography(h, {
                      as: 'span',
                      variant: 'caption',
                      class:
                        'inline-flex items-center gap-1.5 tracking-normal text-muted-foreground/90 normal-case'
                    }).children(MapPinIcon(h, 'size-3.5 shrink-0 text-primary/60'), entry.location)
                ),
              Typography(h, { as: 'h3', variant: 'card-title', class: 'min-w-0 scroll-mt-28' })
                .id(entry.id)
                .children(
                  collapsible
                    .trigger(
                      h.button.class(
                        "flex w-full items-start justify-between gap-4 rounded-md text-left outline-none after:absolute after:inset-0 after:content-[''] focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
                      )
                    )
                    .children(
                      h.span
                        .class('min-w-0 transition-colors group-hover/header:text-primary')
                        .children(entry.position),
                      h.span
                        .class(
                          'mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-primary/18 bg-primary/6 text-primary transition-colors group-hover/header:bg-primary/12'
                        )
                        .children(
                          ChevronDownIcon(
                            h,
                            cn(
                              'size-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                              open && 'rotate-180'
                            )
                          )
                        )
                    )
                )
            ),
            collapsible
              .panel(
                h.div.class(
                  'h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:h-0 data-starting-style:h-0'
                )
              )
              ?.children(
                h.div.class('pt-6').children(
                  h.div
                    .class('space-y-5 border-t border-black/8 pt-6 dark:border-white/10')
                    .children(
                      Typography(h, { as: 'p', variant: 'body' }).children(entry.summary),
                      ResumeTimelineBulletList(h, { items: entry.highlights }),
                      ResumeTimelineMedia(h, {
                        image: entry.image,
                        sizes: '(min-width: 1024px) 0px, calc(100vw - 5rem)',
                        placeholderClass: entry.placeholderClass,
                        class: 'p-4 lg:hidden',
                        imageClass: 'relative h-24 w-full rounded-[1rem]'
                      })
                    )
                )
              )
          )
      })
    ]
  });
}

export const WorkExperienceSection = Html.component({
  name: 'WorkExperienceSection',
  model: Schema.Struct({ openIds: Schema.Array(Schema.String) }),
  message: WorkExperienceMessage
}).make({
  init: () => ({
    openIds: workEntries.slice(0, INITIALLY_OPEN_COUNT).map((entry) => entry.id)
  }),
  update: {
    ToggledEntry: ($, { id, open }) =>
      $.evolve({
        openIds: (openIds) =>
          open
            ? openIds.includes(id)
              ? openIds
              : [...openIds, id]
            : openIds.filter((openId) => openId !== id)
      }),
    ChangedLocationHash: ($, { hash }) => {
      const entry = workEntries.find((candidate) => `#${candidate.id}` === hash);

      return entry && !$.model.openIds.includes(entry.id)
        ? $.evolve({ openIds: (openIds) => [...openIds, entry.id] })
        : $.model;
    }
  },
  view: (h, model) =>
    h.section
      .attr('aria-labelledby', 'work-experience')
      .class('mx-auto mt-24 max-w-6xl px-4 sm:mt-28 sm:px-6 lg:px-8')
      .onMount(
        FollowLocationHash({}).pipe(
          Mount.map((hash) => WorkExperienceMessage.ChangedLocationHash({ hash }))
        )
      )
      .children(
        h.div.class('relative').children(
          h.div.class(
            'pointer-events-none absolute top-10 right-0 -z-10 h-64 w-64 rounded-full bg-primary/10 blur-3xl'
          ),
          SectionIntro(h, {
            id: 'work-experience',
            eyebrow: 'Career timeline',
            title: 'Where I work(ed)',
            description:
              'A role-by-role view of the systems, products, and teams I have shaped, ordered from the current frontier back through the work that built it.'
          }),
          h.div.class('relative mt-12 lg:mt-16').children(
            ResumeTimeline(h, {
              children: workEntries.map((entry, index) =>
                WorkEntry(h, entry, index, model.openIds.includes(entry.id), (open) =>
                  WorkExperienceMessage.ToggledEntry({ id: entry.id, open })
                )
              )
            })
          )
        )
      )
});
