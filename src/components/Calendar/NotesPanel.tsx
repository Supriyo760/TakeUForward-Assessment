"use client";

import React, { useState } from "react";
import { format } from "date-fns";
import { useTheme } from "@/context/ThemeContext";
import { Trash2, Plus, StickyNote, Save } from "lucide-react";
import { Note } from "@/hooks/useNotesState";

type NotesPanelProps = {
  currentDate: Date;
  notes: Note[];
  onAddNote: (text: string, dateKey?: string, endDateKey?: string) => void;
  onDeleteNote: (id: string) => void;
  onClearSelection: () => void;
  selection: { start: Date | null; end: Date | null };
};

export const NotesPanel: React.FC<NotesPanelProps> = ({
  currentDate,
  notes,
  onAddNote,
  onDeleteNote,
  onClearSelection,
  selection,
}) => {
  const { theme } = useTheme();
  const [inputText, setInputText] = useState("");

  const handleAdd = () => {
    if (!inputText.trim()) return;
    const dateKey = selection.start ? format(selection.start, "yyyy-MM-dd") : undefined;
    const endDateKey = selection.end ? format(selection.end, "yyyy-MM-dd") : undefined;
    onAddNote(inputText, dateKey, endDateKey);
    setInputText("");
    onClearSelection();
  };

  return (
    <div className="notes-sidebar">
      <div className="notes-sidebar-inner">
        {/* Header */}
        <div className="notes-header">
          <div
            className="notes-icon-wrap"
            style={{ backgroundColor: `${theme.primaryColor}20` }}
          >
            <StickyNote size={16} style={{ color: theme.primaryColor }} />
          </div>
          <h2 className="notes-title">{format(currentDate, "MMMM")} Notes</h2>
        </div>

        {/* Input area */}
        <div className="notes-input-area">
          {selection.start && (
            <div
              className="selection-context"
              style={{ backgroundColor: `${theme.primaryColor}15`, color: theme.primaryColor }}
            >
              📌 {format(selection.start, "MMM d")}
              {selection.end && selection.end !== selection.start
                ? ` – ${format(selection.end, "MMM d")}`
                : ""}
            </div>
          )}
          <div className="textarea-wrapper">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Jot something down…"
              className="notes-textarea"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleAdd();
                }
              }}
            />
            <button
              onClick={handleAdd}
              disabled={!inputText.trim()}
              className={`add-note-btn ${inputText.trim() ? "visible" : ""}`}
              style={{ backgroundColor: theme.primaryColor }}
              title="Add note (Enter)"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>

        {/* Notes list */}
        <div className="notes-list">
          {notes.length === 0 ? (
            <div className="empty-notes">
              <div className="empty-notes-icon">🗒️</div>
              <div className="empty-notes-label">
                No notes for {format(currentDate, "MMMM")} yet.<br />
                Select a date and start writing!
              </div>
            </div>
          ) : (
            notes.map((note) => (
              <div
                key={note.id}
                className="note-item"
                style={{ borderLeftColor: theme.primaryColor }}
              >
                <div className="note-item-header">
                  {note.dateKey && (
                    <span className="note-date" style={{ color: theme.primaryColor }}>
                      {format(new Date(note.dateKey + "T12:00:00"), "MMM d")}
                      {note.endDateKey && note.endDateKey !== note.dateKey
                        ? ` – ${format(new Date(note.endDateKey + "T12:00:00"), "MMM d")}`
                        : ""}
                    </span>
                  )}
                  <button
                    onClick={() => onDeleteNote(note.id)}
                    className="delete-note"
                    title="Delete note"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
                <p className="note-text">{note.text}</p>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="notes-footer">
          <Save size={10} style={{ color: "#d1d5db" }} />
          Autosaved to localStorage
        </div>
      </div>
    </div>
  );
};
