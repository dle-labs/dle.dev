import { Effect, Schema, Stream } from 'effect';
import { gsap } from 'gsap';
import { Mount, UiSchema } from 'effect/ui';
import { Html, HtmlSubscription } from 'effect/ui/html';
import { Popover } from 'effect/ui/kit';

import { contactEmail } from '$lib/content/home.ts';
import { cn } from '$lib/utils.ts';

import { AppRoute } from '../../routes.ts';
import { Icon, type IconName } from './icons.ts';
import { ThemeToggler } from './ThemeToggler.ts';
import { Typography } from './typography.ts';
import { buttonClass } from './ui/button.ts';

import './shell.css';

type NavItem = { readonly href: string; readonly label: string; readonly icon: IconName };

const sectionItems: ReadonlyArray<NavItem> = [
  { href: '/#about-me', label: 'About', icon: 'user-round' },
  { href: '/#skills', label: 'Skills', icon: 'sparkles' },
  { href: '/#work-experience', label: 'Work Experience', icon: 'briefcase-business' },
  { href: '/#education', label: 'Education', icon: 'graduation-cap' },
  { href: '/#certificates', label: 'Certificates', icon: 'award' },
  { href: '/#contact', label: 'Contact', icon: 'mail' }
];

const navShellClass = cn(
  'relative mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3',
  'rounded-[2rem] border border-black/8 bg-white/88 px-3 py-3',
  'shadow-[0_20px_70px_-35px_rgba(15,23,42,0.45)] backdrop-blur-2xl',
  'transition-[background-color,border-color,box-shadow] duration-500 min-[930px]:flex-nowrap min-[930px]:px-4',
  'dark:border-white/8 dark:bg-zinc-950/78'
);

const mutedPillClass = cn(
  'rounded-full border border-black/6 bg-black/[0.03]',
  'dark:border-white/8 dark:bg-white/[0.03]'
);

const iconButtonClass = cn(
  'inline-flex size-11 items-center justify-center rounded-full',
  'border border-black/8 bg-white/70 text-foreground',
  'transition-all duration-300 hover:bg-white',
  'dark:border-white/10 dark:bg-white/[0.05]',
  'dark:text-white dark:hover:bg-white/[0.08]'
);

const navItemBaseClass = cn(
  'h-auto rounded-full px-4 py-2 text-sm font-medium',
  'transition-colors duration-200'
);

const activeNavItemClass = cn(
  'bg-primary text-primary-foreground shadow-sm',
  'hover:bg-primary/95'
);

const inactiveNavItemClass = cn(
  'bg-nav-inactive text-nav-inactive-foreground',
  'hover:bg-nav-inactive/85 dark:hover:bg-nav-inactive/85'
);

const contactLinkClass = cn(
  'inline-flex items-center gap-2 rounded-full border border-black/8',
  'bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground',
  'transition-all duration-300 hover:opacity-92 dark:border-white/10'
);

const tocButtonClass = cn(
  'inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-black/8 bg-white/70 px-3.5',
  'text-sm font-medium text-foreground transition-all duration-300 hover:bg-white',
  'dark:border-white/10 dark:bg-white/[0.05] dark:text-white dark:hover:bg-white/[0.08]'
);

const sectionLinkClass = cn(
  'h-auto w-full justify-start gap-3 rounded-[1rem] px-3 py-2.5 text-sm font-medium',
  'bg-transparent text-foreground hover:bg-black/[0.04] dark:bg-transparent dark:text-white dark:hover:bg-white/[0.06]'
);

const sectionIconClass =
  'inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-primary/16 bg-primary/7 text-primary dark:border-primary/30 dark:bg-primary/16';

// Hides the floating header while the visitor scrolls down and brings it back
// when they scroll up or reach the top.
const HideHeaderOnScroll = Mount.makeStream(
  'HideHeaderOnScroll',
  { args: {} },
  (header: HTMLElement) =>
    Stream.callback<never>(
      Effect.fnUntraced(function* () {
        let lastScrollY = window.scrollY;
        let visible = true;

        const setVisible = (show: boolean) => {
          if (show === visible) return;
          visible = show;

          if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            gsap.set(header, { y: show ? 0 : -120, opacity: show ? 1 : 0 });
          } else if (show) {
            gsap.to(header, { y: 0, opacity: 1, duration: 0.35, ease: 'power3.out' });
          } else {
            gsap.to(header, { y: -120, opacity: 0, duration: 0.22, ease: 'power2.in' });
          }
        };

        const onScroll = () => {
          const currentScrollY = window.scrollY;
          const scrollDelta = currentScrollY - lastScrollY;

          if (currentScrollY < 80 || scrollDelta < 0) {
            setVisible(true);
          } else if (scrollDelta > 4) {
            setVisible(false);
          }

          lastScrollY = currentScrollY;
        };

        yield* Effect.acquireRelease(
          Effect.sync(() => {
            gsap.set(header, { y: 0, opacity: 1 });
            window.addEventListener('scroll', onScroll, { passive: true });
          }),
          () =>
            Effect.sync(() => {
              window.removeEventListener('scroll', onScroll);
              gsap.killTweensOf(header);
            })
        );
      })
    )
);

const HaloNavbarMessage = UiSchema.TaggedEnum({
  ClickedMenuButton: {},
  ClickedNavLink: {},
  RequestedTocOpen: {},
  RequestedTocClose: {},
  ClickedSectionLink: {},
  PressedEscape: {}
});

function isActive(route: AppRoute, tag: 'Home' | 'Blog') {
  return tag === 'Home'
    ? route._tag === 'Home'
    : route._tag === 'Blog' || route._tag === 'BlogPost';
}

export const HaloNavbar = Html.component({
  name: 'HaloNavbar',
  props: Schema.Struct({ route: AppRoute }),
  model: Schema.Struct({ menuOpen: Schema.Boolean, tocOpen: Schema.Boolean }),
  message: HaloNavbarMessage
}).make({
  init: () => ({ menuOpen: false, tocOpen: false }),
  update: {
    ClickedMenuButton: ($) => $.evolve({ tocOpen: false, menuOpen: (open) => !open }),
    ClickedNavLink: ($) => $.evolve({ menuOpen: false }),
    RequestedTocOpen: ($) => $.evolve({ menuOpen: false, tocOpen: true }),
    RequestedTocClose: ($) => $.evolve({ tocOpen: false }),
    ClickedSectionLink: ($) => $.evolve({ menuOpen: false, tocOpen: false }),
    PressedEscape: ($) => $.evolve({ menuOpen: false, tocOpen: false })
  },
  subscriptions: ({ model }) => [
    HtmlSubscription.keySequences(
      model.menuOpen
        ? [{ key: 'Escape', message: HaloNavbarMessage.PressedEscape(), whileTyping: true }]
        : []
    )
  ],
  view: (h, model) => {
    const route = h.props.route;
    const isHomePage = route._tag === 'Home';
    const navItems = [
      {
        href: AppRoute.Home.href(),
        label: 'Home',
        icon: 'house' as const,
        active: isActive(route, 'Home')
      },
      {
        href: AppRoute.Blog.href(),
        label: 'Blog',
        icon: 'book-open' as const,
        active: isActive(route, 'Blog')
      }
    ];

    const navLink = (item: (typeof navItems)[number], extraClass: string) =>
      h.a
        .attr('href', item.href)
        .attr('data-slot', 'button')
        .attr('aria-current', item.active ? 'page' : undefined)
        .class(
          buttonClass({
            class: cn(
              navItemBaseClass,
              extraClass,
              item.active ? activeNavItemClass : inactiveNavItemClass
            )
          })
        )
        .on('click', HaloNavbarMessage.ClickedNavLink())
        .children(Icon(h, item.icon), item.label);

    const sectionLink = (item: NavItem) =>
      h.a
        .attr('href', item.href)
        .attr('data-slot', 'button')
        .class(buttonClass({ class: sectionLinkClass }))
        .on('click', HaloNavbarMessage.ClickedSectionLink())
        .children(
          h.span.class(sectionIconClass).children(Icon(h, item.icon)),
          Typography(h, { as: 'span', variant: 'inline' }).children(item.label)
        );

    const mobileItem = (index: number) =>
      h.div
        .attr('style', `--mobile-nav-delay:${model.menuOpen ? index * 40 : 0}ms`)
        .class(cn('mobile-nav-item', model.menuOpen && 'mobile-nav-item-open'));

    return h.header
      .class('fixed inset-x-0 top-3 z-50 px-3 sm:top-5 sm:px-5')
      .onMount(HideHeaderOnScroll({}))
      .children(
        h.div.class('mx-auto max-w-6xl').children(
          h.div.class('relative').children(
            h.div
              .attr('data-navbar-glow', '')
              .class(
                'absolute inset-x-10 -top-2 -z-10 h-14 rounded-full bg-foreground/8 opacity-70 blur-2xl'
              ),
            h.nav
              .attrs({
                'data-navbar-shell': '',
                'data-mobile-open': model.menuOpen ? 'true' : 'false',
                'aria-label': 'Primary'
              })
              .class(navShellClass)
              .children(
                h.div.class(
                  'pointer-events-none absolute inset-0 rounded-[inherit] bg-linear-to-b from-white/35 via-transparent to-transparent dark:from-white/7'
                ),
                h.a
                  .attr('href', AppRoute.Home.href())
                  .class(
                    'relative z-10 flex min-w-0 flex-1 items-center gap-3 rounded-full px-2 py-1.5 text-left sm:flex-none'
                  )
                  .children(
                    h.span
                      .attr('data-brand-icon', '')
                      .class(
                        'flex size-11 shrink-0 items-center justify-center rounded-full border border-black/10 bg-black/3 text-foreground shadow-sm transition-colors duration-500 dark:border-white/10 dark:bg-white/6 dark:text-white'
                      )
                      .children(
                        h.img
                          .attrs({ src: '/favicon-light.svg', alt: '' })
                          .class('size-6 object-contain dark:hidden'),
                        h.img
                          .attrs({ src: '/favicon-dark.svg', alt: '' })
                          .class('hidden size-6 object-contain dark:block')
                      ),
                    h.span
                      .attr('data-navbar-content', '')
                      .class('min-w-0')
                      .children(
                        Typography(h, {
                          as: 'span',
                          variant: 'brand-title',
                          class: 'block',
                          truncate: true
                        }).children('Daniel L. Einars'),
                        Typography(h, {
                          as: 'span',
                          variant: 'brand-subtitle',
                          class: 'block',
                          truncate: true
                        }).children('Designer-engineer • premium frontend systems')
                      )
                  ),
                h.div
                  .attr('data-navbar-content', '')
                  .class(
                    cn(
                      'relative z-10 hidden flex-wrap items-center justify-center gap-1 p-1 min-[930px]:flex',
                      mutedPillClass
                    )
                  )
                  .children(navItems.map((item) => navLink(item, 'flex items-center gap-1.5'))),
                h.div
                  .attr('data-navbar-content', '')
                  .class('relative z-10 flex items-center gap-2 sm:justify-end')
                  .children(
                    isHomePage &&
                      h.div.class('relative hidden min-[930px]:block').children(
                        Popover(h, {
                          props: {
                            open: model.tocOpen,
                            topLayer: false,
                            side: 'bottom',
                            align: 'end',
                            sideOffset: 12
                          },
                          onEmit: {
                            RequestedOpen: () => HaloNavbarMessage.RequestedTocOpen(),
                            RequestedClose: () => HaloNavbarMessage.RequestedTocClose(),
                            Settled: () => undefined
                          },
                          view: (popover) =>
                            h.div.style({ display: 'contents' }).children(
                              popover
                                .trigger({
                                  element: h.button
                                    .attrs({
                                      type: 'button',
                                      'aria-label': 'Toggle section table of contents'
                                    })
                                    .class(tocButtonClass)
                                })
                                .children(
                                  Icon(h, 'list'),
                                  Typography(h, {
                                    as: 'span',
                                    variant: 'inline',
                                    class: 'hidden sm:inline'
                                  }).children('Sections'),
                                  Icon(
                                    h,
                                    'chevron-down',
                                    cn(
                                      'size-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                                      model.tocOpen && 'rotate-180'
                                    )
                                  )
                                ),
                              popover
                                .portal(h.div)
                                ?.children(
                                  popover
                                    .positioner(h.div.class('z-20'))
                                    .children(
                                      popover
                                        .popup(
                                          h.div
                                            .id('home-sections-panel')
                                            .class(
                                              'w-72 overflow-hidden rounded-[1.5rem] border border-black/8 bg-white/96 p-2 shadow-[0_28px_90px_-42px_rgba(15,23,42,0.52)] backdrop-blur-2xl transition-all duration-200 data-[ending-style]:-translate-y-2 data-[ending-style]:opacity-0 data-[starting-style]:-translate-y-2 data-[starting-style]:opacity-0 dark:border-white/10 dark:bg-zinc-950/92'
                                            )
                                        )
                                        .children(
                                          h.div
                                            .class('space-y-1')
                                            .children(sectionItems.map(sectionLink))
                                        )
                                    )
                                )
                            )
                        })
                      ),
                    ThemeToggler(h, { props: { class: iconButtonClass } }),
                    h.button
                      .attrs({
                        type: 'button',
                        'aria-expanded': `${model.menuOpen}`,
                        'aria-controls': 'mobile-nav-panel',
                        'aria-label': model.menuOpen
                          ? 'Close navigation menu'
                          : 'Open navigation menu'
                      })
                      .class(cn(iconButtonClass, 'min-[930px]:hidden'))
                      .on('click', HaloNavbarMessage.ClickedMenuButton())
                      .children(Icon(h, model.menuOpen ? 'x' : 'menu', 'size-5')),
                    h.a
                      .attr('href', `mailto:${contactEmail}`)
                      .class(cn(contactLinkClass, 'hidden min-[930px]:inline-flex'))
                      .children(
                        Icon(h, 'mail', 'size-5'),
                        Typography(h, { as: 'span', variant: 'inline' }).children('Contact')
                      )
                  ),
                h.div
                  .id('mobile-nav-panel')
                  .attr('aria-hidden', `${!model.menuOpen}`)
                  .class(
                    cn(
                      'relative z-10 grid w-full min-[930px]:hidden',
                      'transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                      model.menuOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'pointer-events-none grid-rows-[0fr] opacity-0'
                    )
                  )
                  .children(
                    h.div.class('overflow-hidden').children(
                      h.div.class('flex flex-col gap-2 px-2 pt-1 pb-2').children(
                        navItems.map((item, index) =>
                          mobileItem(index).children(
                            navLink(item, 'flex w-full items-center justify-center gap-1.5 py-2.5')
                          )
                        ),
                        isHomePage &&
                          mobileItem(navItems.length).children(
                            h.div
                              .class(
                                'rounded-[1.4rem] border border-black/6 bg-black/[0.025] p-2 dark:border-white/8 dark:bg-white/[0.03]'
                              )
                              .children(
                                Typography(h, {
                                  as: 'p',
                                  variant: 'eyebrow-compact',
                                  class: 'px-2 pb-2'
                                }).children('Sections'),
                                h.div
                                  .class('flex flex-col gap-1')
                                  .children(sectionItems.map(sectionLink))
                              )
                          ),
                        mobileItem(navItems.length + (isHomePage ? 1 : 0)).children(
                          h.a
                            .attr('href', `mailto:${contactEmail}`)
                            .class(cn(contactLinkClass, 'w-full justify-center'))
                            .on('click', HaloNavbarMessage.ClickedNavLink())
                            .children(
                              Icon(h, 'mail', 'size-5'),
                              Typography(h, { as: 'span', variant: 'inline' }).children('Contact')
                            )
                        )
                      )
                    )
                  )
              )
          )
        )
      );
  }
});
