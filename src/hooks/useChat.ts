import { useState, useEffect } from 'react';
import { listenToMessages, sendMessage } from '@/lib/chat';
import { Message } from '@/types/chat';

export function useChat(conversationId: string | null) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!conversationId) return;
    
    // Subscribe to messages real-time
    const unsubscribe = listenToMessages(conversationId, (newMessages) => {
      setMessages(newMessages);
    });
    
    return () => unsubscribe();
  }, [conversationId]);

  const send = async (text: string, sender: 'client' | 'developer') => {
    if (!conversationId || !text.trim()) return;
    
    setSending(true);
    try {
      await sendMessage(conversationId, text.trim(), sender);
    } catch (error) {
      console.error("Error sending message: ", error);
    } finally {
      setSending(false);
    }
  };

  return { messages, send, sending };
}
