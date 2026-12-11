import { Schema } from 'effect';
import { Html } from 'effect/ui/html';

import hamburgSrcset from '$lib/assets/education/hamburg.jpg?w=240;384;768&format=webp&as=srcset';
import hamburgSrc from '$lib/assets/education/hamburg.jpg?w=768&format=webp';
import londonSrcset from '$lib/assets/education/london.jpg?w=240;384;768&format=webp&as=srcset';
import londonSrc from '$lib/assets/education/london.jpg?w=768&format=webp';
import zurichSrcset from '$lib/assets/education/zurich.jpg?w=240;384;768&format=webp&as=srcset';
import zurichSrc from '$lib/assets/education/zurich.jpg?w=768&format=webp';
import resume from '$lib/assets/resume/resume.json';
import { GraduationCapIcon } from '$lib/components/resume/icons.ts';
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

type EditorialEducationEntry = {
  summary: string;
  details: Array<string>;
  image: ResponsiveImage;
};

const editorialCopy: Record<string, EditorialEducationEntry> = {
  'Bachelor of Science in Computer Science ZHAW Zurich (BSc)|2015-09-01': {
    image: { srcset: zurichSrcset, src: zurichSrc },
    summary:
      'A focused computer science track centered on software systems, implementation, and applied machine learning work.',
    details: [
      'Built a stronger engineering foundation around software design, implementation, and technical problem solving.',
      'Thesis: Training image classifiers with smartphones.'
    ]
  },
  'Master of Business Administration (MBA)|2009-09-01': {
    image: { srcset: hamburgSrcset, src: hamburgSrc },
    summary:
      'An MBA grounding in business strategy, media, and digital product thinking that still informs how I connect execution with commercial outcomes.',
    details: [
      'Developed a stronger lens on market positioning, business priorities, and decision-making beyond pure implementation.',
      'Thesis: Analysing critical success factors of browser games.'
    ]
  },
  'Bachelor of Arts in Economics (BA)|2006-09-01': {
    image: { srcset: londonSrcset, src: londonSrc },
    summary:
      'An economics degree that established the analytical and structural thinking behind later product, marketing, and engineering work.',
    details: [
      'Built the early quantitative and commercial foundation that later supported both marketing leadership and software delivery.'
    ]
  }
};

const educationEntries = [...resume.education]
  .sort((left, right) => Date.parse(right.startDate) - Date.parse(left.startDate))
  .map((entry, index) => {
    const copy = editorialCopy[`${entry.area}|${entry.startDate}`];
    const thesis = 'thesis' in entry ? entry.thesis : undefined;

    return {
      id: toAnchorId(`${entry.area}-${entry.institution}-${entry.startDate}`),
      degree: entry.area,
      institution: entry.institution,
      dateRange: `${formatMonthYear(entry.startDate)} - ${formatMonthYear(entry.endDate)}`,
      summary: copy?.summary ?? entry.area,
      details: copy?.details ?? (thesis ? [`Thesis: ${thesis}.`] : []),
      isReversed: index % 2 === 1,
      image: copy?.image,
      placeholderClass: placeholderClassAt(index)
    };
  });

export const EducationSection = Html.component({
  name: 'EducationSection',
  model: Schema.Null,
  message: Schema.Never
}).make({
  init: () => null,
  update: ($) => $.model,
  view: (h) =>
    h.section
      .attr('aria-labelledby', 'education')
      .class('mx-auto mt-24 max-w-6xl px-4 sm:mt-28 sm:px-6 lg:px-8')
      .children(
        h.div.class('relative').children(
          h.div.class(
            'pointer-events-none absolute top-10 left-0 -z-10 h-64 w-64 rounded-full bg-primary/8 blur-3xl'
          ),
          SectionIntro(h, {
            id: 'education',
            eyebrow: 'Academic path',
            title: 'Where I learned',
            description:
              'The academic track behind the way I work today, spanning economics, business, and software engineering.'
          }),
          h.div.class('relative mt-12 lg:mt-16').children(
            ResumeTimeline(h, {
              children: educationEntries.map((entry) =>
                ResumeTimelineEntry(h, {
                  reversed: entry.isReversed,
                  icon: GraduationCapIcon,
                  media: [
                    ResumeTimelineMedia(h, {
                      image: entry.image,
                      sizes: '(min-width: 1024px) 384px, 0px',
                      placeholderClass: entry.placeholderClass,
                      class: cn(desktopMediaClass, 'max-w-[24rem]'),
                      imageClass: 'absolute inset-0 h-full w-full'
                    })
                  ],
                  children: [
                    h.div.class('min-w-0 space-y-4').children(
                      h.div.class(metaRowClass).children(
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
                        }).children(entry.institution)
                      ),
                      Typography(h, { as: 'h3', variant: 'card-title', class: 'min-w-0' })
                        .id(entry.id)
                        .children(
                          h.a
                            .attr('href', `#${entry.id}`)
                            .class('underline-offset-4 hover:underline focus-visible:underline')
                            .children(entry.degree)
                        )
                    ),
                    h.div.class('mt-6').children(
                      h.div
                        .class('space-y-5 border-t border-black/8 pt-6 dark:border-white/10')
                        .children(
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
                })
              )
            })
          )
        )
      )
});
