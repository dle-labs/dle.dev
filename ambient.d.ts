// Responsive images from vite-imagetools. Import a source image with
// `?w=220;352;704&format=webp&as=srcset` for a `srcset` string, or
// `?w=704&format=webp` for one URL.
declare module '*&as=srcset' {
  const srcset: string;
  export default srcset;
}

declare module '*&format=webp' {
  const src: string;
  export default src;
}

declare module '*.svg?url' {
  const src: string;
  export default src;
}

// TypeScript allows one `*` per pattern, so `*.jpg?*` never matches. Single
// URLs end in `&format=webp`.
