import { Effect, Layer } from 'effect';
import { Router, type Renderer } from 'effect/ui';
import { BrowserRouter, HtmlHydrate } from 'effect/ui/html';

import { App } from './App.ts';
import { AppRoute } from './routes.ts';

// A cached failed chunk request would fail every later load: reload instead.
window.addEventListener('vite:preloadError', () => location.reload());

const stateElement = document.getElementById('state');
const state: Renderer.State = stateElement?.textContent ? JSON.parse(stateElement.textContent) : {};

const Main = HtmlHydrate.hydrate(
  App,
  Router.props(AppRoute),
  document.getElementById('app')!,
  state
).pipe(Layer.provide(BrowserRouter.layer({ routes: AppRoute })));

Layer.launch(Main).pipe(Effect.runFork);
