import Anthropic from "@anthropic-ai/sdk";
import { SYSTEM_PROMPT, UNKNOWN_MARKER } from "@/lib/knowledge";
import { rateLimit } from "@/lib/rate-limit";

const MAX_MESSAGES = 12;
const MAX_CHARS = 500;
const MAX_BODY_BYTES = 16_000;
const MODEL = process.env.CHAT_MODEL || "claude-opus-5-5";

type ChatMessage = { role: "user" | "assistant"; content: string };

const json = (status: number, body: object, headers: Record<string, string> = {}) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

function parseMessages(body: unknown): ChatMessage[] | null {
  if (!body || typeof body !== "object") return null;
  const raw = (body as { messages?: unknown }).messages;
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > MAX_MESSAGES) return null;
  const out: ChatMessage[] = [];
  for (const [i, m] of raw.entries()) {
    if (!m || typeof m !== "object") return null;
    const { role, content } = m as Record<string, unknown>;
    const expected = i % 2 === 0 ? "user" : "assistant";
    if (role !== expected || typeof content !== "string") return null;
    // Strip control characters; keep the text short.
    const text = content.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
    if (!text || text.length > (role === "user" ? MAX_CHARS : 2000)) return null;
    out.push({ role: expected, content: role === "assistant" ? text.replaceAll(UNKNOWN_MARKER, "").trim() || "…" : text });
  }
  return out.at(-1)?.role === "user" ? out : null;
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return json(403, { error: "forbidden" });
  if (!(req.headers.get("content-type") ?? "").includes("application/json")) return json(415, { error: "unsupported" });
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) return json(413, { error: "too_large" });

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "anon";
  const limit = rateLimit(ip);
  if (!limit.ok) return json(429, { error: "rate_limited" }, { "Retry-After": String(limit.retryAfter) });

  let body: unknown;
  try {
    const text = await req.text();
    if (text.length > MAX_BODY_BYTES) return json(413, { error: "too_large" });
    body = JSON.parse(text);
  } catch {
    return json(400, { error: "bad_request" });
  }
  const messages = parseMessages(body);
  if (!messages) return json(400, { error: "bad_request" });

  if (!process.env.ANTHROPIC_API_KEY) return json(503, { error: "unavailable" });

  const client = new Anthropic({ maxRetries: 1, timeout: 45_000 });
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        const response = client.beta.messages.stream(
          {
            model: MODEL,
            max_tokens: 2048,
            betas: ["server-side-fallback-2026-07-01"],
            fallbacks: "default",
            output_config: { effort: "low" },
            system: [{ type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
            messages,
          },
          { signal: req.signal },
        );
        for await (const event of response) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        const final = await response.finalMessage();
        if (final.stop_reason === "refusal") controller.enqueue(encoder.encode(`\n${UNKNOWN_MARKER}`));
      } catch (err) {
        if (err instanceof Anthropic.RateLimitError) console.warn("[chat] upstream rate limited");
        else if (err instanceof Anthropic.APIError) console.error("[chat] api error", err.status);
        else console.error("[chat] error", (err as Error)?.name);
        controller.enqueue(encoder.encode(`\n[[ERROR]]`));
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
