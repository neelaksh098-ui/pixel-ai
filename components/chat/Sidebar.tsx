"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Search,
  Trash2,
  Pencil,
  Check,
  X,
  Download,
  Upload,
  Settings,
  Sparkles,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { toast } from "sonner";
import { usePixelStore } from "@/lib/store";
import { formatDate, downloadJson, truncate } from "@/lib/utils";
import { Conversation } from "@/lib/types";

interface Props {
  collapsed: boolean;
  onToggleCollapsed: () => void;
  onOpenSettings: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export default function Sidebar({
  collapsed,
  onToggleCollapsed,
  onOpenSettings,
  mobileOpen,
  onCloseMobile,
}: Props) {
  const {
    conversations,
    activeId,
    createConversation,
    deleteConversation,
    renameConversation,
    setActive,
    importConversation,
  } = usePixelStore();

  const [query, setQuery] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (!query.trim()) return conversations;
    const q = query.toLowerCase();
    return conversations.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.messages.some((m) => m.content.toLowerCase().includes(q))
    );
  }, [conversations, query]);

  const handleNewChat = () => {
    createConversation();
    onCloseMobile();
  };

  const startRename = (c: Conversation) => {
    setEditingId(c.id);
    setEditValue(c.title);
  };

  const commitRename = () => {
    if (editingId && editValue.trim()) {
      renameConversation(editingId, editValue.trim());
    }
    setEditingId(null);
  };

  const handleExport = (c: Conversation) => {
    downloadJson(`pixel-chat-${c.id}.json`, c);
    toast.success("Chat exported");
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result as string) as Conversation;
        if (!parsed.messages || !Array.isArray(parsed.messages)) {
          throw new Error("Invalid file");
        }
        importConversation({ ...parsed, id: `${parsed.id}-${Date.now()}` });
        toast.success("Chat imported");
      } catch {
        toast.error("Couldn't import that file");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const grouped = useMemo(() => {
    const groups: Record<string, Conversation[]> = {};
    for (const c of filtered) {
      const label = formatDate(c.updatedAt);
      groups[label] = groups[label] || [];
      groups[label].push(c);
    }
    return groups;
  }, [filtered]);

  const content = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 p-3">
        {!collapsed && (
          <div className="flex flex-1 items-center gap-2 px-1">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-pixel-grad">
              <Sparkles size={14} className="text-space-950" />
            </span>
            <span className="font-display text-sm font-semibold">Pixel</span>
          </div>
        )}
        <button
          onClick={onToggleCollapsed}
          className="hidden rounded-lg p-2 text-white/50 hover:bg-white/10 hover:text-white md:block"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}
        </button>
        <button
          onClick={onCloseMobile}
          className="rounded-lg p-2 text-white/50 hover:bg-white/10 md:hidden"
          aria-label="Close sidebar"
        >
          <X size={17} />
        </button>
      </div>

      <div className="px-3">
        <button
          onClick={handleNewChat}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-white/5 px-3 py-2.5 text-sm font-medium text-white/90 ring-1 ring-white/10 transition hover:bg-white/10"
          data-cursor-active
        >
          <Plus size={16} />
          {!collapsed && "New chat"}
        </button>
      </div>

      {!collapsed && (
        <div className="px-3 pt-3">
          <div className="glass flex items-center gap-2 rounded-xl px-3 py-2">
            <Search size={14} className="text-white/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search chats…"
              className="w-full bg-transparent text-xs text-white/80 placeholder-white/30 outline-none"
            />
          </div>
        </div>
      )}

      <div className="mt-2 flex-1 overflow-y-auto px-2 pb-2">
        {!collapsed &&
          Object.entries(grouped).map(([label, convos]) => (
            <div key={label} className="mb-3">
              <div className="px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-white/30">
                {label}
              </div>
              {convos.map((c) => (
                <div
                  key={c.id}
                  onClick={() => {
                    setActive(c.id);
                    onCloseMobile();
                  }}
                  className={`group relative flex cursor-pointer items-center gap-2 rounded-xl px-3 py-2.5 text-sm transition ${
                    activeId === c.id ? "bg-white/10 text-white" : "text-white/60 hover:bg-white/5"
                  }`}
                >
                  {editingId === c.id ? (
                    <div className="flex flex-1 items-center gap-1" onClick={(e) => e.stopPropagation()}>
                      <input
                        autoFocus
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && commitRename()}
                        className="w-full rounded-md bg-white/10 px-2 py-1 text-xs outline-none"
                      />
                      <button onClick={commitRename} aria-label="Confirm rename">
                        <Check size={14} className="text-aurora-cyan" />
                      </button>
                      <button onClick={() => setEditingId(null)} aria-label="Cancel rename">
                        <X size={14} className="text-white/40" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <span className="flex-1 truncate">{truncate(c.title, 28)}</span>
                      <div
                        className="hidden items-center gap-1 group-hover:flex"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button onClick={() => handleExport(c)} aria-label="Export chat" title="Export">
                          <Download size={13} className="text-white/40 hover:text-white/80" />
                        </button>
                        <button onClick={() => startRename(c)} aria-label="Rename chat" title="Rename">
                          <Pencil size={13} className="text-white/40 hover:text-white/80" />
                        </button>
                        {confirmDeleteId === c.id ? (
                          <button
                            onClick={() => {
                              deleteConversation(c.id);
                              setConfirmDeleteId(null);
                              toast.success("Chat deleted");
                            }}
                            aria-label="Confirm delete"
                            title="Click to confirm"
                          >
                            <Check size={13} className="text-red-400" />
                          </button>
                        ) : (
                          <button
                            onClick={() => setConfirmDeleteId(c.id)}
                            aria-label="Delete chat"
                            title="Delete"
                          >
                            <Trash2 size={13} className="text-white/40 hover:text-red-400" />
                          </button>
                        )}
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          ))}

        {!collapsed && filtered.length === 0 && (
          <p className="px-3 py-6 text-center text-xs text-white/30">
            {conversations.length === 0 ? "No chats yet" : "No matches found"}
          </p>
        )}
      </div>

      <div className="border-t border-white/10 p-3">
        {!collapsed && (
          <label className="mb-1 flex w-full cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-xs text-white/50 transition hover:bg-white/5 hover:text-white/80">
            <Upload size={14} />
            Import chat
            <input type="file" accept="application/json" className="hidden" onChange={handleImport} />
          </label>
        )}
        <button
          onClick={onOpenSettings}
          className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-white/60 transition hover:bg-white/5 hover:text-white/90"
          data-cursor-active
        >
          <Settings size={16} />
          {!collapsed && "Settings"}
        </button>
        {!collapsed && (
          <div className="mt-2 flex items-center gap-2 px-3 py-1">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-pixel-grad text-xs font-semibold text-space-950">
              N
            </div>
            <div className="text-xs">
              <div className="font-medium text-white/80">Neelaksh</div>
              <div className="text-white/35">Free plan</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop */}
      <motion.aside
        animate={{ width: collapsed ? 72 : 280 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="glass-strong hidden shrink-0 border-r border-white/5 md:block"
      >
        {content}
      </motion.aside>

      {/* Mobile */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="fixed inset-0 z-40 bg-black/60 md:hidden"
            />
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="glass-strong fixed inset-y-0 left-0 z-50 w-[280px] md:hidden"
            >
              {content}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
