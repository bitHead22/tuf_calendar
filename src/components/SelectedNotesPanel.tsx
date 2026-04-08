"use client";

import React from 'react';
import { motion } from 'framer-motion';
import type { Note } from '../types';

interface Props {
  isNotesDrawerOpen: boolean;
  setIsNotesDrawerOpen: (open: boolean) => void;
  filteredNotes: Note[];
  selection: { start: string | null; end: string | null };
  handleDeleteNote: (e: React.MouseEvent, id: string) => void;
}

export default function SelectedNotesPanel({
  isNotesDrawerOpen,
  setIsNotesDrawerOpen,
  filteredNotes,
  selection,
  handleDeleteNote
}: Props) {
  return (
    <motion.aside
      layout
      initial={false}
      animate={{
        width: isNotesDrawerOpen ? 0 : 384,
        opacity: isNotesDrawerOpen ? 0 : 1
      }}
      transition={{ type: "spring", bounce: 0.15, duration: 0.8 }}
      className="hidden lg:flex flex-col border-none shrink-0 overflow-hidden bg-surface-container-low"
    >
      <div className="w-full h-full lg:w-96 p-8 lg:p-12 transition-opacity duration-300 flex flex-col flex-1">
        <h2 className="font-headline text-3xl italic mb-8 border-b border-surface-container-highest pb-4 text-white shrink-0">Saved Notes</h2>

        <div className="space-y-12 flex-1 overflow-y-auto no-scrollbar">
          {filteredNotes.length > 0 ? (
            filteredNotes.map((note, idx) => (
              <div
                key={note.id}
                className="group cursor-pointer hover:bg-white/5 p-4 -mx-4 rounded-xl transition-colors"
                onClick={() => setIsNotesDrawerOpen(true)}
              >
                <div className="flex justify-between items-baseline mb-2">
                  <span className="font-label text-[10px] uppercase tracking-[0.2em] text-orange">NOTE {String(idx + 1).padStart(2, '0')}</span>
                  <div className="relative flex items-center justify-end h-5 w-16">
                    <span className="absolute right-0 font-label text-[10px] text-[#9ca3af] opacity-50 transition-opacity duration-300 group-hover:opacity-0 whitespace-nowrap">
                      {new Date(note.dateStr).toLocaleDateString('en-US', { month: '2-digit', day: '2-digit' }).replace('/', '.')}
                    </span>
                    <button
                      onClick={(e) => handleDeleteNote(e, note.id)}
                      className="absolute right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#9ca3af] hover:text-red-500 flex items-center justify-center"
                      title="Delete fragment"
                    >
                      <span className="material-symbols-outlined text-[16px]">delete</span>
                    </button>
                  </div>
                </div>
                <p className="font-headline text-xl leading-relaxed text-[#9ca3af]">
                  {note.content}
                </p>
                {note.image && (
                  <div className="mt-4 rounded-xl overflow-hidden shadow-lg border border-white/5 opacity-80 group-hover:opacity-100 transition-opacity">
                    <img src={note.image} alt="Fragment Visual" className="w-full max-h-48 object-cover" />
                  </div>
                )}
                <div className="mt-6 border-b border-surface-container-highest opacity-30"></div>
              </div>
            ))
          ) : (
            <div className="text-[#9ca3af] opacity-50">
              <p className="font-headline text-xl italic leading-relaxed">
                {selection.start ? "No distinct notes recorded for this active interval." : "Select an interval to examine localized editorial notes."}
              </p>
              <div className="mt-6 border-b border-surface-container-highest opacity-30"></div>
            </div>
          )}
        </div>

        <div className="mt-auto pt-8 shrink-0">
          <button
            disabled={!selection.start}
            onClick={() => setIsNotesDrawerOpen(true)}
            className={`w-full py-4 bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.1)] rounded-xl font-label uppercase tracking-widest text-xs text-white transition-all duration-300 flex items-center justify-center gap-2 ${selection.start ? 'hover:bg-orange hover:border-orange hover:text-black' : 'opacity-50 cursor-not-allowed'}`}
          >
            {selection.start && <span className="material-symbols-outlined text-sm">add</span>}
            {selection.start ? "ADD NOTE" : "SELECT A DATE FIRST"}
          </button>
        </div>
      </div>
    </motion.aside>
  );
}
