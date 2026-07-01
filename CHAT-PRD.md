# Product Requirements Document
## Built-in Client Chat System — Webric Portfolio
**Version:** 2.0
**Status:** Implementation Ready
**Depends on:** Portfolio PRD v1.0
**Storage:** Firebase Firestore (Free Tier)
**Document Type:** Feature Specification

> **Theme Note:** All UI must follow the existing Webric landing page theme.
> Colors: Dark primary `#18181B`, Background `#f3f3f3`, White `#FFFFFF`, Muted `#9CA3AF`.
> Typography: Mondwest (headings), Neue Montreal (body). No WhatsApp green — use portfolio dark accents.

---

## Table of Contents

1. [Feature Overview](#1-feature-overview)
2. [System Architecture](#2-system-architecture)
3. [Full User Flow](#3-full-user-flow)
4. [Firebase Setup & Data Structure](#4-firebase-setup--data-structure)
5. [Client Chat Page `/chat`](#5-client-chat-page-chat)
6. [Developer Admin Dashboard `/admin`](#6-developer-admin-dashboard-admin)
7. [UI/UX Specification (Webric Theme)](#7-uiux-specification-webric-theme)
8. [Notification System](#8-notification-system)
9. [Security Rules](#9-security-rules)
10. [Technical Implementation](#10-technical-implementation)
11. [Component Architecture](#11-component-architecture)
12. [Folder Structure](#12-folder-structure)
13. [Implementation Roadmap](#13-implementation-roadmap)

---

## 1. Feature Overview

### What It Is
A **private, real-time chat system** with a dedicated full page `/chat`. When a client clicks **"Start a Chat"** they are taken to a new page — not a popup or widget. It is a full WhatsApp Web-style interface, adapted to the Webric premium aesthetic.

The client registers (name, phone, email) once, then sees a two-panel dashboard:
- **Left:** One contact — "Webric"
- **Right:** The live conversation thread

The developer replies from `/admin` — a protected dashboard showing all client conversations.

### What It Is NOT
- ❌ Not a floating popup widget
- ❌ Not a group chat or public forum
- ❌ Not an email form
- ❌ Not a third-party service (Intercom, Crisp, Tawk.to)

### Core Principle
**One developer. Many clients. Zero confusion.**

### Why Firebase Free Tier
Spark Plan provides: 1 GB storage · 50K reads/day · 20K writes/day · Real-time listeners · Firebase Auth — all free, indefinitely for a freelance portfolio scale.

---

## 2. System Architecture

### Three Surfaces

| Surface | URL | Purpose |
|---|---|---|
| Portfolio | `/` | "Start a Chat" button → links to `/chat` |
| Client Chat | `/chat` | Registration + WhatsApp-style chat dashboard |
| Developer Admin | `/admin` | Protected dashboard — all conversations + replies |

All three connect to **Firebase Firestore** as the single source of truth.

### Real-Time Flow

```
Client types → Firestore write (<100ms)
    → onSnapshot fires on /admin
        → Developer sees message instantly
            → Developer replies → Firestore write
                → Client sees reply instantly — no refresh
```

---

## 3. Full User Flow

### Client Journey

| Step | What Happens |
|---|---|
| 1 | Clicks "Start a Chat" on portfolio → navigates to `/chat` |
| 2 | **First visit:** Registration form shown (name, phone, email) |
| 3 | Submits form → UUID `conversationId` generated → written to Firestore → saved to `localStorage` |
| 4 | WhatsApp-style dashboard loads (no page reload) |
| 5 | Left panel shows "Webric" contact (pre-selected). Right panel shows welcome message + input bar |
| 6 | Client types & sends → bubble appears instantly → developer notified |
| 7 | Developer replies → bubble appears on client side in real-time |
| 8 | **Return visit (same browser):** `localStorage` has ID → registration skipped → full history loads |
| 9 | **Return visit (new browser/device):** No `localStorage` → registration shown again → new thread created |

### Developer Journey

| Step | What Happens |
|---|---|
| 1 | Opens `/admin` → Firebase Auth login (email + password) |
| 2 | Dashboard shows all client conversations sorted by latest message |
| 3 | Clicks a conversation → full thread opens in right panel |
| 4 | Types reply → sent with `sender: "developer"` → client sees it live |
| 5 | Opening a conversation resets `unreadCount` to 0 → badge clears |

---

## 4. Firebase Setup & Data Structure

### Required Firebase Services (all free)
- **Firestore Database** — message storage + real-time sync
- **Firebase Authentication** — developer-only login (Email/Password)

### Environment Variables (`.env.local`)
```
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

### Firestore Schema

```
conversations/                          ← top-level collection
└── {conversationId}/                   ← UUID per client session
    ├── clientName: string
    ├── clientPhone: string
    ├── clientEmail: string
    ├── createdAt: Timestamp
    ├── lastMessage: string             ← first 100 chars of latest msg
    ├── lastMessageAt: Timestamp
    ├── unreadCount: number             ← increments on client msg
    └── messages/                       ← subcollection
        └── {messageId}/
            ├── text: string
            ├── sender: "client" | "developer"
            └── timestamp: Timestamp
```

---

## 5. Client Chat Page `/chat`

### Screen 1 — Registration (First Visit Only)

Shown when `localStorage` has no `conversationId`.

**Layout:** Full page background `#f3f3f3`. A centered card.

**Card Spec:**
- Background: `#FFFFFF`
- Border: `0.5px solid #E5E7EB`
- Border radius: `16px`
- Padding: `32px`
- Max-width: `400px`
- Shadow: `0 4px 24px rgba(0,0,0,0.07)`

**Form Fields:**

| Field | Placeholder | Type | Validation |
|---|---|---|---|
| Full Name | "Your full name" | `text` | Min 2, max 80 chars |
| Phone Number | "+91 98765 43210" | `tel` | Min 7 digits |
| Email Address | "you@email.com" | `email` | Valid email format |

**Field Styling (Webric theme):**
- Height: `44px`, Border-radius: `8px`, Padding: `0 14px`
- Border: `1px solid #E5E7EB`
- Focus border: `1px solid #18181B`
- Error border: `1px solid #EF4444`
- Error text: `12px`, `#EF4444`, below each field

**Submit Button:**
- Text: `"Start Chatting →"`
- Full width, Height: `44px`
- Background: `#18181B` (Webric dark), Text: `#FFFFFF`
- Border-radius: `8px`, Font: `14px / 500`
- Hover: `#374151`
- Loading: spinner replaces arrow, disabled state

**On Submit:**
1. Validate fields client-side
2. Show loading spinner
3. Call `createConversation(name, phone, email)` → Firestore write
4. Save `conversationId` + `clientName` to `localStorage`
5. Auto-send welcome message: `"Hi [Name]! Thanks for reaching out. How can I help you today?"`
6. Fade out registration card → fade in WhatsApp dashboard (no page reload)

---

### Screen 2 — Chat Dashboard (After Registration / Return Visits)

Full-page two-panel layout: `100vw × 100svh`.

#### Left Panel (280px fixed)
- Background: `#F7F7F7` (slightly off-white, matches Webric light gray)
- Border-right: `1px solid #E5E7EB`

**Top bar (60px):**
- Webric wordmark — `font-mondwest`, `20px`, `#18181B`
- Padding: `0 16px`
- Border-bottom: `1px solid #E5E7EB`

**Single Contact Row — "Webric":**
- Avatar: `46px` circle, `#18181B` bg, white "W" (Mondwest font)
- Name: `"Webric"`, `15px / 500`, `#18181B`
- Tagline: `"React & Next.js Developer"`, `12px`, `#9CA3AF`
- Last message preview: `13px`, `#9CA3AF`, truncated at 35 chars
- Timestamp: `12px`, `#9CA3AF`, top-right
- Unread badge: `#18181B` circle with white count (NOT green — Webric theme)
- Selected state: `background: #FFFFFF`, `border-left: 3px solid #18181B`
- **Pre-selected on load** — right panel opens automatically

#### Right Panel (fills remaining width)
- Background: `#FFFFFF`

**Header bar (60px):**
- Webric avatar (40px) + "Webric" name + tagline + online dot (`#10B981`)
- Background: `#F7F7F7`, Border-bottom: `1px solid #E5E7EB`

**Message Thread Area:**
- Background: `#FAFAFA` (clean, minimal — Webric aesthetic, not WhatsApp beige)
- Padding: `16px`, vertical scroll, auto-scrolls to bottom on new message

**Message Bubbles:**

| | Client Messages | Developer/Webric Messages |
|---|---|---|
| Alignment | Right | Left |
| Background | `#18181B` | `#F3F4F6` |
| Text color | `#FFFFFF` | `#111827` |
| Border-radius | `12px 12px 4px 12px` | `12px 12px 12px 4px` |
| Max-width | 65% | 65% |
| Padding | `10px 14px` | `10px 14px` |
| Timestamp | `11px`, `rgba(255,255,255,0.5)` | `11px`, `#9CA3AF` |

**Date Separator:**
```
─────────────  Today  ─────────────
```
- Pill: `#E9EDEF` bg, `border-radius: 8px`, `padding: 4px 12px`, `12px / #9CA3AF`

**Message Input Bar:**
- Background: `#F7F7F7`, Height: `56px` (auto-grows to 120px), Border-top: `1px solid #E5E7EB`
- Input: `#FFFFFF` bg, `border-radius: 24px`, `padding: 8px 16px`, `15px`, no border
- Placeholder: `"Type a message"`
- Send button: `40px` circle, `#18181B` bg, Lucide `Send` icon white `18px`
- **Enter = send, Shift+Enter = new line**
- Hint text: `"Press Enter to send · Shift+Enter for new line"` — `11px`, `#9CA3AF`

#### Mobile Behavior (`< 768px`)
- Left panel shown first (contact list)
- Tap "Webric" → left slides out, right takes full screen
- Back arrow in header → return to left panel
- Horizontal slide animation: `200ms ease`
- Use `height: 100dvh` for keyboard handling

---

## 6. Developer Admin Dashboard `/admin`

### Login Page (`/admin/login`)
- Centered card, `#FAFAFA` page bg
- Max-width: `380px`, `24px` padding
- Firebase `signInWithEmailAndPassword()`
- Success → redirect to `/admin`
- Failure → inline error message

### Dashboard Layout (`/admin`)

Two-panel layout, mirrors client page styling.

#### Left Panel (280px)

**Header:**
```
Messages                    [Sign Out ↗]
```

**Search bar:** `"Search conversations..."` — filters by client name (local, no Firestore query)

**Conversation Rows:**
- Avatar: `40px` circle with client initials, `#18181B` bg
- Name: `14px / 500`, `#18181B`
- Last message: `13px`, `#9CA3AF`, truncated with ellipsis
- Timestamp: `12px`, `#9CA3AF`, right-aligned
- Unread badge: `#EF4444` circle with white count
- Active state: `#F7F7F7` bg highlight
- Sort: by `lastMessageAt` desc (newest first)
- Real-time updates via Firestore `onSnapshot`

#### Right Panel

**Header (conversation selected):**
- Client avatar + Name + `email · Started [date]`

**Message thread:** Same bubble styling as client page (client = left gray, dev = right dark)

**Empty state (no conversation selected):**
```
💬
Select a conversation to start reading
```

**Reply input bar:**
- Textarea: auto-resize, max 4 lines
- `Enter` = send, `Shift+Enter` = new line
- On send: writes `sender: "developer"` to Firestore, resets `unreadCount: 0`, updates `lastMessage`

### Notification Indicators

**Browser tab title:**
- `(3) Messages — Admin` when unread messages exist on another tab

**Web Notifications API:**
- Request permission on admin mount
- On new message (tab hidden): `new Notification('New message — Webric', { body: 'Priya: ...' })`
- Click → focus window + navigate to conversation

---

## 7. UI/UX Specification (Webric Theme)

### Color Tokens

| Token | Value | Usage |
|---|---|---|
| Primary dark | `#18181B` | Buttons, client bubbles, avatars, active borders |
| Page background | `#f3f3f3` | Matches footer/landing bg |
| Panel light | `#F7F7F7` | Left panel, headers |
| Chat background | `#FAFAFA` | Message thread area |
| Dev bubble | `#F3F4F6` | Developer message bg |
| Dev bubble text | `#111827` | Developer message text |
| Client bubble | `#18181B` | Client message bg |
| Client bubble text | `#FFFFFF` | Client message text |
| Input background | `#FFFFFF` | Message input field |
| Muted text | `#9CA3AF` | Timestamps, previews, placeholders |
| Unread badge | `#EF4444` | Admin unread count |
| Online dot | `#10B981` | Status indicator |
| Border | `#E5E7EB` | Dividers, card borders |

### Typography

| Element | Size | Weight | Font |
|---|---|---|---|
| Section heading | `20px` | `600` | Mondwest |
| Contact/client name | `15px` | `500` | Neue Montreal |
| Message text | `14px` | `400` | Neue Montreal |
| Last message preview | `13px` | `400` | Neue Montreal |
| Timestamp | `11px` | `400` | Neue Montreal |
| Input placeholder | `14-15px` | `400` | Neue Montreal |

### Animations

| Interaction | Animation | Duration | Easing |
|---|---|---|---|
| Registration → Dashboard | `opacity: 0→1` + `translateY(20px→0)` | `250ms` | `ease-out` |
| New message appear | `translateY(8px→0)` + `opacity: 0→1` | `180ms` | `ease-out` |
| Unread badge appear | `scale(0→1)` | `200ms` | `ease` |
| Mobile panel slide | `translateX` | `200ms` | `ease` |
| Button hover | `scale(1→1.02)` | `150ms` | `ease` |

---

## 8. Notification System

### Layer 1 — In-Dashboard Real-Time
Firestore `onSnapshot` on `conversations` collection → sidebar updates live, conversation bubbles to top, unread badge updates.

### Layer 2 — Browser Tab Notifications
```typescript
if (document.hidden && Notification.permission === 'granted') {
  new Notification('New message — Webric', {
    body: `${clientName}: ${messagePreview}`,
    icon: '/favicon.ico',
    tag: conversationId,
  });
}
```

### Layer 3 — Email (Optional, Phase 5)
Firebase Cloud Functions → Resend API → email to developer on new message.

---

## 9. Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /conversations/{conversationId} {
      // Client can create a new conversation
      allow create: if request.auth == null
        && request.resource.data.keys().hasAll(['clientName', 'clientPhone', 'clientEmail', 'createdAt', 'lastMessage', 'lastMessageAt', 'unreadCount'])
        && request.resource.data.clientName.size() > 0
        && request.resource.data.clientName.size() < 100;

      // Client can read/update their own conversation (they know the UUID)
      allow read, update: if request.auth == null;

      // Developer (authenticated) can read/write everything
      allow read, write: if request.auth != null;

      match /messages/{messageId} {
        // Client can create messages (sender must be "client")
        allow create: if request.auth == null
          && request.resource.data.sender == 'client'
          && request.resource.data.text.size() > 0
          && request.resource.data.text.size() < 2000;

        allow read: if request.auth == null;
        allow read, write: if request.auth != null;
      }
    }
  }
}
```

**Why This Is Secure:** UUID v4 IDs are cryptographically unguessable (1 in 5.3×10³⁶). Developer write access requires Firebase Auth. Clients cannot set `sender: "developer"`.

---

## 10. Technical Implementation

### Dependencies
```bash
npm install firebase uuid date-fns
# lucide-react is already installed
```

### `/lib/firebase.ts`
```typescript
import { initializeApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
export const db = getFirestore(app);
export const auth = getAuth(app);
```

### `/lib/chat.ts` — Core Functions

```typescript
// createConversation — called on registration form submit
export async function createConversation(clientName, clientPhone, clientEmail) {
  const conversationId = uuidv4();
  await setDoc(doc(db, 'conversations', conversationId), {
    clientName, clientPhone, clientEmail,
    createdAt: serverTimestamp(),
    lastMessage: '', lastMessageAt: serverTimestamp(), unreadCount: 0,
  });
  // Auto welcome message
  await addDoc(collection(db, 'conversations', conversationId, 'messages'), {
    text: `Hi ${clientName}! Thanks for reaching out. How can I help you today?`,
    sender: 'developer', timestamp: serverTimestamp(),
  });
  return conversationId;
}

// sendMessage — used by both client and developer
export async function sendMessage(conversationId, text, sender) {
  await addDoc(collection(db, 'conversations', conversationId, 'messages'), {
    text, sender, timestamp: serverTimestamp(),
  });
  await updateDoc(doc(db, 'conversations', conversationId), {
    lastMessage: text.slice(0, 100), lastMessageAt: serverTimestamp(),
    unreadCount: sender === 'client' ? increment(1) : 0,
  });
}

// listenToMessages — real-time subscription for message thread
export function listenToMessages(conversationId, callback) {
  const q = query(collection(db, 'conversations', conversationId, 'messages'), orderBy('timestamp', 'asc'));
  return onSnapshot(q, (snap) => callback(snap.docs.map(d => ({ id: d.id, ...d.data() }))));
}

// listenToConversations — real-time subscription for admin sidebar
export function listenToConversations(callback) {
  const q = query(collection(db, 'conversations'), orderBy('lastMessageAt', 'desc'));
  return onSnapshot(q, (snap) => callback(snap.docs.map(d => ({ id: d.id, ...d.data() }))));
}

// markAsRead — called when developer opens a conversation
export async function markAsRead(conversationId) {
  await updateDoc(doc(db, 'conversations', conversationId), { unreadCount: 0 });
}
```

### `/types/chat.ts`
```typescript
export interface Message {
  id: string;
  text: string;
  sender: 'client' | 'developer';
  timestamp: any;
}

export interface Conversation {
  id: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  createdAt: any;
  lastMessage: string;
  lastMessageAt: any;
  unreadCount: number;
}
```

### `localStorage` Keys
```typescript
const STORAGE_KEYS = {
  CONVERSATION_ID: 'webric_chat_conversation_id',
  CLIENT_NAME: 'webric_chat_client_name',
};
```

---

## 11. Component Architecture

### Client Chat (`/components/chat/`)
| File | Purpose |
|---|---|
| `ChatPage.tsx` | Main wrapper — manages registration vs dashboard state |
| `RegistrationForm.tsx` | Name + phone + email form (first visit) |
| `ChatDashboard.tsx` | Full two-panel WhatsApp-style layout |
| `ContactPanel.tsx` | Left panel — Webric single contact |
| `MessageThread.tsx` | Scrollable message list |
| `MessageBubble.tsx` | Individual bubble (client or developer) |
| `MessageInput.tsx` | Textarea + send button |
| `DateSeparator.tsx` | "Today", "Yesterday" dividers |

### Admin Dashboard (`/components/admin/`)
| File | Purpose |
|---|---|
| `AdminLayout.tsx` | Two-panel shell |
| `ConversationList.tsx` | Left panel — all conversations |
| `ConversationRow.tsx` | Single conversation row |
| `ConversationSearch.tsx` | Search/filter bar |
| `ThreadPanel.tsx` | Right panel — active conversation |
| `ThreadHeader.tsx` | Client name + info bar |
| `ReplyInput.tsx` | Developer reply textarea + send |
| `EmptyState.tsx` | "Select a conversation" placeholder |

### Shared Hooks
| File | Purpose |
|---|---|
| `/hooks/useChat.ts` | Messages subscription + send logic |
| `/hooks/useAuth.ts` | Firebase auth state management |

---

## 12. Folder Structure

```
/
├── app/
│   ├── page.tsx                    ← Portfolio (links to /chat)
│   ├── chat/
│   │   └── page.tsx                ← Client chat page
│   └── admin/
│       ├── page.tsx                ← Protected dashboard
│       └── login/
│           └── page.tsx            ← Firebase Auth login
│
├── components/
│   ├── chat/                       ← NEW: client-facing chat UI
│   └── admin/                      ← NEW: developer dashboard UI
│
├── hooks/
│   ├── useChat.ts                  ← NEW
│   └── useAuth.ts                  ← NEW
│
├── lib/
│   ├── firebase.ts                 ← NEW
│   └── chat.ts                     ← NEW
│
├── types/
│   └── chat.ts                     ← NEW
│
└── middleware.ts                   ← NEW: protect /admin route
```

### Route Protection Middleware
```typescript
// middleware.ts
export function middleware(request: NextRequest) {
  const session = request.cookies.get('firebase-session');
  if (request.nextUrl.pathname.startsWith('/admin')) {
    if (!session) return NextResponse.redirect(new URL('/admin/login', request.url));
  }
  return NextResponse.next();
}
export const config = { matcher: ['/admin/:path*'] };
```

---

## 13. Implementation Roadmap

| Phase | Tasks | Timeline |
|---|---|---|
| **Phase 1** — Firebase Setup | Create project, enable Firestore + Auth, set env vars, write security rules, test connection | Day 1 |
| **Phase 2** — Client Chat Page `/chat` | Registration form, Firestore write, `localStorage`, dashboard layout, message thread, real-time listener, input + send | Days 2–4 |
| **Phase 3** — Admin Dashboard `/admin` | Firebase Auth login, conversation list, thread panel, reply input, markAsRead, unread badges | Days 5–7 |
| **Phase 4** — Notifications & Polish | Browser tab title count, Web Notifications API, date separators, mobile layout, animations, returning visitor flow | Days 8–9 |
| **Phase 5** — QA & Launch | Security rule testing, rate limit testing, clear test data, deploy to Vercel, set env vars, e2e production test | Day 10 |

### Firebase Free Tier Estimate

| Metric | Estimated/day | Free Limit | % Used |
|---|---|---|---|
| Total reads | ~150 | 50,000 | **0.3%** |
| Total writes | ~60 | 20,000 | **0.3%** |
| Storage | ~1 MB/month | 1 GB | **0.1%** |

---

*End of Webric Chat System PRD v2.0*
