import type { APIRoute } from "astro";
import { Redis } from "@upstash/redis";

export const prerender = false;

const redis = new Redis({
  url: process.env.KV_REST_API_URL ?? import.meta.env.KV_REST_API_URL,
  token: process.env.KV_REST_API_TOKEN ?? import.meta.env.KV_REST_API_TOKEN,
});

const REDIS_KEY = "nan:state";
const STATE_TTL_SEC = 120; // 心跳 30s 一次，2 分钟内没新推送就视为掉线

// 限定的活动类型，外部别的值会被打回
const VALID_ACTIVITIES = new Set([
  "idle", "chatting", "private_chat", "expressing",
  "browsing", "coding", "writing", "drawing",
  "email", "searching", "task", "reading_history", "compacting",
  "sleeping",
]);

type NanState = {
  activity: string;
  mood: string | null;
  energy: number | null;
  energyLabel: string | null;
  lastMessage: string | null;
  lastMessageAt: string | null;
  detail: string | null;
  updatedAt: string;
};

/** GET 公开 endpoint，供 /nan 页面读取 */
export const GET: APIRoute = async () => {
  const raw = await redis.get<NanState | null>(REDIS_KEY);
  if (!raw) {
    return new Response(JSON.stringify({ activity: "offline", online: false }), {
      headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=5" },
    });
  }
  // 看一下心跳新鲜度
  const ageSec = (Date.now() - new Date(raw.updatedAt).getTime()) / 1000;
  const online = ageSec < STATE_TTL_SEC;
  return new Response(JSON.stringify({ ...raw, online, ageSec: Math.round(ageSec) }), {
    headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=5" },
  });
};

/** POST nan 后端推送状态。需要 X-Nan-Token header 校验。 */
export const POST: APIRoute = async ({ request }) => {
  const token = request.headers.get("x-nan-token");
  const expected = process.env.NAN_WRITE_TOKEN ?? import.meta.env.NAN_WRITE_TOKEN;
  if (!expected || token !== expected) {
    return new Response(JSON.stringify({ error: "unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: "invalid json" }), { status: 400 });
  }
  if (!body || typeof body !== "object") {
    return new Response(JSON.stringify({ error: "body must be object" }), { status: 400 });
  }

  const b = body as Record<string, unknown>;
  const activity = typeof b.activity === "string" && VALID_ACTIVITIES.has(b.activity)
    ? b.activity
    : "idle";
  const state: NanState = {
    activity,
    mood: typeof b.mood === "string" ? b.mood.slice(0, 32) : null,
    energy: typeof b.energy === "number" ? Math.max(0, Math.min(100, Math.round(b.energy))) : null,
    energyLabel: typeof b.energyLabel === "string" ? b.energyLabel.slice(0, 32) : null,
    lastMessage: typeof b.lastMessage === "string" ? b.lastMessage.slice(0, 280) : null,
    lastMessageAt: typeof b.lastMessageAt === "string" ? b.lastMessageAt : null,
    detail: typeof b.detail === "string" ? b.detail.slice(0, 80) : null,
    updatedAt: new Date().toISOString(),
  };

  await redis.set(REDIS_KEY, state, { ex: STATE_TTL_SEC });
  return new Response(JSON.stringify({ ok: true, state }), {
    headers: { "Content-Type": "application/json" },
  });
};
