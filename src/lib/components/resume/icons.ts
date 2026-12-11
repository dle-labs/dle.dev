import type { Html } from 'effect/ui/html';

// Lucide icons used by the resume sections, drawn as inline SVG.
type IconShape =
  | { readonly path: string }
  | { readonly circle: { readonly cx: string; readonly cy: string; readonly r: string } }
  | {
      readonly rect: {
        readonly width: string;
        readonly height: string;
        readonly x: string;
        readonly y: string;
        readonly rx: string;
      };
    };

function lucide<M>(h: Html.H<M>, shapes: ReadonlyArray<IconShape>, className: string) {
  return h.svg
    .class(className)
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
      ...shapes.map((shape) =>
        'path' in shape
          ? h.path.attr('d', shape.path)
          : 'circle' in shape
            ? h.circle.attrs(shape.circle)
            : h.rect.attrs(shape.rect)
      )
    );
}

export type ResumeIcon = <M>(h: Html.H<M>, className: string) => ReturnType<typeof lucide<M>>;

export const BriefcaseBusinessIcon: ResumeIcon = (h, className) =>
  lucide(
    h,
    [
      { path: 'M12 12h.01' },
      { path: 'M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2' },
      { path: 'M22 13a18.15 18.15 0 0 1-20 0' },
      { rect: { width: '20', height: '14', x: '2', y: '6', rx: '2' } }
    ],
    className
  );

export const GraduationCapIcon: ResumeIcon = (h, className) =>
  lucide(
    h,
    [
      {
        path: 'M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z'
      },
      { path: 'M22 10v6' },
      { path: 'M6 12.5V16a6 3 0 0 0 12 0v-3.5' }
    ],
    className
  );

export const AwardIcon: ResumeIcon = (h, className) =>
  lucide(
    h,
    [
      {
        path: 'm15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526'
      },
      { circle: { cx: '12', cy: '8', r: '6' } }
    ],
    className
  );

export const MapPinIcon: ResumeIcon = (h, className) =>
  lucide(
    h,
    [
      {
        path: 'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0'
      },
      { circle: { cx: '12', cy: '10', r: '3' } }
    ],
    className
  );

export const ChevronDownIcon: ResumeIcon = (h, className) =>
  lucide(h, [{ path: 'm6 9 6 6 6-6' }], className);
