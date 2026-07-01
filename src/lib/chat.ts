import { db } from './firebase';
import {
  collection, doc, setDoc, addDoc, updateDoc,
  onSnapshot, query, orderBy, serverTimestamp, increment
} from 'firebase/firestore';
import { v4 as uuidv4 } from 'uuid';
import { Message, Conversation } from '@/types/chat';

// ── Create a new conversation (called when client submits registration form) ──
export async function createConversation(
  clientName: string,
  clientPhone: string,
  clientEmail: string
): Promise<string> {
  const conversationId = uuidv4();

  // Write the conversation document
  // We store a welcomeMessage field so the chat page can display it
  // without needing an authenticated Firestore write
  await setDoc(doc(db, 'conversations', conversationId), {
    clientName,
    clientPhone,
    clientEmail,
    createdAt: serverTimestamp(),
    lastMessage: `Hi ${clientName}! Thanks for reaching out. How can I help you today?`,
    lastMessageAt: serverTimestamp(),
    unreadCount: 0,
    welcomeMessage: `Hi ${clientName}! Thanks for reaching out. How can I help you today?`,
  });

  return conversationId;
}

// ── Send a message (client or developer) ──
export async function sendMessage(
  conversationId: string,
  text: string,
  sender: 'client' | 'developer'
): Promise<void> {
  const messagesRef = collection(db, 'conversations', conversationId, 'messages');
  await addDoc(messagesRef, {
    text,
    sender,
    timestamp: serverTimestamp(),
  });
  
  await updateDoc(doc(db, 'conversations', conversationId), {
    lastMessage: text.slice(0, 100),
    lastMessageAt: serverTimestamp(),
    unreadCount: sender === 'client' ? increment(1) : 0,
  });
}

// ── Listen to messages in a conversation (real-time) ──
export function listenToMessages(
  conversationId: string,
  callback: (messages: Message[]) => void
) {
  const q = query(
    collection(db, 'conversations', conversationId, 'messages'),
    orderBy('timestamp', 'asc')
  );
  
  return onSnapshot(q, (snapshot) => {
    const messages = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Message[];
    callback(messages);
  });
}

// ── Listen to all conversations (developer dashboard) ──
export function listenToConversations(
  callback: (conversations: Conversation[]) => void
) {
  const q = query(
    collection(db, 'conversations'),
    orderBy('lastMessageAt', 'desc')
  );
  
  return onSnapshot(q, (snapshot) => {
    const conversations = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Conversation[];
    callback(conversations);
  });
}

// ── Mark conversation as read (developer opens it) ──
export async function markAsRead(conversationId: string): Promise<void> {
  await updateDoc(doc(db, 'conversations', conversationId), {
    unreadCount: 0,
  });
}

// ── Admin presence ──
export async function setAdminPresence(online: boolean): Promise<void> {
  await setDoc(doc(db, 'settings', 'presence'), { isOnline: online }, { merge: true });
}

export function listenToAdminPresence(callback: (isOnline: boolean) => void) {
  return onSnapshot(
    doc(db, 'settings', 'presence'),
    (snap) => {
      callback(snap.exists() ? (snap.data().isOnline ?? false) : false);
    },
    (error) => {
      console.error('[Presence] Firestore read denied — update security rules:', error.message);
      callback(false);
    }
  );
}
