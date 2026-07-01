"use client";

import React, { useEffect, useState } from 'react';
import { RegistrationForm } from '@/components/chat/RegistrationForm';
import { ChatDashboard } from '@/components/chat/ChatDashboard';
import { WelcomeScreen } from '@/components/chat/WelcomeScreen';
import { db } from '@/lib/firebase';
import { doc, getDoc } from 'firebase/firestore';

export default function ChatPage() {
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [clientName, setClientName] = useState<string>('');
  const [welcomeMessage, setWelcomeMessage] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    const existingId = localStorage.getItem('webric_chat_conversation_id');
    const existingName = localStorage.getItem('webric_chat_client_name') || '';
    
    if (existingId) {
      // Fetch conversation to get the welcomeMessage
      getDoc(doc(db, 'conversations', existingId)).then((snap) => {
        if (snap.exists()) {
          const data = snap.data();
          setWelcomeMessage(data.welcomeMessage || '');
          setClientName(data.clientName || existingName);
          setConversationId(existingId);
        } else {
          // Conversation was deleted, clear localStorage
          localStorage.removeItem('webric_chat_conversation_id');
          localStorage.removeItem('webric_chat_client_name');
        }
        setLoading(false);
      }).catch(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const handleRegister = (id: string, name: string, welcome: string) => {
    localStorage.setItem('webric_chat_conversation_id', id);
    localStorage.setItem('webric_chat_client_name', name);

    // Only show the welcome screen on first-ever sign up
    const alreadyWelcomed = localStorage.getItem('webric_chat_welcomed');
    if (!alreadyWelcomed) {
      localStorage.setItem('webric_chat_welcomed', 'true');
      setShowWelcome(true);
    }

    setClientName(name);
    setWelcomeMessage(welcome);
    setConversationId(id);
  };

  if (loading) {
    return (
      <div className="w-full h-[100svh] bg-[#f3f3f3ff] flex items-center justify-center">
        <p className="font-neue text-sm text-dark-primary/50">Loading...</p>
      </div>
    );
  }

  if (!conversationId) {
    return <RegistrationForm onRegister={handleRegister} />;
  }

  return (
    <>
      {showWelcome && (
        <WelcomeScreen
          clientName={clientName}
          onDone={() => setShowWelcome(false)}
        />
      )}
      <ChatDashboard conversationId={conversationId} clientName={clientName} welcomeMessage={welcomeMessage} />
    </>
  );
}

