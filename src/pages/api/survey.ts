import type { APIRoute } from "astro";
import { Redis } from "@upstash/redis";

export const prerender = false;

const redis = new Redis({
  url: process.env.KV_REST_API_URL ?? import.meta.env.KV_REST_API_URL,
  token: process.env.KV_REST_API_TOKEN ?? import.meta.env.KV_REST_API_TOKEN,
});

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await request.json();
    data.timestamp = new Date().toISOString();
    const id = `survey:ningyue:${Date.now()}`;
    await redis.set(id, JSON.stringify(data));
    const count = await redis.incr("survey:ningyue:count");
    return new Response(JSON.stringify({ ok: true, id, count }), {
      headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
    });
  } catch (e: any) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), {
      status: 500,
      headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
    });
  }
};

export const GET: APIRoute = async () => {
  try {
    const keys = await redis.keys("survey:ningyue:*");
    const dataKeys = keys.filter(k => k !== "survey:ningyue:count");
    const results = [];
    for (const k of dataKeys) {
      const val = await redis.get(k);
      results.push({ id: k, data: typeof val === "string" ? JSON.parse(val) : val });
    }
    const count = await redis.get("survey:ningyue:count") || 0;
    return new Response(JSON.stringify({ count, responses: results }), {
      headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
    });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
};
