import React from 'react';

interface DateSeparatorProps {
  date: Date;
}

export function DateSeparator({ date }: DateSeparatorProps) {
  // Format date to "Today", "Yesterday", or "Jan 15, 2025"
  const getFormattedDate = (d: Date) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (d.toDateString() === today.toDateString()) {
      return "Today";
    } else if (d.toDateString() === yesterday.toDateString()) {
      return "Yesterday";
    } else {
      return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
    }
  };

  return (
    <div className="flex justify-center my-4">
      <div className="bg-[#E9EDEF] text-gray-500 text-xs font-neue px-3 py-1 rounded-lg">
        {getFormattedDate(date)}
      </div>
    </div>
  );
}
