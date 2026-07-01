import React from 'react';
import { Send } from 'lucide-react';

interface MessageInputProps {
  onSend: (text: string) => void;
  disabled?: boolean;
}

export function MessageInput({ onSend, disabled }: MessageInputProps) {
  const [text, setText] = React.useState('');
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    if (text.trim() && !disabled) {
      onSend(text);
      setText('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  };

  return (
    <div className="bg-[#F7F7F7] border-t border-gray-200 px-4 py-3 flex flex-col gap-1 w-full">
      <div className="flex items-end gap-3 w-full">
        <textarea
          ref={textareaRef}
          value={text}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          placeholder="Type a message"
          disabled={disabled}
          className="flex-1 bg-white rounded-3xl py-2.5 px-4 font-neue text-[15px] resize-none max-h-[120px] focus:outline-none placeholder:text-gray-400 border border-gray-100 shadow-sm disabled:opacity-50 min-h-[44px]"
          rows={1}
        />
        <button
          onClick={handleSend}
          disabled={!text.trim() || disabled}
          className="h-[40px] w-[40px] flex-shrink-0 bg-dark-primary rounded-full flex items-center justify-center text-white disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transition-transform"
        >
          <Send size={18} className="ml-[-2px]" />
        </button>
      </div>
      <div className="text-[11px] text-gray-400 font-neue text-center md:text-left md:ml-4">
        Press Enter to send &middot; Shift+Enter for new line
      </div>
    </div>
  );
}
