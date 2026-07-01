import React, { useEffect, useRef, useState } from 'react';
import { useChat } from '@/hooks/useChat';
import { MessageBubble } from './MessageBubble';
import { MessageInput } from './MessageInput';
import { DateSeparator } from './DateSeparator';
import { ArrowLeft, LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { listenToAdminPresence } from '@/lib/chat';

interface ChatDashboardProps {
  conversationId: string;
  clientName: string;
  welcomeMessage?: string;
}

export function ChatDashboard({ conversationId, clientName, welcomeMessage }: ChatDashboardProps) {
  const { messages, send, sending } = useChat(conversationId);
  const bottomRef = useRef<HTMLDivElement>(null);
  const [mobileView, setMobileView] = useState<'list' | 'chat'>('list');
  const [isAdminOnline, setIsAdminOnline] = useState(false);
  const router = useRouter();

  // Subscribe to real-time admin presence
  useEffect(() => {
    const unsubscribe = listenToAdminPresence(setIsAdminOnline);
    return () => unsubscribe();
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // If mobile, open chat automatically for now since there's only one contact
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileView('chat');
      } else if (mobileView === 'list') {
        // on mobile load, we can either show list or chat. 
        // the spec says show left panel first. 
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, [mobileView]);

  return (
    <div className="w-full h-[100dvh] flex bg-white overflow-hidden">
      {/* Left Panel (Contact List) */}
      <div 
        className={`w-full md:w-[320px] lg:w-[380px] h-full flex-shrink-0 flex-col bg-[#F7F7F7] border-r border-gray-200 transition-transform duration-300 ${mobileView === 'chat' ? 'hidden md:flex' : 'flex'}`}
      >
        {/* Left Header */}
        <div className="h-[60px] px-4 flex items-center justify-between border-b border-gray-200 bg-[#F7F7F7]">
          <span className="font-mondwest text-xl text-dark-primary font-semibold">Webric</span>
          <button
            onClick={() => router.push('/')}
            title="Back to site"
            className="flex items-center gap-1.5 text-[13px] font-neue text-gray-400 hover:text-dark-primary transition-colors duration-150 group"
          >
            <LogOut size={15} className="group-hover:translate-x-0.5 transition-transform duration-150" />
            <span className="hidden sm:inline">Exit</span>
          </button>
        </div>

        {/* Contact Row - Always just Webric */}
        <div 
          onClick={() => setMobileView('chat')}
          className="flex items-center gap-3 p-3 mx-2 mt-2 rounded-xl bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] cursor-pointer"
        >
          <div className="w-[46px] h-[46px] rounded-full bg-dark-primary flex items-center justify-center text-white font-mondwest text-xl pt-1">
            W
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-center mb-0.5">
              <span className="font-neue font-medium text-[15px] text-dark-primary">Webric</span>
              {messages.length > 0 && messages[messages.length - 1].timestamp && (
                <span className="text-[12px] text-gray-400 font-neue">
                  {messages[messages.length - 1].timestamp.toDate?.().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              )}
            </div>
            <p className="text-[13px] text-gray-500 font-neue truncate">
              {messages.length > 0 ? messages[messages.length - 1].text : ""}
            </p>
          </div>
        </div>
      </div>

      {/* Right Panel (Chat Thread) */}
      <div 
        className={`flex-1 h-full flex-col bg-[#FAFAFA] transition-transform duration-300 ${mobileView === 'list' ? 'hidden md:flex' : 'flex'}`}
      >
        {/* Right Header */}
        <div className="h-[60px] px-4 flex items-center gap-3 border-b border-gray-200 bg-[#F7F7F7]">
          <button 
            className="md:hidden mr-1 text-dark-primary"
            onClick={() => setMobileView('list')}
          >
            <ArrowLeft size={22} />
          </button>
          <div className="w-[40px] h-[40px] rounded-full bg-dark-primary flex items-center justify-center text-white font-mondwest text-lg pt-1 relative">
            W
            {isAdminOnline && (
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#10B981] border-2 border-[#F7F7F7] rounded-full" />
            )}
          </div>
          <div className="flex flex-col">
            <span className="font-neue font-medium text-[15px] text-dark-primary leading-tight">Webric</span>
          </div>
        </div>

        {/* Message Thread */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 flex flex-col">
          {/* Always show today separator first */}
          <DateSeparator date={new Date()} />

          {/* Virtual welcome bubble from Webric */}
          {welcomeMessage && (
            <MessageBubble
              message={{
                id: 'welcome',
                text: welcomeMessage,
                sender: 'developer',
                timestamp: null,
              }}
            />
          )}

          {messages.map((msg, index) => {
            const currentMsgDate = msg.timestamp?.toDate ? msg.timestamp.toDate() : new Date();
            const prevMsgDate = index > 0 && messages[index - 1].timestamp?.toDate 
              ? messages[index - 1].timestamp.toDate() 
              : null;
            
            const showDate = !prevMsgDate || currentMsgDate.toDateString() !== prevMsgDate.toDateString();

            return (
              <React.Fragment key={msg.id}>
                {showDate && index === 0 ? null : showDate && <DateSeparator date={currentMsgDate} />}
                <MessageBubble message={msg} />
              </React.Fragment>
            );
          })}
          <div ref={bottomRef} />
        </div>

        {/* Input Area */}
        <MessageInput onSend={(text) => send(text, 'client')} disabled={sending} />
      </div>
    </div>
  );
}
