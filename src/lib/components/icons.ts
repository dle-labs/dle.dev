import type { Html } from 'effect/ui/html';

// Lucide icon shapes (ISC licence), drawn with the SVG builders so no icon
// library ships to the browser. Add shapes here as views need them.
type Shape =
  | { readonly path: string }
  | { readonly circle: { readonly cx: string; readonly cy: string; readonly r: string } }
  | {
      readonly rect: {
        readonly x: string;
        readonly y: string;
        readonly width: string;
        readonly height: string;
        readonly rx: string;
      };
    };

const icons = {
  house: [
    { path: 'M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8' },
    {
      path: 'M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'
    }
  ],
  'book-open': [
    { path: 'M12 7v14' },
    {
      path: 'M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z'
    }
  ],
  'briefcase-business': [
    { path: 'M12 12h.01' },
    { path: 'M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2' },
    { path: 'M22 13a18.15 18.15 0 0 1-20 0' },
    { rect: { x: '2', y: '6', width: '20', height: '14', rx: '2' } }
  ],
  'graduation-cap': [
    {
      path: 'M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z'
    },
    { path: 'M22 10v6' },
    { path: 'M6 12.5V16a6 3 0 0 0 12 0v-3.5' }
  ],
  award: [
    {
      path: 'm15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526'
    },
    { circle: { cx: '12', cy: '8', r: '6' } }
  ],
  mail: [
    { path: 'm22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7' },
    { rect: { x: '2', y: '4', width: '20', height: '16', rx: '2' } }
  ],
  sparkles: [
    {
      path: 'M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z'
    },
    { path: 'M20 3v4' },
    { path: 'M22 5h-4' },
    { path: 'M4 17v2' },
    { path: 'M5 18H3' }
  ],
  'user-round': [{ circle: { cx: '12', cy: '8', r: '5' } }, { path: 'M20 21a8 8 0 0 0-16 0' }],
  list: [
    { path: 'M3 12h.01' },
    { path: 'M3 18h.01' },
    { path: 'M3 6h.01' },
    { path: 'M8 12h13' },
    { path: 'M8 18h13' },
    { path: 'M8 6h13' }
  ],
  'chevron-down': [{ path: 'm6 9 6 6 6-6' }],
  menu: [{ path: 'M4 12h16' }, { path: 'M4 18h16' }, { path: 'M4 6h16' }],
  x: [{ path: 'M18 6 6 18' }, { path: 'm6 6 12 12' }],
  sun: [
    { circle: { cx: '12', cy: '12', r: '4' } },
    { path: 'M12 2v2' },
    { path: 'M12 20v2' },
    { path: 'm4.93 4.93 1.41 1.41' },
    { path: 'm17.66 17.66 1.41 1.41' },
    { path: 'M2 12h2' },
    { path: 'M20 12h2' },
    { path: 'm6.34 17.66-1.41 1.41' },
    { path: 'm19.07 4.93-1.41 1.41' }
  ],
  moon: [{ path: 'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z' }]
} satisfies Record<string, ReadonlyArray<Shape>>;

export type IconName = keyof typeof icons;

// A decorative 24×24 stroke icon in the current text color.
export function Icon<M>(h: Html.H<M>, name: IconName, className = 'size-4') {
  const shapes: ReadonlyArray<Shape> = icons[name];

  return h.svg
    .class(className)
    .attrs({
      xmlns: 'http://www.w3.org/2000/svg',
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '2',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'aria-hidden': 'true'
    })
    .children(
      shapes.map((shape) =>
        'path' in shape
          ? h.path.attr('d', shape.path)
          : 'circle' in shape
            ? h.circle.attrs(shape.circle)
            : h.rect.attrs(shape.rect)
      )
    );
}
