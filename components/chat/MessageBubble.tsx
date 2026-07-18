"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Copy, Check, Volume2, Square, RotateCcw, Sparkles, User, FileText } from "lucide-react";
import { toast } from "sonner";
import { ChatMessage } from "@/lib/types";
import { formatTime } from "@/lib/utils";
import MarkdownRenderer from "./MarkdownRenderer";

interface Props {
  message: ChatMessage;
  onRegenerate?: () => void;
  isLast?: boolean;
}

export default function MessageBubble({ message, onRegenerate, isLast }: Props) {
  const [copied, setCopied] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const isUser = message.role === "user";

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    toast.success("Message copied");
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSpeak = () => {
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(message.content);
    utterance.onend = () => setSpeaking(false);
    utterance.rate = 1;
    window.speechSynthesis.speak(utterance);
    setSpeaking(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={`mx-auto flex w-full max-w-3xl gap-3 px-4 py-3 sm:px-6 ${isUser ? "flex-row-reverse" : ""}`}
    >
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
          isUser ? "bg-white/10" : "bg-pixel-grad shadow-glow"
        }`}
      >
        {isUser ? <User size={15} /> : <Sparkles size={15} className="text-space-950" />}
      </div>

      <div className={`min-w-0 flex-1 ${isUser ? "flex flex-col items-end" : ""}`}>
        <div
          className={`inline-block max-w-full rounded-2xl px-4 py-2.5 ${
            isUser ? "bg-white/10 text-white/95" : "glass"
          } ${message.isError ? "border border-red-500/30 bg-red-500/10" : ""}`}
        >
          {message.attachments && message.attachments.length > 0 && (
            <div className="mb-2 flex flex-wrap gap-2">
              {message.attachments.map((att) =>
                att.type.startsWith("image/") && att.dataUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={att.id}
                    src={att.dataUrl}
                    alt={att.name}
                    className="h-24 w-24 rounded-lg object-cover"
                  />
                ) : (
                  <div
                    key={att.id}
                    className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2 text-xs text-white/60"
                  >
                    <FileText size={14} />
                    {att.name}
                  </div>
                )
              )}
            </div>
          )}

          {isUser ? (
            <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
          ) : (
            <MarkdownRenderer content={message.content || "…"} />
          )}
        </div>

        <div className={`mt-1.5 flex items-center gap-3 px-1 text-[11px] text-white/30 ${isUser ? "flex-row-reverse" : ""}`}>
          <span>{formatTime(message.createdAt)}</span>
          <button onClick={handleCopy} className="flex items-center gap-1 hover:text-white/60" aria-label="Copy message">
            {copied ? <Check size={12} /> : <Copy size={12} />}
          </button>
          {!isUser && message.content && (
            <button onClick={handleSpeak} className="flex items-center gap-1 hover:text-white/60" aria-label="Read aloud">
              {speaking ? <Square size={12} /> : <Volume2 size={12} />}
            </button>
          )}
          {!isUser && isLast && onRegenerate && (
            <button onClick={onRegenerate} className="flex items-center gap-1 hover:text-white/60" aria-label="Regenerate response">
              <RotateCcw size={12} />
              Regenerate
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
