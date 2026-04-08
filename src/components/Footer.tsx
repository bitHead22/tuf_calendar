import React from "react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#0e0e0e] border-t border-surface-container-highest px-8 lg:px-12 py-8 flex flex-col sm:flex-row justify-between items-center gap-4 z-10 mt-auto lg:pb-8 pb-24">
      <div className="shrink-0">
        <img 
          alt="Tuf Logo" 
          width={2848} 
          height={452} 
          decoding="async" 
          className="h-6 sm:h-8 w-auto object-contain" 
          src="/tuf_logo.png" 
          style={{ color: 'transparent' }}
        />
      </div>
      <div className="font-label text-[10px] uppercase tracking-[0.3em] text-[#9ca3af] opacity-50 font-bold">
        © {new Date().getFullYear()}
      </div>
    </footer>
  );
}
