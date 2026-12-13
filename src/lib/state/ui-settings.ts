import { Schema } from 'effect';
import { Component, UiSchema } from 'effect/ui';

// The theme the visitor picked. The inline script in `index.html` applies
// it before the first paint, from the `dle-theme` cookie. The server
// cannot know the cookie of a prerendered page, so the provider starts
// with `system` and the theme toggle reads the real value when it mounts.

export const ThemePreference = Schema.Literals(['light', 'dark', 'system']);
export type ThemePreference = typeof ThemePreference.Type;

export const Theme = Schema.Literals(['light', 'dark']);
export type Theme = typeof Theme.Type;

export const UiSettingsMessage = UiSchema.TaggedEnum({
  ChangedTheme: { theme: ThemePreference, resolvedTheme: Theme }
});

export const UiSettings = Component.define({
  name: 'UiSettings',
  model: Schema.Struct({ theme: ThemePreference, resolvedTheme: Theme }),
  message: UiSettingsMessage,
  shares: { value: ({ model }) => model, receives: ['ChangedTheme'] }
}).make({
  init: () => ({ theme: 'system' as const, resolvedTheme: 'light' as const }),
  update: {
    ChangedTheme: ($, { theme, resolvedTheme }) => $.set({ theme, resolvedTheme })
  }
});

const THEME_COOKIE = 'dle-theme';
const ONE_YEAR = 60 * 60 * 24 * 365;

export function readStoredTheme(): ThemePreference {
  const match = document.cookie.match(/(?:^|; )dle-theme=([^;]+)/);
  const value = match?.[1] ? decodeURIComponent(match[1]) : null;

  return value === 'light' || value === 'dark' ? value : 'system';
}

export function readSystemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function resolveTheme(theme: ThemePreference): Theme {
  return theme === 'system' ? readSystemTheme() : theme;
}

// Applies a theme preference: `system` follows the OS, `light` and `dark`
// pin a scheme. The page's CSS keys off `<meta name="color-scheme">`.
export function applyTheme(theme: ThemePreference): Theme {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) meta.content = theme === 'system' ? 'light dark' : theme;
  document.documentElement.classList.toggle('light', theme === 'light');
  document.documentElement.classList.toggle('dark', theme === 'dark');

  document.cookie =
    theme === 'system'
      ? `${THEME_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`
      : `${THEME_COOKIE}=${encodeURIComponent(theme)}; Path=/; Max-Age=${ONE_YEAR}; SameSite=Lax`;

  return resolveTheme(theme);
}
