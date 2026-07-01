"use client";

import React, { useState, useEffect } from 'react';
import { ConversationList } from '@/components/admin/ConversationList';
import { ThreadPanel } from '@/components/admin/ThreadPanel';
import { listenToConversations, setAdminPresence } from '@/lib/chat';
import { Conversation } from '@/types/chat';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { LogOut } from 'lucide-react';

export default function AdminDashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [mobileView, setMobileView] = useState<'list' | 'thread'>('list');

  useEffect(() => {
    if (!loading && !user) {
      router.push('/admin/login');
    }
  }, [user, loading, router]);

  // Set admin presence in Firestore when authenticated
  useEffect(() => {
    if (!user) return;
    setAdminPresence(true);
    return () => { setAdminPresence(false); };
  }, [user]);

  useEffect(() => {
    const unsubscribe = listenToConversations(setConversations);
    return () => unsubscribe();
  }, []);

  // Update document title for unread count
  useEffect(() => {
    const totalUnread = conversations.reduce((acc, c) => acc + c.unreadCount, 0);
    if (totalUnread > 0) {
      document.title = `(${totalUnread}) Messages — Admin`;
    } else {
      document.title = 'Messages — Admin';
    }

    // Optional Notification API (Phase 4)
    if (totalUnread > 0 && document.hidden && Notification.permission === 'granted') {
      const latestUnread = conversations.find(c => c.unreadCount > 0);
      if (latestUnread) {
        new Notification('New message — Webric', {
          body: `${latestUnread.clientName}: ${latestUnread.lastMessage}`,
          tag: latestUnread.id,
        });
      }
    }
  }, [conversations]);

  // Request Notification permission on mount
  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      if (Notification.permission === 'default') {
        Notification.requestPermission();
      }
    }
  }, []);

  const handleSelect = (id: string) => {
    setSelectedId(id);
    if (window.innerWidth < 768) {
      setMobileView('thread');
    }
  };

  const handleSignOut = async () => {
    await setAdminPresence(false);
    await signOut(auth);
    document.cookie = 'firebase-session=; path=/; max-age=0';
    router.push('/admin/login');
  };

  const selectedConversation = conversations.find(c => c.id === selectedId);

  // Render nothing until Firebase has resolved auth state.
  // This prevents the dashboard from flashing for unauthenticated visitors.
  if (loading || !user) {
    return <div className="w-full h-[100dvh] bg-white" />;
  }

  return (
    <div className="w-full h-[100dvh] bg-white flex overflow-hidden">
      {/* List Panel */}
      <div className={`h-full ${mobileView === 'thread' ? 'hidden md:flex' : 'flex'} w-full md:w-auto`}>
        <ConversationList 
          onSelect={handleSelect} 
          selectedId={selectedId} 
        />
      </div>

      {/* Thread Panel */}
      <div className={`h-full flex-1 ${mobileView === 'list' ? 'hidden md:flex' : 'flex'}`}>
        {selectedConversation ? (
          <ThreadPanel 
            conversation={selectedConversation} 
            onBack={() => setMobileView('list')} 
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-[#FAFAFA] text-gray-400 font-neue">
            <span className="text-4xl mb-4">💬</span>
            <p>Select a conversation to start reading</p>
          </div>
        )}
      </div>
    </div>
  );
}
