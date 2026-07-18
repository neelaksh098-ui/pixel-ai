export type Role = "user" | "assistant" | "system";

export interface Attachment {
  id: string;
  name: string;
  type: string; // mime type
  size: number;
  dataUrl?: string; // base64 preview / payload for images
}

export interface ChatMessage {
  id: string;
  role: Role;
  content: string;
  createdAt: number;
  attachments?: Attachment[];
  isError?: boolean;
}

export interface Conversation {
  id: string;
  title: string;
  createdAt: number;
  updatedAt: number;
  messages: ChatMessage[];
  pinned?: boolean;
}

export type ThemeMode = "dark" | "light" | "system";

export interface PixelSettings {
  theme: ThemeMode;
  ttsEnabled: boolean;
  fontSize: "sm" | "md" | "lg";
  soundEffects: boolean;
}
