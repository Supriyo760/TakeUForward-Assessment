"use client";

import { useState, useEffect, useCallback } from "react";

export type Note = {
  id: string;
  text: string;
  dateKey?: string;    // Format: YYYY-MM-DD (start date)
  endDateKey?: string; // Format: YYYY-MM-DD (end date, for ranges)
};

export function useNotesState() {
  const [notes, setNotes] = useState<Note[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("calendar-notes");
    if (saved) {
      try {
        setNotes(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved notes", e);
      }
    }
  }, []);

  // Save to localStorage when notes change
  useEffect(() => {
    localStorage.setItem("calendar-notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = useCallback((text: string, dateKey?: string, endDateKey?: string) => {
    if (!text.trim()) return;
    const newNote: Note = {
      id: crypto.randomUUID(),
      text,
      dateKey,
      endDateKey,
    };
    setNotes((prev) => [...prev, newNote]);
  }, []);

  const deleteNote = useCallback((id: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  }, []);

  return {
    notes,
    addNote,
    deleteNote,
  };
}
