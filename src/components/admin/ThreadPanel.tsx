"use client";

import React, { useEffect, useRef } from 'react';
import { useChat } from '@/hooks/useChat';
import { markAsRead } from '@/lib/chat';
import { Conversation } from '@/types/chat';
import { MessageBubble } from '@/components/chat/MessageBubble';
import { MessageInput } from '@/components/chat/MessageInput';
import { DateSeparator } from '@/components/chat/DateSeparator';
import { ArrowLeft } from 'lucide-react';

interface ThreadPanelProps {
  conversation: Conversation;
  onBack: () => void;
}

export function ThreadPanel({ conversation, onBack }: ThreadPanelProps) {
  const { messages, send, sending } = useChat(conversation.id);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // When we open the panel, or when new messages arrive, mark as read
    if (conversation.unreadCount > 0) {
      markAsRead(conversation.id);
    }
  }, [conversation.id, conversation.unreadCount, messages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex-1 h-full flex flex-col bg-[#FAFAFA]">
      {/* Header */}
      <div className="h-[60px] px-4 flex items-center gap-3 border-b border-gray-200 bg-[#F7F7F7]">
        <button className="md:hidden text-dark-primary p-1" onClick={onBack}>
          <ArrowLeft size={20} />
        </button>
        <div className="w-10 h-10 rounded-full bg-dark-primary flex items-center justify-center text-white font-mondwest flex-shrink-0">
          {conversation.clientName.charAt(0).toUpperCase()}
        </div>
        <div className="flex flex-col flex-1 min-w-0">
          <span className="font-neue font-medium text-[15px] text-dark-primary leading-tight truncate">{conversation.clientName}</span>
          <span className="font-neue text-[12px] text-gray-500 truncate">
            {conversation.clientEmail} · Started {conversation.createdAt?.toDate?.()?.toLocaleDateString()}
          </span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 flex flex-col">
        {messages.map((msg, index) => {
          const currentMsgDate = msg.timestamp?.toDate ? msg.timestamp.toDate() : new Date();
          const prevMsgDate = index > 0 && messages[index - 1].timestamp?.toDate 
            ? messages[index - 1].timestamp.toDate() 
            : null;
          
          const showDate = !prevMsgDate || currentMsgDate.toDateString() !== prevMsgDate.toDateString();

          // Swap sender logic for admin view
          const adminViewMsg = { ...msg, sender: msg.sender === 'client' ? 'developer' : 'client' } as any;

          return (
            <React.Fragment key={msg.id}>
              {showDate && <DateSeparator date={currentMsgDate} />}
              <MessageBubble message={adminViewMsg} />
            </React.Fragment>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Reply Input */}
      <MessageInput onSend={(text) => send(text, 'developer')} disabled={sending} />
    </div>
  );
}
