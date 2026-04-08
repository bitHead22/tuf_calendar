"use client";

import React from 'react';
import { motion } from 'framer-motion';
import type { Note } from '../types';
import { monthNames } from '../utils/date';

interface Props {
  isNotesDrawerOpen: boolean;
  gridCells: any[];
  isSelected: (dateStr: string | null) => boolean;
  selection: { start: string | null; end: string | null };
  getDayLabel: (dateStr: string | null) => string | null;
  notes: Note[];
  handleDayClick: (dateStr: string | null) => void;
  currentMonth: number;
  filteredNotes: Note[];
  selectedDaysCount: number;
  setSelection: (selection: { start: string | null; end: string | null }) => void;
}

export default function CalendarGrid({
  isNotesDrawerOpen,
  gridCells,
  isSelected,
  selection,
  getDayLabel,
  notes,
  handleDayClick,
  currentMonth,
  filteredNotes,
  selectedDaysCount,
  setSelection
}: Props) {
  return (
    <motion.div 
      layout
      transition={{ type: "spring", bounce: 0.15, duration: 0.8 }}
      className={`flex-1 w-full flex flex-col mx-auto px-4 py-8 lg:py-1 flex-grow transition-[padding] duration-700 ease-[cubic-bezier(0.2,1,0.2,1)] ${isNotesDrawerOpen ? 'lg:pr-[440px] lg:pl-6' : 'lg:px-6'}`}
    >
      {/* Week Headers */}
      <div className="grid grid-cols-7 mb-4">
        {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map(day => (
          <div key={day} className="text-center font-label text-[10px] font-bold tracking-widest text-[#9ca3af]">
            {day}
          </div>
        ))}
      </div>

      {/* Grid Days */}
      <div className="grid grid-cols-7 gap-1">
        {gridCells.map((cell, idx) => {
          const selected = isSelected(cell.dateStr);
          const isStart = cell.dateStr === selection.start;
          const isEnd = cell.dateStr === selection.end;
          const label = getDayLabel(cell.dateStr);
          const hasNotes = notes.some(n => n.dateStr === cell.dateStr);

          return (
            <div
              key={idx}
              onClick={() => cell.isCurrentMonth && handleDayClick(cell.dateStr)}
              className={`
                relative flex flex-col items-center justify-center h-16 lg:h-24 cursor-pointer transition-all duration-300 rounded-xl
                ${!cell.isCurrentMonth ? 'bg-white/[0.02] opacity-20 cursor-default' : 'hover:bg-white/10 hover:backdrop-blur-md'}
                ${selected && cell.isCurrentMonth && !isStart && !isEnd ? 'bg-white/5 backdrop-blur-md border border-white/10 text-white' : ''}
                ${!selected && cell.isCurrentMonth ? 'bg-[#1c1b1b]/60 backdrop-blur-sm border border-white/5 text-[#e5e2e1]' : ''}
                ${(isStart || isEnd) && cell.isCurrentMonth ? 'bg-orange/90 backdrop-blur-md border border-orange/50 shadow-[0_8px_30px_rgba(242,101,34,0.3)] text-black font-bold scale-[1.02] z-10' : ''}
              `}
            >
              <span className={`font-body text-lg lg:text-2xl ${!cell.isCurrentMonth ? 'opacity-0' : ''}`}>{cell.day}</span>

              {label && (
                <span className={`absolute top-1 lg:top-2 left-1 lg:left-2 text-[8px] font-bold opacity-70 ${isStart || isEnd ? 'text-black' : 'text-orange'}`}>
                  {label}
                </span>
              )}

              {/* Indicator dots for notes */}
              {hasNotes && cell.isCurrentMonth && (
                <span className={`absolute bottom-2 w-1.5 h-1.5 rounded-full ${isStart || isEnd ? 'bg-black' : 'bg-orange'}`}></span>
              )}
            </div>
          );
        })}
      </div>

      {/* Selection Status Bar */}
      {selection.start && (
        <>
          {/* Desktop Status Bar */}
          <div className="hidden lg:flex bg-surface-container-low h-20 items-center justify-between px-4 lg:px-8 mt-1 border-t border-surface-container-highest">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-orange flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-black" style={{ fontVariationSettings: "'FILL' 1" }}>calendar_month</span>
              </div>
              <div>
                <p className="font-label text-[10px] sm:text-xs uppercase tracking-widest text-white">
                  Selected: {new Date(selection.start).getDate()}{selection.end && selection.end !== selection.start ? `-${new Date(selection.end).getDate()}` : ''} {monthNames[currentMonth]} • {filteredNotes.length} note{filteredNotes.length !== 1 ? 's' : ''}
                </p>
                <p className="text-[8px] sm:text-[10px] text-[#9ca3af] font-label uppercase tracking-widest">
                  {selectedDaysCount} DAY{selectedDaysCount !== 1 ? 'S' : ''} • INTELLECTUAL PRODUCTION PHASE
                </p>
              </div>
            </div>
            <button
              onClick={() => setSelection({ start: null, end: null })}
              className="font-label text-xs uppercase tracking-widest text-orange transition-all duration-300 px-4 sm:px-6 py-2 bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 hover:border-white/20 rounded-xl shadow-lg"
            >
              CLEAR
            </button>
          </div>

          {/* Mobile Status Bar */}
          <section className="lg:hidden mt-4 px-8 py-6 bg-surface-container-low flex justify-between items-center rounded-xl border border-surface-container-highest">
            <div>
              <h3 className="font-headline italic text-xl text-white">Selected: {new Date(selection.start).getDate()}{selection.end && selection.end !== selection.start ? `-${new Date(selection.end).getDate()}` : ''} {monthNames[currentMonth]}</h3>
              <p className="font-label text-[10px] text-[#9ca3af] uppercase tracking-wider mt-1">{selectedDaysCount} DAY{selectedDaysCount !== 1 ? 'S' : ''} TOTAL</p>
            </div>
            <button
              onClick={() => setSelection({ start: null, end: null })}
              className="font-label font-bold text-orange text-xs tracking-widest px-4 py-2 hover:bg-white/10 transition-all duration-300 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl shadow-lg"
            >
              CLEAR
            </button>
          </section>
        </>
      )}
    </motion.div>
  );
}
