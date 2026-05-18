import { Redis } from '@upstash/redis';
export { renderers } from '../../../renderers.mjs';

const prerender = false;
const redis = new Redis({
  url: undefined                               ,
  token: undefined                                 
});
const GET = async ({ params }) => {
  const slug = params.slug;
  if (!slug) {
    return new Response(JSON.stringify({ error: "missing slug" }), { status: 400 });
  }
  const count = await redis.get(`views:${slug}`) ?? 0;
  return new Response(JSON.stringify({ slug, views: count }), {
    headers: { "Content-Type": "application/json" }
  });
};
const POST = async ({ params }) => {
  const slug = params.slug;
  if (!slug) {
    return new Response(JSON.stringify({ error: "missing slug" }), { status: 400 });
  }
  const count = await redis.incr(`views:${slug}`);
  return new Response(JSON.stringify({ slug, views: count }), {
    headers: { "Content-Type": "application/json" }
  });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  POST,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
