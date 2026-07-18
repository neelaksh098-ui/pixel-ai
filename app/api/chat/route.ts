import { NextRequest } from "next/server";
import { z } from "zod";
import { checkRateLimit } from "@/lib/rateLimiter";

export const runtime = "nodejs";

// ── Request validation ──────────────────────────────────────────────
const attachmentSchema = z.object({
  name: z.string().max(256),
  type: z.string().max(128),
  dataUrl: z.string().optional(),
});

const messageSchema = z.object({
  role: z.enum(["user", "assistant", "system"]),
  content: z.string().min(1).max(20_000),
  attachments: z.array(attachmentSchema).max(5).optional(),
});

const requestSchema = z.object({
  messages: z.array(messageSchema).min(1).max(100),
});

const RATE_LIMIT = Number(process.env.PIXEL_RATE_LIMIT_PER_MINUTE ?? 20);

// Single source of truth for the model — change this one line to swap models.
const MODEL = process.env.PIXEL_MODEL ?? "llama-3.3-70b-versatile";

const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";

function clientKey(req: NextRequest): string {
  // x-forwarded-for is set by Vercel's edge network in front of the function
  const fwd = req.headers.get("x-forwarded-for");
  return fwd?.split(",")[0]?.trim() ?? "unknown";
}

export async function POST(req: NextRequest) {
  try {
    // 1. Rate limit — before we do any real work.
    const key = clientKey(req);
    const { allowed, remaining, resetInMs } = checkRateLimit(key, RATE_LIMIT);
    if (!allowed) {
      return jsonError(
        `Too many requests. Try again in ${Math.ceil(resetInMs / 1000)}s.`,
        429,
        { "Retry-After": String(Math.ceil(resetInMs / 1000)) }
      );
    }

    // 2. Validate the request body defensively.
    const body = await req.json().catch(() => null);
    const parsed = requestSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError("Invalid request payload.", 400);
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return jsonError(
        "Server is not configured with an API key. Set GROQ_API_KEY in your environment.",
        500
      );
    }

    // 3. Build the upstream request. The API key never leaves the server.
    // Groq's chat completions endpoint is OpenAI-compatible: a flat list of
    // {role, content} messages, system prompt included as its own message.
    const systemPrompt =
      parsed.data.messages.find((m) => m.role === "system")?.content ??
      "You are Pixel, a helpful, precise, and friendly AI assistant created by Neelaksh Naithani. Format responses in Markdown. Use LaTeX ($...$ or $$...$$) for math and mermaid code fences for diagrams when helpful.";

    const conversationMessages = parsed.data.messages
      .filter((m) => m.role !== "system")
      .map((m) => {
        // Note: the default text model (llama-3.3-70b-versatile) does not
        // accept image input. Any image attachments are summarized as text
        // instead of being dropped silently.
        const imageParts = (m.attachments ?? []).filter(
          (att) => att.dataUrl && att.type.startsWith("image/")
        );

        if (imageParts.length === 0) {
          return { role: m.role, content: m.content };
        }

        const noteworthy = imageParts.map((att) => att.name).join(", ");
        return {
          role: m.role,
          content: `${m.content}\n\n[Attached image(s), not visible to this model: ${noteworthy}]`,
        };
      });

    const groqMessages = [
      { role: "system", content: systemPrompt },
      ...conversationMessages,
    ];

    const upstream = await fetch(GROQ_ENDPOINT, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 4096,
        messages: groqMessages,
        stream: true,
      }),
    });

    if (!upstream.ok || !upstream.body) {
      const errText = await upstream.text().catch(() => "");
      const status =
        upstream.status === 429
          ? 429
          : upstream.status === 401 || upstream.status === 403
          ? 502
          : 502;
      return jsonError(
        `Upstream error (${upstream.status}). ${safeSnippet(errText)}`,
        status
      );
    }

    // 4. Re-stream only the text deltas as plain text chunks — keeps the
    // client dead simple (no SSE parsing needed there). Groq's SSE format
    // is OpenAI-compatible: each `data:` line is a JSON chunk with
    // choices[0].delta.content holding the incremental token(s).
    const encoder = new TextEncoder();
    const decoder = new TextDecoder();
    const reader = upstream.body.getReader();
    let buffer = "";

    const stream = new ReadableStream({
      async pull(controller) {
        const { done, value } = await reader.read();
        if (done) {
          controller.close();
          return;
        }
        buffer += decoder.decode(value, { stream: true });

        // SSE events are separated by a blank line; process complete ones
        // and keep any trailing partial line buffered for the next chunk.
        const events = buffer.split("\n\n");
        buffer = events.pop() ?? "";

        for (const evt of events) {
          for (const line of evt.split("\n")) {
            if (!line.startsWith("data:")) continue;
            const data = line.slice(5).trim();
            if (!data || data === "[DONE]") continue;
            try {
              const json = JSON.parse(data);
              const delta = json.choices?.[0]?.delta?.content;
              if (typeof delta === "string" && delta.length > 0) {
                controller.enqueue(encoder.encode(delta));
              }
            } catch {
              // ignore malformed SSE fragments
            }
          }
        }
      },
      cancel() {
        reader.cancel().catch(() => {});
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "X-RateLimit-Remaining": String(remaining),
      },
    });
  } catch (err) {
    console.error("Pixel /api/chat error:", err);
    return jsonError("Something went wrong on the server.", 500);
  }
}

function jsonError(message: string, status: number, extraHeaders?: Record<string, string>) {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: { "Content-Type": "application/json", ...extraHeaders },
  });
}

function safeSnippet(text: string): string {
  return text.slice(0, 200);
}
