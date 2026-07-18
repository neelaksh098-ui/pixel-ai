# Pixel — Your Intelligent AI Assistant

Created by **Neelaksh Naithani**.

A premium, animated AI assistant web app: a full marketing landing page plus a
ChatGPT-quality chat interface, built with Next.js 14, TypeScript, Tailwind
CSS, and Framer Motion, backed by a secure server-side API proxy.

---

## 1. What's included

**Landing page** (`app/page.tsx`)
- Aurora animated background, floating glowing blobs, ambient particles
- Custom cursor "companion" orb (the Pixel signature element)
- Hero, feature cards, testimonials, pricing, FAQ accordion, footer
- Scroll-reveal and hover micro-interactions throughout (Framer Motion)

**Chat interface** (`app/chat/page.tsx`)
- Collapsible sidebar: new chat, rename, delete, search, export/import (JSON)
- Streaming responses with stop / regenerate
- Markdown rendering: GFM tables, syntax-highlighted code with copy button,
  KaTeX math, Mermaid diagrams
- Drag-and-drop file & image upload, voice input (Web Speech API), and
  text-to-speech playback on assistant replies
- Settings modal (theme, text size, sound effects), toasts, loading
  skeletons, and empty/error states
- Fully responsive, keyboard shortcut (⌘/Ctrl + K → new chat)

**Backend** (`app/api/chat/route.ts`)
- Validates every request with `zod`
- Rate-limits by IP (in-memory sliding window; see note below for
  multi-instance production)
- Calls the Groq API server-side and streams the response back —
  your API key is **never** sent to the browser

---

## 2. Prerequisites

- Node.js 18.18+ (Node 20 LTS recommended)
- A Groq API key from https://console.groq.com/keys

## 3. Install

```bash
cd pixel-ai
npm install
```

## 4. Configure environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```
GROQ_API_KEY=gsk_your-real-key
PIXEL_MODEL=llama-3.3-70b-versatile
PIXEL_RATE_LIMIT_PER_MINUTE=20
```

`.env.local` is already git-ignored — it will never be committed.

## 5. Run locally

```bash
npm run dev
```

Visit http://localhost:3000 for the landing page, and
http://localhost:3000/chat for the assistant.

## 6. Build for production

```bash
npm run build
npm run start
```

---

## 7. Deploy to Vercel

**Option A — Vercel dashboard**
1. Push this project to a GitHub/GitLab/Bitbucket repo.
2. Go to https://vercel.com/new and import the repo.
3. In the project's **Settings → Environment Variables**, add:
   - `GROQ_API_KEY`
   - `PIXEL_MODEL` (optional, defaults to `llama-3.3-70b-versatile`)
   - `PIXEL_RATE_LIMIT_PER_MINUTE` (optional, defaults to `20`)
4. Deploy. Vercel auto-detects Next.js — no extra config needed.

**Option B — Vercel CLI**
```bash
npm install -g vercel
vercel login
vercel            # first deploy, follow prompts
vercel env add GROQ_API_KEY
vercel --prod
```

---

## 8. Production notes & swaps you may want to make

- **Rate limiting at scale**: the built-in limiter in `lib/rateLimiter.ts` is
  in-memory, which is fine for a single serverless instance but won't share
  state across multiple concurrent instances/regions. For real production
  traffic, swap it for `@upstash/ratelimit` (Redis-backed) — the interface
  (`checkRateLimit(key, limit)`) is designed to be a drop-in swap.
- **Auth**: there's no login/auth system yet. The sidebar shows a static
  "Neelaksh · Free plan" profile as a placeholder. Wire up NextAuth.js or
  Clerk if you need real accounts, then gate `/api/chat` on the session.
  the profile.
- **Persistence**: chat history is stored in the browser via
  `localStorage` (through `zustand/persist` in `lib/store.ts`). For
  cross-device sync, add a database (Postgres/Supabase) and swap the store's
  persistence layer for API calls.
- **Model provider**: the proxy is written for Groq's OpenAI-compatible
  chat completions API. To use a different provider, only
  `app/api/chat/route.ts` needs to change — the frontend just expects a
  stream of plain-text tokens back.
- **Voice/TTS browser support**: voice input uses the Web Speech API
  (`SpeechRecognition`), which has full support in Chrome/Edge and partial
  support elsewhere (e.g. Safari needs a permission prompt, Firefox doesn't
  support it yet). Text-to-speech uses `speechSynthesis`, which is broadly
  supported.

## 9. Project structure

```
pixel-ai/
├── app/
│   ├── page.tsx              # Landing page
│   ├── layout.tsx             # Root layout, fonts, toaster
│   ├── globals.css
│   ├── error.tsx / loading.tsx / not-found.tsx
│   ├── chat/page.tsx          # Chat app shell
│   └── api/chat/route.ts      # Secure backend proxy
├── components/
│   ├── landing/                # Hero, Features, Pricing, FAQ, etc.
│   ├── chat/                   # Sidebar, ChatWindow, MessageBubble, etc.
│   └── ui/                     # Button, Skeleton, EmptyState
├── lib/
│   ├── store.ts                # zustand store (conversations, settings)
│   ├── api.ts                  # client-side streaming fetch wrapper
│   ├── rateLimiter.ts
│   ├── types.ts
│   └── utils.ts
├── tailwind.config.ts
├── next.config.js
└── .env.example
```

---

## 10. License

This project was generated for Neelaksh Naithani. Use and modify freely.
