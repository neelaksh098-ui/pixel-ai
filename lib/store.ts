import { create } from "zustand";
import { persist } from "zustand/middleware";
import { nanoid } from "nanoid";
import { ChatMessage, Conversation, PixelSettings } from "./types";

interface PixelState {
  conversations: Conversation[];
  activeId: string | null;
  settings: PixelSettings;

  createConversation: () => string;
  deleteConversation: (id: string) => void;
  renameConversation: (id: string, title: string) => void;
  setActive: (id: string) => void;
  addMessage: (conversationId: string, message: ChatMessage) => void;
  updateMessage: (
    conversationId: string,
    messageId: string,
    partial: Partial<ChatMessage>
  ) => void;
  deleteLastAssistantMessage: (conversationId: string) => void;
  updateSettings: (partial: Partial<PixelSettings>) => void;
  importConversation: (conversation: Conversation) => void;
}

const defaultSettings: PixelSettings = {
  theme: "dark",
  ttsEnabled: false,
  fontSize: "md",
  soundEffects: true,
};

export const usePixelStore = create<PixelState>()(
  persist(
    (set, get) => ({
      conversations: [],
      activeId: null,
      settings: defaultSettings,

      createConversation: () => {
        const id = nanoid();
        const convo: Conversation = {
          id,
          title: "New chat",
          createdAt: Date.now(),
          updatedAt: Date.now(),
          messages: [],
        };
        set((s) => ({
          conversations: [convo, ...s.conversations],
          activeId: id,
        }));
        return id;
      },

      deleteConversation: (id) => {
        set((s) => {
          const remaining = s.conversations.filter((c) => c.id !== id);
          const activeId =
            s.activeId === id ? remaining[0]?.id ?? null : s.activeId;
          return { conversations: remaining, activeId };
        });
      },

      renameConversation: (id, title) => {
        set((s) => ({
          conversations: s.conversations.map((c) =>
            c.id === id ? { ...c, title, updatedAt: Date.now() } : c
          ),
        }));
      },

      setActive: (id) => set({ activeId: id }),

      addMessage: (conversationId, message) => {
        set((s) => ({
          conversations: s.conversations.map((c) => {
            if (c.id !== conversationId) return c;
            const isFirstUserMsg =
              c.messages.length === 0 && message.role === "user";
            return {
              ...c,
              messages: [...c.messages, message],
              updatedAt: Date.now(),
              title: isFirstUserMsg
                ? message.content.slice(0, 48) || "New chat"
                : c.title,
            };
          }),
        }));
      },

      updateMessage: (conversationId, messageId, partial) => {
        set((s) => ({
          conversations: s.conversations.map((c) =>
            c.id === conversationId
              ? {
                  ...c,
                  messages: c.messages.map((m) =>
                    m.id === messageId ? { ...m, ...partial } : m
                  ),
                }
              : c
          ),
        }));
      },

      deleteLastAssistantMessage: (conversationId) => {
        set((s) => ({
          conversations: s.conversations.map((c) => {
            if (c.id !== conversationId) return c;
            const msgs = [...c.messages];
            for (let i = msgs.length - 1; i >= 0; i--) {
              if (msgs[i].role === "assistant") {
                msgs.splice(i, 1);
                break;
              }
            }
            return { ...c, messages: msgs };
          }),
        }));
      },

      updateSettings: (partial) =>
        set((s) => ({ settings: { ...s.settings, ...partial } })),

      importConversation: (conversation) => {
        set((s) => ({
          conversations: [conversation, ...s.conversations],
          activeId: conversation.id,
        }));
      },
    }),
    {
      name: "pixel-store",
    }
  )
);
