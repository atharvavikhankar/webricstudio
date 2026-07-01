"use client";

import React, { useEffect, useState } from 'react';
import { listenToConversations, setAdminPresence } from '@/lib/chat';
import { Conversation } from '@/types/chat';
import { LogOut, Search } from 'lucide-react';
import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';

interface ConversationListProps {
  onSelect: (id: string) => void;
  selectedId: string | null;
}

export function ConversationList({ onSelect, selectedId }: ConversationListProps) {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [search, setSearch] = useState('');
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = listenToConversations(setConversations);
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await setAdminPresence(false);
    await signOut(auth);
    document.cookie = 'firebase-session=; path=/; max-age=0';
    router.push('/admin/login');
  };

  const filtered = conversations.filter(c => 
    c.clientName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full md:w-[280px] h-full flex flex-col bg-[#F7F7F7] border-r border-gray-200">
      {/* Header */}
      <div className="h-[60px] px-4 flex items-center justify-between border-b border-gray-200">
        <span className="font-mondwest text-lg text-dark-primary font-semibold">Messages</span>
        <button onClick={handleLogout} className="text-gray-500 hover:text-dark-primary flex items-center gap-1 text-xs font-neue">
          Sign Out <LogOut size={12} />
        </button>
      </div>

      {/* Search */}
      <div className="p-3 border-b border-gray-200">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-2.5 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search conversations..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-[34px] pl-8 pr-3 bg-white rounded-md text-sm font-neue border border-gray-200 focus:outline-none focus:border-dark-primary"
          />
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto">
        {filtered.map(c => {
          const isActive = selectedId === c.id;
          return (
            <div 
              key={c.id}
              onClick={() => onSelect(c.id)}
              className={`flex items-center gap-3 p-3 cursor-pointer border-b border-gray-100 transition-colors ${isActive ? 'bg-[#FAFAFA]' : 'hover:bg-[#FAFAFA]'}`}
            >
              <div className="w-10 h-10 rounded-full bg-dark-primary flex items-center justify-center text-white font-mondwest flex-shrink-0">
                {c.clientName.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-0.5">
                  <span className="font-neue font-medium text-[14px] text-dark-primary truncate">{c.clientName}</span>
                  <span className="text-[11px] text-gray-400 font-neue whitespace-nowrap ml-2">
                    {c.lastMessageAt?.toDate?.()?.toLocaleDateString(undefined, {month: 'short', day: 'numeric'})}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-[13px] text-gray-500 font-neue truncate">{c.lastMessage || "No messages"}</p>
                  {c.unreadCount > 0 && (
                    <div className="w-4 h-4 rounded-full bg-red-500 flex items-center justify-center text-white text-[10px] font-bold ml-2">
                      {c.unreadCount}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="p-4 text-center text-gray-400 text-sm font-neue">No conversations found</div>
        )}
      </div>
    </div>
  );
}
