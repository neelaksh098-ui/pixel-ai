import { ChatMessage } from "./types";

interface StreamChatOptions {
  messages: ChatMessage[];
  signal: AbortSignal;
  onToken: (token: string) => void;
}

export async function streamChat({
  messages,
  signal,
  onToken,
}: StreamChatOptions): Promise<void> {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal,
    body: JSON.stringify({
      messages: messages.map((m) => ({
        role: m.role,
        content: m.content,
        attachments: m.attachments?.map((a) => ({
          name: a.name,
          type: a.type,
          dataUrl: a.dataUrl,
        })),
      })),
    }),
  });

  if (!res.ok || !res.body) {
    const errBody = await res.json().catch(() => ({ error: "Unknown error" }));
    throw new Error(errBody.error ?? `Request failed (${res.status})`);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    onToken(decoder.decode(value, { stream: true }));
  }
}
