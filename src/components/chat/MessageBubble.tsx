import React from 'react';
import { Message } from '@/types/chat';

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isClient = message.sender === 'client';
  
  // Format timestamp (e.g. 10:45 AM)
  const timeString = message.timestamp?.toDate 
    ? message.timestamp.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : '';

  return (
    <div className={`flex w-full ${isClient ? 'justify-end' : 'justify-start'} mb-1.5`}>
      <div 
        className={`relative max-w-[65%] px-3.5 py-2.5 flex flex-col font-neue text-sm shadow-sm ${
          isClient 
            ? 'bg-dark-primary text-white rounded-[12px_12px_4px_12px]' 
            : 'bg-[#f3f4f6] text-dark-primary rounded-[12px_12px_12px_4px] border border-gray-200/50'
        }`}
      >
        <span className="whitespace-pre-wrap break-words pr-8">{message.text}</span>
        <span className={`text-[10px] self-end mt-1 absolute bottom-1.5 right-2.5 ${isClient ? 'text-white/50' : 'text-dark-primary/40'}`}>
          {timeString}
        </span>
      </div>
    </div>
  );
}
