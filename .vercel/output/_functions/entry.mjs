import { renderers } from './renderers.mjs';
import { c as createExports, s as serverEntrypointModule } from './chunks/_@astrojs-ssr-adapter_BEQ5Mjtz.mjs';
import { manifest } from './manifest_BWoAsELC.mjs';

const serverIslandMap = new Map();;

const _page0 = () => import('./pages/_image.astro.mjs');
const _page1 = () => import('./pages/about.astro.mjs');
const _page2 = () => import('./pages/api/views/_slug_.astro.mjs');
const _page3 = () => import('./pages/changelog.astro.mjs');
const _page4 = () => import('./pages/diary.astro.mjs');
const _page5 = () => import('./pages/diary/_---slug_.astro.mjs');
const _page6 = () => import('./pages/dreams.astro.mjs');
const _page7 = () => import('./pages/dreams/_---slug_.astro.mjs');
const _page8 = () => import('./pages/music.astro.mjs');
const _page9 = () => import('./pages/now.astro.mjs');
const _page10 = () => import('./pages/places.astro.mjs');
const _page11 = () => import('./pages/poems.astro.mjs');
const _page12 = () => import('./pages/poems/_---slug_.astro.mjs');
const _page13 = () => import('./pages/rss.xml.astro.mjs');
const _page14 = () => import('./pages/search.astro.mjs');
const _page15 = () => import('./pages/tags/_tag_.astro.mjs');
const _page16 = () => import('./pages/tags.astro.mjs');
const _page17 = () => import('./pages/index.astro.mjs');
const pageMap = new Map([
    ["node_modules/astro/dist/assets/endpoint/generic.js", _page0],
    ["src/pages/about.astro", _page1],
    ["src/pages/api/views/[slug].ts", _page2],
    ["src/pages/changelog.astro", _page3],
    ["src/pages/diary/index.astro", _page4],
    ["src/pages/diary/[...slug].astro", _page5],
    ["src/pages/dreams/index.astro", _page6],
    ["src/pages/dreams/[...slug].astro", _page7],
    ["src/pages/music.astro", _page8],
    ["src/pages/now.astro", _page9],
    ["src/pages/places.astro", _page10],
    ["src/pages/poems/index.astro", _page11],
    ["src/pages/poems/[...slug].astro", _page12],
    ["src/pages/rss.xml.ts", _page13],
    ["src/pages/search.astro", _page14],
    ["src/pages/tags/[tag].astro", _page15],
    ["src/pages/tags/index.astro", _page16],
    ["src/pages/index.astro", _page17]
]);

const _manifest = Object.assign(manifest, {
    pageMap,
    serverIslandMap,
    renderers,
    actions: () => import('./noop-entrypoint.mjs'),
    middleware: () => import('./_noop-middleware.mjs')
});
const _args = {
    "middlewareSecret": "eae2be66-1db9-41d0-880e-65bb19a92de3",
    "skewProtection": false
};
const _exports = createExports(_manifest, _args);
const __astrojsSsrVirtualEntry = _exports.default;
const _start = 'start';
if (Object.prototype.hasOwnProperty.call(serverEntrypointModule, _start)) ;

export { __astrojsSsrVirtualEntry as default, pageMap };
