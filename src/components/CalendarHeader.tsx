import React from 'react';

export default function CalendarHeader() {
  return (
    <>
      {/* Spiral Top Border */}
      <div className="fixed top-0 left-0 right-0 z-30 h-10 pointer-events-none flex gap-6 px-12 opacity-30 pt-2 shrink-0 overflow-hidden">
        {Array.from({ length: 30 }).map((_, i) => (
          <div key={i} className="w-1 h-6 bg-[#353534] mt-[-10px] rounded-full border border-black/50 shadow-inner flex-shrink-0" />
        ))}
      </div>
    </>
  );
}
