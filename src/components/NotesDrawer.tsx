"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Note } from '../types';
import { monthNames } from '../utils/date';

interface Props {
  isNotesDrawerOpen: boolean;
  setIsNotesDrawerOpen: (open: boolean) => void;
  selection: { start: string | null; end: string | null };
  currentMonth: number;
  filteredNotes: Note[];
  handleDeleteNote: (e: React.MouseEvent, id: string) => void;
  newNoteContent: string;
  setNewNoteContent: (c: string) => void;
  newNoteImage: string | null;
  setNewNoteImage: (i: string | null) => void;
  handleSaveNote: () => void;
}

export default function NotesDrawer({
  isNotesDrawerOpen,
  setIsNotesDrawerOpen,
  selection,
  currentMonth,
  filteredNotes,
  handleDeleteNote,
  newNoteContent,
  setNewNoteContent,
  newNoteImage,
  setNewNoteImage,
  handleSaveNote
}: Props) {
  return (
    <>
      {/* Drawer Overlay Backdrop (Mobile) */}
      <AnimatePresence>
        {isNotesDrawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden cursor-pointer"
            onClick={() => setIsNotesDrawerOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Editor's Notes Drawer / Desktop Side Panel */}
      <AnimatePresence>
        {isNotesDrawerOpen && (
          <motion.aside
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", bounce: 0.15, duration: 0.8 }}
            className="fixed inset-x-0 bottom-0 z-50 h-[85vh] lg:h-screen lg:inset-y-0 lg:right-0 lg:w-[440px] lg:left-auto lg:bottom-auto bg-surface border-t lg:border-t-0 lg:border-l border-surface-container-highest shadow-[0_-20px_50px_rgba(0,0,0,0.5)] lg:shadow-[-20px_0_50px_rgba(0,0,0,0.5)] flex flex-col"
          >
            <header className="px-8 py-8 flex justify-between items-start shrink-0 border-b border-black/20">
              <div>
                <p className="font-label text-[10px] uppercase tracking-widest text-[#9ca3af] mb-1">Selected Focus</p>
                {selection.start ? (
                  <h2 className="font-headline italic text-4xl text-white">
                    {selection.start.slice(-2)} {selection.end && selection.end !== selection.start ? `- ${selection.end.slice(-2)}` : ''} {monthNames[currentMonth]}
                  </h2>
                ) : (
                  <h2 className="font-headline italic text-4xl text-white">No Selection</h2>
                )}
              </div>

              <button
                onClick={() => setIsNotesDrawerOpen(false)}
                className="font-label text-sm uppercase tracking-widest text-orange hover:text-white transition-all flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-sm">close</span>
                <span className="hidden sm:inline">CLOSE</span>
              </button>
            </header>

            <div className="flex-1 overflow-y-auto w-full no-scrollbar px-6 sm:px-8 py-8 items-start pb-32">
              <div className="space-y-6">
                {filteredNotes.map((note) => (
                  <div key={note.id} className="group bg-surface-container-low p-6 border-l-4 border-orange">
                    <header className="flex justify-between items-center mb-3">
                      <span className="font-label text-[11px] font-medium tracking-wider text-orange uppercase">
                        {new Date(note.dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} - {note.timestamp}
                      </span>
                      <div className="relative flex items-center justify-center w-8 h-8">
                        <span className="absolute inset-0 flex items-center justify-center material-symbols-outlined text-white/20 text-lg cursor-pointer transition-opacity duration-300 group-hover:opacity-0">more_vert</span>
                        <button 
                          onClick={(e) => handleDeleteNote(e, note.id)} 
                          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#9ca3af] hover:text-red-500"
                          title="Delete fragment"
                        >
                          <span className="material-symbols-outlined text-[18px]">delete</span>
                        </button>
                      </div>
                    </header>
                    <p className="font-body text-[#e5e2e1] leading-relaxed text-sm">
                      {note.content}
                    </p>
                    {note.image && (
                      <div className="mt-4 rounded-xl overflow-hidden shadow-lg border border-white/5 opacity-90 transition-opacity">
                        <img src={note.image} alt="Attached Visual" className="w-full max-h-48 object-cover" />
                      </div>
                    )}
                  </div>
                ))}

                {filteredNotes.length === 0 && selection.start && (
                  <div className="flex flex-col items-center justify-center py-20 opacity-50">
                    <span className="material-symbols-outlined text-4xl mb-4">edit_document</span>
                    <p className="font-label text-xs uppercase tracking-widest text-center">No structural notes for this interval</p>
                  </div>
                )}
              </div>
            </div>

            {/* Note Input Area */}
            {selection.start && (
              <div className="shrink-0 bg-surface border-t border-black p-6 space-y-4">
                {newNoteImage && (
                  <div className="relative z-10 w-16 h-16 rounded-lg border border-white/10 overflow-hidden shadow-xl group">
                    <img src={newNoteImage} alt="Attachment Preview" className="w-full h-full object-cover" />
                    <button onClick={() => setNewNoteImage(null)} className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all cursor-pointer border-none text-white">
                      <span className="material-symbols-outlined text-[18px] font-bold">close</span>
                    </button>
                  </div>
                )}

                <div className="relative">
                  <textarea
                    value={newNoteContent}
                    onChange={(e) => setNewNoteContent(e.target.value)}
                    className="w-full bg-surface-container-low border-0 border-b-2 border-surface focus:border-orange focus:ring-0 text-white placeholder:text-[#9ca3af] transition-all p-4 min-h-[100px] font-body resize-none text-sm"
                    placeholder="Draft a new note..."
                  ></textarea>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={handleSaveNote}
                    disabled={!newNoteContent.trim() && !newNoteImage}
                    className="flex-1 bg-orange/90 backdrop-blur-md border border-orange/50 shadow-[0_8px_30px_rgba(242,101,34,0.3)] text-black font-label font-bold py-4 text-xs uppercase tracking-widest hover:brightness-110 active:scale-[0.99] transition-all disabled:opacity-50 rounded-xl"
                  >
                    SAVE NOTE
                  </button>
                  <label className="w-14 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl text-white hover:text-orange hover:bg-white/10 flex items-center justify-center transition-all shadow-lg cursor-pointer" aria-label="Attach File">
                    <span className="material-symbols-outlined">image</span>
                    <input type="file" accept="image/*" className="hidden" onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => setNewNoteImage(reader.result as string);
                        reader.readAsDataURL(file);
                      }
                    }} />
                  </label>
                </div>
              </div>
            )}
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Notes FAB */}
      <button
        onClick={() => setIsNotesDrawerOpen(true)}
        className="lg:hidden fixed bottom-8 right-6 w-32 h-14 bg-orange/90 backdrop-blur-md border border-orange/50 shadow-[0_8px_30px_rgba(242,101,34,0.4)] rounded-2xl flex items-center justify-center z-40 group hover:scale-105 transition-all text-black"
      >
        <span className="material-symbols-outlined mr-2" style={{ fontVariationSettings: "'FILL' 1" }}>edit_note</span>
        <span className="font-body font-extrabold text-xs uppercase tracking-tighter">NOTES ({filteredNotes.length})</span>
      </button>
    </>
  );
}
