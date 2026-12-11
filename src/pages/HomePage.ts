import { Schema } from 'effect';
import { Head } from 'effect/ui';
import { Html, HtmlHead } from 'effect/ui/html';

import { CertificatesSection } from '$lib/components/CertificatesSection.ts';
import { EducationSection } from '$lib/components/EducationSection.ts';
import { HomeAboutSection } from '$lib/components/home/HomeAboutSection.ts';
import { HomeContactSection } from '$lib/components/home/HomeContactSection.ts';
import { HomeHeroSection } from '$lib/components/home/HomeHeroSection.ts';
import { SkillsSection } from '$lib/components/SkillsSection.ts';
import { WorkExperienceSection } from '$lib/components/WorkExperienceSection.ts';

export const HomePage = Html.component({
  name: 'HomePage',
  model: Schema.Null,
  message: Schema.Never
}).make({
  init: () => null,
  update: ($) => $.model,
  head: () => [
    Head.title('Daniel L. Einars — Designer-engineer'),
    HtmlHead.meta({
      name: 'description',
      content:
        'Designer-engineer building high-quality frontend systems, architecture, and deliberate product design for the web.'
    })
  ],
  view: (h) =>
    h.main
      .class('relative isolate min-h-svh px-4 pt-32 sm:px-6 sm:pt-36 lg:px-8')
      .children(
        HomeHeroSection(h),
        HomeAboutSection(h),
        SkillsSection(h, {}),
        WorkExperienceSection(h, {}),
        EducationSection(h, {}),
        CertificatesSection(h, {}),
        HomeContactSection(h)
      )
});
