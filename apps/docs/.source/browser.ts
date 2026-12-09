// @ts-nocheck
import { browser } from 'fumadocs-mdx/runtime/browser';
import type * as Config from '../source.config';

const create = browser<
  typeof Config,
  import('fumadocs-mdx/runtime/types').InternalTypeConfig & {
    DocData: {};
  }
>();
const browserCollections = {
  docs: create.doc('docs', {
    'angular/api.mdx': () => import('../content/docs/angular/api.mdx?collection=docs'),
    'angular/canvas-rendering.mdx': () =>
      import('../content/docs/angular/canvas-rendering.mdx?collection=docs'),
    'angular/custom-ui.mdx': () => import('../content/docs/angular/custom-ui.mdx?collection=docs'),
    'angular/examples.mdx': () => import('../content/docs/angular/examples.mdx?collection=docs'),
    'angular/export-and-download.mdx': () =>
      import('../content/docs/angular/export-and-download.mdx?collection=docs'),
    'angular/index.mdx': () => import('../content/docs/angular/index.mdx?collection=docs'),
    'angular/installation.mdx': () =>
      import('../content/docs/angular/installation.mdx?collection=docs'),
    'angular/quick-start.mdx': () =>
      import('../content/docs/angular/quick-start.mdx?collection=docs'),
    'angular/use-framelet.mdx': () =>
      import('../content/docs/angular/use-framelet.mdx?collection=docs'),
    'core/api/create-framelet.mdx': () =>
      import('../content/docs/core/api/create-framelet.mdx?collection=docs'),
    'core/api/filters-catalog.mdx': () =>
      import('../content/docs/core/api/filters-catalog.mdx?collection=docs'),
    'core/api/types.mdx': () => import('../content/docs/core/api/types.mdx?collection=docs'),
    'core/api/utilities.mdx': () =>
      import('../content/docs/core/api/utilities.mdx?collection=docs'),
    'core/concepts/adjustments.mdx': () =>
      import('../content/docs/core/concepts/adjustments.mdx?collection=docs'),
    'core/concepts/filters.mdx': () =>
      import('../content/docs/core/concepts/filters.mdx?collection=docs'),
    'core/concepts/history.mdx': () =>
      import('../content/docs/core/concepts/history.mdx?collection=docs'),
    'core/concepts/image-loading.mdx': () =>
      import('../content/docs/core/concepts/image-loading.mdx?collection=docs'),
    'core/concepts/rendering-and-export.mdx': () =>
      import('../content/docs/core/concepts/rendering-and-export.mdx?collection=docs'),
    'core/concepts/state-and-store.mdx': () =>
      import('../content/docs/core/concepts/state-and-store.mdx?collection=docs'),
    'core/concepts/transforms-and-crop.mdx': () =>
      import('../content/docs/core/concepts/transforms-and-crop.mdx?collection=docs'),
    'core/index.mdx': () => import('../content/docs/core/index.mdx?collection=docs'),
    'core/installation.mdx': () => import('../content/docs/core/installation.mdx?collection=docs'),
    'core/quick-start.mdx': () => import('../content/docs/core/quick-start.mdx?collection=docs'),
    'index.mdx': () => import('../content/docs/index.mdx?collection=docs'),
    'react/anatomy.mdx': () => import('../content/docs/react/anatomy.mdx?collection=docs'),
    'react/api.mdx': () => import('../content/docs/react/api.mdx?collection=docs'),
    'react/canvas-rendering.mdx': () =>
      import('../content/docs/react/canvas-rendering.mdx?collection=docs'),
    'react/custom-ui.mdx': () => import('../content/docs/react/custom-ui.mdx?collection=docs'),
    'react/examples.mdx': () => import('../content/docs/react/examples.mdx?collection=docs'),
    'react/export-and-download.mdx': () =>
      import('../content/docs/react/export-and-download.mdx?collection=docs'),
    'react/index.mdx': () => import('../content/docs/react/index.mdx?collection=docs'),
    'react/installation.mdx': () =>
      import('../content/docs/react/installation.mdx?collection=docs'),
    'react/quick-start.mdx': () => import('../content/docs/react/quick-start.mdx?collection=docs'),
    'react/server-components.mdx': () =>
      import('../content/docs/react/server-components.mdx?collection=docs'),
    'react/use-framelet.mdx': () =>
      import('../content/docs/react/use-framelet.mdx?collection=docs'),
    'solid/api.mdx': () => import('../content/docs/solid/api.mdx?collection=docs'),
    'solid/canvas-rendering.mdx': () =>
      import('../content/docs/solid/canvas-rendering.mdx?collection=docs'),
    'solid/custom-ui.mdx': () => import('../content/docs/solid/custom-ui.mdx?collection=docs'),
    'solid/examples.mdx': () => import('../content/docs/solid/examples.mdx?collection=docs'),
    'solid/export-and-download.mdx': () =>
      import('../content/docs/solid/export-and-download.mdx?collection=docs'),
    'solid/index.mdx': () => import('../content/docs/solid/index.mdx?collection=docs'),
    'solid/installation.mdx': () =>
      import('../content/docs/solid/installation.mdx?collection=docs'),
    'solid/quick-start.mdx': () => import('../content/docs/solid/quick-start.mdx?collection=docs'),
    'solid/use-framelet.mdx': () =>
      import('../content/docs/solid/use-framelet.mdx?collection=docs'),
  }),
};
export default browserCollections;
