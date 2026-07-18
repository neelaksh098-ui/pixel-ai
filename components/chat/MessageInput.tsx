"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Square, Paperclip, Mic, X, FileText } from "lucide-react";
import { toast } from "sonner";
import { nanoid } from "nanoid";
import { Attachment } from "@/lib/types";
import { readFileAsDataUrl } from "@/lib/utils";

interface Props {
  onSend: (text: string, attachments: Attachment[]) => void;
  onStop: () => void;
  isStreaming: boolean;
  prefill?: string;
}

// Minimal ambient typing for the SpeechRecognition API (not in default TS lib)
type SpeechRecognitionLike = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  onresult: ((event: any) => void) | null;
  onerror: ((event: any) => void) | null;
  onend: (() => void) | null;
};

export default function MessageInput({ onSend, onStop, isStreaming, prefill }: Props) {
  const [text, setText] = useState("");
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [dragging, setDragging] = useState(false);
  const [listening, setListening] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  useEffect(() => {
    if (prefill) setText(prefill);
  }, [prefill]);

  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = Math.min(ta.scrollHeight, 200) + "px";
  }, [text]);

  const handleSend = () => {
    if (!text.trim() && attachments.length === 0) return;
    if (isStreaming) return;
    onSend(text.trim(), attachments);
    setText("");
    setAttachments([]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
    // Cmd/Ctrl+K handled globally in ChatWindow for new chat
  };

  const handleFiles = async (files: FileList | File[]) => {
    const list = Array.from(files).slice(0, 5);
    const next: Attachment[] = [];
    for (const file of list) {
      if (file.size > 8 * 1024 * 1024) {
        toast.error(`${file.name} is over 8MB — skipped`);
        continue;
      }
      const isImage = file.type.startsWith("image/");
      const dataUrl = isImage ? await readFileAsDataUrl(file) : undefined;
      next.push({
        id: nanoid(),
        name: file.name,
        type: file.type || "application/octet-stream",
        size: file.size,
        dataUrl,
      });
    }
    setAttachments((prev) => [...prev, ...next]);
  };

  const toggleVoice = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast.error("Voice input isn't supported in this browser");
      return;
    }
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }
    const recognition: SpeechRecognitionLike = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";
    recognition.onresult = (event) => {
      let transcript = "";
      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      setText(transcript);
    };
    recognition.onerror = () => {
      setListening(false);
      toast.error("Voice input stopped unexpectedly");
    };
    recognition.onend = () => setListening(false);
    recognition.start();
    recognitionRef.current = recognition;
    setListening(true);
  };

  return (
    <div
      className="mx-auto w-full max-w-3xl px-4 pb-4 sm:px-6"
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        if (e.dataTransfer.files.length) handleFiles(e.dataTransfer.files);
      }}
    >
      <AnimatePresence>
        {attachments.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-2 flex flex-wrap gap-2 overflow-hidden"
          >
            {attachments.map((att) => (
              <div key={att.id} className="glass flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs">
                {att.type.startsWith("image/") && att.dataUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={att.dataUrl} alt={att.name} className="h-6 w-6 rounded object-cover" />
                ) : (
                  <FileText size={14} />
                )}
                <span className="max-w-[120px] truncate">{att.name}</span>
                <button
                  onClick={() => setAttachments((prev) => prev.filter((a) => a.id !== att.id))}
                  aria-label={`Remove ${att.name}`}
                >
                  <X size={12} className="text-white/40 hover:text-white/80" />
                </button>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className={`glass-strong flex items-end gap-2 rounded-2xl p-2 transition ${
          dragging ? "ring-2 ring-aurora-violet" : ""
        }`}
      >
        <label className="cursor-pointer rounded-xl p-2.5 text-white/50 transition hover:bg-white/10 hover:text-white" data-cursor-active>
          <Paperclip size={18} />
          <input
            type="file"
            multiple
            className="hidden"
            onChange={(e) => e.target.files && handleFiles(e.target.files)}
          />
        </label>

        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
          placeholder="Message Pixel… (Shift+Enter for a new line)"
          className="max-h-[200px] flex-1 resize-none bg-transparent py-2.5 text-sm text-white/90 placeholder-white/30 outline-none"
        />

        <button
          onClick={toggleVoice}
          className={`rounded-xl p-2.5 transition hover:bg-white/10 ${
            listening ? "text-aurora-magenta" : "text-white/50 hover:text-white"
          }`}
          aria-label="Voice input"
          data-cursor-active
        >
          <Mic size={18} className={listening ? "animate-pulse" : ""} />
        </button>

        {isStreaming ? (
          <button
            onClick={onStop}
            className="rounded-xl bg-white/10 p-2.5 text-white transition hover:bg-white/20"
            aria-label="Stop generating"
            data-cursor-active
          >
            <Square size={16} />
          </button>
        ) : (
          <button
            onClick={handleSend}
            disabled={!text.trim() && attachments.length === 0}
            className="rounded-xl bg-pixel-grad p-2.5 text-space-950 transition disabled:opacity-30"
            aria-label="Send message"
            data-cursor-active
          >
            <Send size={16} />
          </button>
        )}
      </div>
      <p className="mt-2 text-center text-[11px] text-white/25">
        Pixel can make mistakes. Verify important information.
      </p>
    </div>
  );
}
