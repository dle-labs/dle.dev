import Prism from 'prismjs';
import 'prismjs/components/prism-markup.js';
import 'prismjs/components/prism-clike.js';
import 'prismjs/components/prism-javascript.js';
import 'prismjs/components/prism-typescript.js';
import 'prismjs/components/prism-jsx.js';
import 'prismjs/components/prism-tsx.js';
import 'prismjs/components/prism-bash.js';
import 'prismjs/components/prism-json.js';
import 'prismjs/components/prism-yaml.js';
import type { View } from 'effect/ui';
import type { Html } from 'effect/ui/html';

const languageAliases: Record<string, string> = {
  js: 'javascript',
  ts: 'typescript',
  sh: 'bash',
  shell: 'bash',
  yml: 'yaml',
  html: 'markup'
};

function renderTokens<M>(h: Html.H<M>, stream: Prism.TokenStream): Array<View.Content<M> | string> {
  if (typeof stream === 'string') {
    return [stream];
  }

  if (Array.isArray(stream)) {
    return stream.flatMap((token) => renderTokens(h, token));
  }

  const token = stream;
  const alias = Array.isArray(token.alias) ? token.alias.join(' ') : (token.alias ?? '');

  return [
    h.span.class(`token ${token.type} ${alias}`.trim()).children(...renderTokens(h, token.content))
  ];
}

// A fenced code block, highlighted at render time with Prism's tokenizer
// so the server HTML already carries the `token` spans the theme styles.
export function CodeBlock<M>(h: Html.H<M>, code: string, language: string | undefined) {
  const prismLanguage = language ? (languageAliases[language] ?? language) : undefined;
  const grammar = prismLanguage ? Prism.languages[prismLanguage] : undefined;
  const languageClass = `language-${prismLanguage ?? 'text'}`;

  return h.pre
    .class(languageClass)
    .children(
      h.code
        .class(languageClass)
        .children(...(grammar ? renderTokens(h, Prism.tokenize(code, grammar)) : [code]))
    );
}
