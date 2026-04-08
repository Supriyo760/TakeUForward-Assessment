"use client";

import React from "react";
import { SpiralBinder } from "./SpiralBinder";
import { HeroBanner } from "./HeroBanner";
import { MonthNavigation } from "./MonthNavigation";
import { CalendarGrid } from "./CalendarGrid";
import { NotesPanel } from "./NotesPanel";
import { format } from "date-fns";
import { useCalendarState } from "@/hooks/useCalendarState";

import { useNotesState } from "@/hooks/useNotesState";
import { useTheme } from "@/context/ThemeContext";
import "./Calendar.css";

export const Calendar: React.FC = () => {
  const { theme } = useTheme();
  const {
    currentDate,
    nextMonth,
    prevMonth,
    selection,
    clearSelection,
    handleDateClick,
    isInRange,
    isFlipping,
    jumpToDate,
  } = useCalendarState();

  const { notes, addNote, deleteNote } = useNotesState();
  
  // Filter notes to only show those matching current month/year
  const filteredNotes = React.useMemo(() => {
    const currentMonthStr = format(currentDate, "yyyy-MM");
    return notes.filter(note => note.dateKey?.startsWith(currentMonthStr));
  }, [notes, currentDate]);

  return (
    <div className="calendar-root">
      {/* Wall Hook & Binder Decoration */}
      <SpiralBinder />

      {/* Main Calendar Content */}
      <div className="calendar-main">
        <HeroBanner currentDate={currentDate} />
        
        <div style={{ position: "relative", flex: 1 }}>
          <MonthNavigation
            currentDate={currentDate}
            onNext={nextMonth}
            onPrev={prevMonth}
            onJump={jumpToDate}
          />
          <CalendarGrid
            currentDate={currentDate}
            selection={selection}
            onDateClick={handleDateClick}
            isInRange={isInRange}
            isFlipping={isFlipping}
          />
        </div>
      </div>

      {/* Responsive Notes Sidebar */}
      <div className="notes-sidebar">
        <NotesPanel
          currentDate={currentDate}
          notes={filteredNotes}
          onAddNote={addNote}
          onDeleteNote={deleteNote}
          onClearSelection={clearSelection}
          selection={selection}
        />
      </div>


      {/* Mobile-only theme overlay for visual consistency */}
      <div 
        className="mobile-theme-bar"
        style={{ backgroundColor: theme.primaryColor }}
      />
    </div>

  );
};

