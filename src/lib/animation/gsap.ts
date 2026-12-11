import type { gsap as GsapInstance } from 'gsap';
import type { ScrollTrigger as ScrollTriggerPlugin } from 'gsap/ScrollTrigger';

export type Gsap = typeof GsapInstance;

let gsapModule: Promise<Gsap> | undefined;
let scrollTriggerModule:
  | Promise<{ gsap: Gsap; ScrollTrigger: typeof ScrollTriggerPlugin }>
  | undefined;

// GSAP loads on first use, after the page has rendered, so it stays out of
// the entry bundle. Every caller shares one instance.
export function loadGsap(): Promise<Gsap> {
  gsapModule ??= import('gsap').then((module) => module.gsap);
  return gsapModule;
}

export function loadScrollTrigger() {
  scrollTriggerModule ??= Promise.all([loadGsap(), import('gsap/ScrollTrigger')]).then(
    ([gsap, module]) => {
      gsap.registerPlugin(module.ScrollTrigger);
      return { gsap, ScrollTrigger: module.ScrollTrigger };
    }
  );
  return scrollTriggerModule;
}
