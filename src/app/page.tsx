"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import type { Note } from "../types";
import { getDaysInMonth, getFirstDayOfMonth, monthNames } from "../utils/date";
import CalendarHeader from "../components/CalendarHeader";
import Footer from "../components/Footer";
import SelectedNotesPanel from "../components/SelectedNotesPanel";
import NotesDrawer from "../components/NotesDrawer";
import CalendarGrid from "../components/CalendarGrid";

export default function CalendarPage() {
  const [currentYear, setCurrentYear] = useState(2026);
  const [currentMonth, setCurrentMonth] = useState(3); // 3 = April (0-indexed)

  const [selection, setSelection] = useState<{ start: string | null; end: string | null }>({
    start: null,
    end: null,
  });

  const [notes, setNotes] = useState<Note[]>([
    {
      id: "1",
      dateStr: "2026-04-01",
      timestamp: "14:00",
      content: "Drafting the primary narrative for 'Tuf_Calendar'. Focusing on the contrast between high-end editorial layouts and brutalist structures.",
    },
    {
      id: "2",
      dateStr: "2026-04-03",
      timestamp: "09:15",
      content: "Team meeting: Ensure all imagery adheres to the Noir aesthetic. No rounded corners allowed. The typography must remain the anchor of the brand identity.",
    }
  ]);

  const [isNotesDrawerOpen, setIsNotesDrawerOpen] = useState(false);
  const [newNoteContent, setNewNoteContent] = useState("");
  const [newNoteImage, setNewNoteImage] = useState<string | null>(null);


  // Grid calculations
  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);

  const gridCells = useMemo(() => {
    const cells = [];
    const prevMonthDays = getDaysInMonth(currentYear, currentMonth - 1);

    // Previous month padding
    for (let i = firstDay - 1; i >= 0; i--) {
      cells.push({ day: prevMonthDays - i, isCurrentMonth: false, dateStr: null });
    }

    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(i).padStart(2, "0")}`;
      cells.push({ day: i, isCurrentMonth: true, dateStr });
    }

    // Next month padding to fill rows
    const totalCells = cells.length;
    const nextCellsNeeded = Math.ceil(totalCells / 7) * 7 - totalCells;
    for (let i = 1; i <= nextCellsNeeded; i++) {
      cells.push({ day: i, isCurrentMonth: false, dateStr: null });
    }

    return cells;
  }, [currentYear, currentMonth, daysInMonth, firstDay]);

  // Selection Logic
  const handleDayClick = (dateStr: string | null) => {
    if (!dateStr) return;

    if (!selection.start || (selection.start && selection.end)) {
      setSelection({ start: dateStr, end: null });
      setIsNotesDrawerOpen(true);
    } else {
      // Logic to ensure start is before end
      const d1 = new Date(selection.start);
      const d2 = new Date(dateStr);
      if (d2 < d1) {
        setSelection({ start: dateStr, end: selection.start });
      } else {
        setSelection({ start: selection.start, end: dateStr });
      }
    }
  };

  const isSelected = (dateStr: string | null) => {
    if (!dateStr || !selection.start) return false;
    if (selection.start === dateStr) return true;
    if (selection.end === dateStr) return true;

    if (selection.start && selection.end) {
      return dateStr > selection.start && dateStr < selection.end;
    }
    return false;
  };

  const getDayLabel = (dateStr: string | null) => {
    if (!dateStr) return null;
    if (dateStr === selection.start) return "START";
    if (dateStr === selection.end) return "END";
    return null;
  };

  const selectedDaysCount = useMemo(() => {
    if (!selection.start) return 0;
    if (!selection.end) return 1;
    const startObj = new Date(selection.start);
    const endObj = new Date(selection.end);
    const diffTime = Math.abs(endObj.getTime() - startObj.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays + 1;
  }, [selection]);

  const handleSaveNote = () => {
    if ((!newNoteContent.trim() && !newNoteImage) || !selection.start) return;

    const newNote: Note = {
      id: Math.random().toString(36).substr(2, 9),
      dateStr: selection.start,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      content: newNoteContent,
      image: newNoteImage
    };

    setNotes([...notes, newNote]);
    setNewNoteContent("");
    setNewNoteImage(null);
  };

  const handleDeleteNote = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setNotes(notes.filter((n) => n.id !== id));
  };

  const filteredNotes = useMemo(() => {
    if (!selection.start) return [];
    if (!selection.end) return notes.filter(n => n.dateStr === selection.start);

    return notes.filter(n => n.dateStr >= (selection.start as string) && n.dateStr <= (selection.end as string))
      .sort((a, b) => a.dateStr.localeCompare(b.dateStr));
  }, [notes, selection]);

  return (
    <div className="min-h-screen bg-surface flex selection:bg-orange selection:text-black">
      {/* Main Content */}
      <main className="flex flex-col w-full min-h-screen relative overflow-hidden bg-surface border-none">

        <CalendarHeader />

        {/* Hero Section */}
        <header className="relative h-64 lg:h-[380px] w-full shrink-0 group">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
            alt="Brutalist architecture"
            className="w-full h-full object-cover grayscale brightness-50 contrast-125 transition-all duration-[2s] group-hover:brightness-75 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"></div>

          <div className="absolute bottom-8 left-8 lg:bottom-12 lg:left-12 pr-12 flex justify-between w-full items-end">
            <div>
              <h1 className="font-headline italic text-5xl lg:text-8xl tracking-tighter text-white">
                {monthNames[currentMonth]} <span className="not-italic font-headline text-orange">{currentYear}</span>
              </h1>
              <p className="font-body text-[10px] lg:text-xs uppercase tracking-[0.3em] text-orange font-bold mt-2 lg:mt-4">
                THE EDITORIAL CYCLE
              </p>
            </div>

            <div className="hidden lg:flex gap-4 z-20 absolute bottom-12 right-12">
              <button
                onClick={() => setCurrentMonth(prev => prev === 0 ? 11 : prev - 1)}
                className="w-14 h-14 flex items-center justify-center bg-white/5 backdrop-blur-md border border-white/10 hover:bg-orange hover:border-orange hover:text-black transition-all shadow-[0_8px_30px_rgba(0,0,0,0.2)] rounded-xl text-white hover:scale-105"
                aria-label="Previous Month"
              >
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button
                onClick={() => setCurrentMonth(prev => prev === 11 ? 0 : prev + 1)}
                className="w-14 h-14 flex items-center justify-center bg-white/5 backdrop-blur-md border border-white/10 hover:bg-orange hover:border-orange hover:text-black transition-all shadow-[0_8px_30px_rgba(0,0,0,0.2)] rounded-xl text-white hover:scale-105"
                aria-label="Next Month"
              >
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </div>
        </header>

        {/* Application Body */}
        <div className="flex-1 flex flex-col lg:flex-row relative z-10 w-full mb-20 lg:mb-0">

          {/* Left Side: Notes & Editorial Content */}
          <SelectedNotesPanel 
            isNotesDrawerOpen={isNotesDrawerOpen}
            setIsNotesDrawerOpen={setIsNotesDrawerOpen}
            filteredNotes={filteredNotes}
            selection={selection}
            handleDeleteNote={handleDeleteNote}
          />

          <CalendarGrid
            isNotesDrawerOpen={isNotesDrawerOpen}
            gridCells={gridCells}
            isSelected={isSelected}
            selection={selection}
            getDayLabel={getDayLabel}
            notes={notes}
            handleDayClick={handleDayClick}
            currentMonth={currentMonth}
            filteredNotes={filteredNotes}
            selectedDaysCount={selectedDaysCount}
            setSelection={setSelection}
          />
        </div>

        <Footer />
      </main>

      <NotesDrawer
        isNotesDrawerOpen={isNotesDrawerOpen}
        setIsNotesDrawerOpen={setIsNotesDrawerOpen}
        selection={selection}
        currentMonth={currentMonth}
        filteredNotes={filteredNotes}
        handleDeleteNote={handleDeleteNote}
        newNoteContent={newNoteContent}
        setNewNoteContent={setNewNoteContent}
        newNoteImage={newNoteImage}
        setNewNoteImage={setNewNoteImage}
        handleSaveNote={handleSaveNote}
      />
    </div>
  );
}
