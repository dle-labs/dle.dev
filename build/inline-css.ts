import type { Plugin } from 'vite';

// Inlines the client stylesheet into index.html, so first paint doesn't wait
// for a second request. The stylesheet is small (about 20 KB compressed) and
// every page is prerendered from this template, so each page carries it.
export function inlineCss(): Plugin {
  return {
    name: 'dle:inline-css',
    apply: 'build',
    applyToEnvironment: (environment) => environment.name === 'client',
    enforce: 'post',
    transformIndexHtml: {
      order: 'post',
      handler(html, context) {
        const bundle = context.bundle;
        if (!bundle) return html;

        return html.replace(
          /<link rel="stylesheet"[^>]*href="\/([^"]+\.css)"[^>]*>/g,
          (tag, fileName: string) => {
            const asset = bundle[fileName];
            if (!asset || asset.type !== 'asset') return tag;
            const css =
              typeof asset.source === 'string'
                ? asset.source
                : new TextDecoder().decode(asset.source);
            return `<style>${css}</style>`;
          }
        );
      }
    }
  };
}
