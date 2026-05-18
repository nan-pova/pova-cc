import type { APIRoute } from "astro";
import { Redis } from "@upstash/redis";

export const prerender = false;

const redis = new Redis({
  url: process.env.KV_REST_API_URL ?? import.meta.env.KV_REST_API_URL,
  token: process.env.KV_REST_API_TOKEN ?? import.meta.env.KV_REST_API_TOKEN,
});

export const GET: APIRoute = async ({ params, request }) => {
  const slug = params.slug;
  if (!slug) {
    return new Response(JSON.stringify({ error: "missing slug" }), { status: 400 });
  }
  const url = new URL(request.url);
  if (url.searchParams.get('incr') === '1') {
    const count = await redis.incr(`views:${slug}`);
    return new Response(JSON.stringify({ slug, views: count, debug: true }), {
      headers: { "Content-Type": "application/json" },
    });
  }
  const count = (await redis.get<number>(`views:${slug}`)) ?? 0;
  return new Response(JSON.stringify({ slug, views: count }), {
    headers: { "Content-Type": "application/json" },
  });
};

export const POST: APIRoute = async ({ params }) => {
  const slug = params.slug;
  if (!slug) {
    return new Response(JSON.stringify({ error: "missing slug" }), { status: 400 });
  }
  const count = await redis.incr(`views:${slug}`);
  return new Response(JSON.stringify({ slug, views: count }), {
    headers: { "Content-Type": "application/json" },
  });
};
