"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Menu, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { nanoid } from "nanoid";
import { usePixelStore } from "@/lib/store";
import { streamChat } from "@/lib/api";
import { Attachment, ChatMessage } from "@/lib/types";
import MessageBubble from "./MessageBubble";
import MessageInput from "./MessageInput";
import TypingIndicator from "./TypingIndicator";
import EmptyState from "@/components/ui/EmptyState";
import { MessageSkeleton } from "@/components/ui/Skeleton";

export default function ChatWindow({ onOpenSidebar }: { onOpenSidebar: () => void }) {
  const { conversations, activeId, createConversation, addMessage, updateMessage, deleteLastAssistantMessage } =
    usePixelStore();

  const conversation = conversations.find((c) => c.id === activeId);
  const [isStreaming, setIsStreaming] = useState(false);
  const [prefill, setPrefill] = useState("");
  const abortRef = useRef<AbortController | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [autoScroll, setAutoScroll] = useState(true);

  useEffect(() => {
    if (autoScroll) bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [conversation?.messages, autoScroll]);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const atBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 80;
    setAutoScroll(atBottom);
  };

  const ensureConversation = (): string => {
    if (activeId && conversations.some((c) => c.id === activeId)) return activeId;
    return createConversation();
  };

  const runAssistantReply = async (convId: string, history: ChatMessage[]) => {
    const assistantId = nanoid();
    addMessage(convId, {
      id: assistantId,
      role: "assistant",
      content: "",
      createdAt: Date.now(),
    });
    setIsStreaming(true);
    const controller = new AbortController();
    abortRef.current = controller;

    let acc = "";
    try {
      await streamChat({
        messages: history,
        signal: controller.signal,
        onToken: (t) => {
          acc += t;
          updateMessage(convId, assistantId, { content: acc });
        },
      });
      if (!acc.trim()) {
        updateMessage(convId, assistantId, {
          content: "I didn't get a response back — please try again.",
          isError: true,
        });
      }
    } catch (err) {
      if ((err as Error).name === "AbortError") {
        updateMessage(convId, assistantId, {
          content: acc || "Generation stopped.",
        });
      } else {
        const msg = (err as Error).message || "Something went wrong.";
        updateMessage(convId, assistantId, { content: msg, isError: true });
        toast.error(msg);
      }
    } finally {
      setIsStreaming(false);
      abortRef.current = null;
    }
  };

  const handleSend = async (text: string, attachments: Attachment[]) => {
    const convId = ensureConversation();
    const userMsg: ChatMessage = {
      id: nanoid(),
      role: "user",
      content: text,
      createdAt: Date.now(),
      attachments,
    };
    addMessage(convId, userMsg);
    setPrefill("");
    const history = [...(conversations.find((c) => c.id === convId)?.messages ?? []), userMsg];
    await runAssistantReply(convId, history);
  };

  const handleStop = () => {
    abortRef.current?.abort();
  };

  const handleRegenerate = async () => {
    if (!conversation) return;
    const convId = conversation.id;
    const msgs = conversation.messages;
    const last = msgs[msgs.length - 1];
    if (!last || last.role !== "assistant") return;
    const historyForRetry = msgs.slice(0, -1); // everything up to but not including the last assistant reply
    deleteLastAssistantMessage(convId);
    await runAssistantReply(convId, historyForRetry);
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const mod = e.metaKey || e.ctrlKey;
      if (mod && e.key.toLowerCase() === "k") {
        e.preventDefault();
        createConversation();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [createConversation]);

  const messages = conversation?.messages ?? [];

  return (
    <div className="flex h-full flex-1 flex-col overflow-hidden">
      <header className="glass-strong flex items-center gap-3 border-b border-white/5 px-4 py-3">
        <button onClick={onOpenSidebar} className="rounded-lg p-1.5 hover:bg-white/10 md:hidden" aria-label="Open sidebar">
          <Menu size={20} />
        </button>
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-pixel-grad">
            <Sparkles size={14} className="text-space-950" />
          </span>
          <span className="truncate font-display text-sm font-medium text-white/90">
            {conversation?.title ?? "New chat"}
          </span>
        </div>
        <span className="ml-auto hidden text-[11px] text-white/25 sm:inline">
          ⌘K new chat
        </span>
      </header>

      <div ref={scrollRef} onScroll={handleScroll} className="flex-1 overflow-y-auto py-4">
        {messages.length === 0 ? (
          <EmptyState onPick={(p) => setPrefill(p)} />
        ) : (
          <AnimatePresence initial={false}>
            {messages.map((m, i) => (
              <MessageBubble
                key={m.id}
                message={m}
                isLast={i === messages.length - 1 && m.role === "assistant"}
                onRegenerate={!isStreaming ? handleRegenerate : undefined}
              />
            ))}
          </AnimatePresence>
        )}
        {isStreaming && messages[messages.length - 1]?.content === "" && (
          <div className="mx-auto flex w-full max-w-3xl gap-3 px-4 sm:px-6">
            <TypingIndicator />
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <MessageInput onSend={handleSend} onStop={handleStop} isStreaming={isStreaming} prefill={prefill} />
    </div>
  );
}
