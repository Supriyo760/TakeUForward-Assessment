"use client";

import React, { useState, useRef, useEffect } from "react";
import { format } from "date-fns";
import { useTheme } from "@/context/ThemeContext";
import { ChevronLeft, ChevronRight, Palette, CalendarDays } from "lucide-react";
import { THEMES } from "@/lib/themes";

type MonthNavigationProps = {
  currentDate: Date;
  onNext: () => void;
  onPrev: () => void;
  onJump: (year: number, month: number) => void;
};

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export const MonthNavigation: React.FC<MonthNavigationProps> = ({
  currentDate,
  onNext,
  onPrev,
  onJump,
}) => {
  const { theme, setTheme } = useTheme();
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerYear, setPickerYear] = useState(currentDate.getFullYear());
  const pickerRef = useRef<HTMLDivElement>(null);

  // Keep picker year in sync when currentDate changes externally
  useEffect(() => {
    setPickerYear(currentDate.getFullYear());
  }, [currentDate]);

  // Close picker on outside click
  useEffect(() => {
    if (!pickerOpen) return;
    const handler = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setPickerOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [pickerOpen]);

  const handleMonthSelect = (monthIndex: number) => {
    onJump(pickerYear, monthIndex);
    setPickerOpen(false);
  };

  return (
    <div className="calendar-navigation">
      {/* Left: prev + month/year label */}
      <div className="nav-left">
        <button onClick={onPrev} className="nav-btn" aria-label="Previous Month">
          <ChevronLeft size={20} />
        </button>

        {/* Clickable month/year that opens the picker */}
        <div className="nav-month-picker-wrapper" ref={pickerRef}>
          <button
            className="nav-month-label"
            onClick={() => setPickerOpen((o) => !o)}
            title="Jump to month/year"
          >
            <span>{format(currentDate, "MMMM yyyy")}</span>
            <CalendarDays size={14} style={{ opacity: 0.5, marginLeft: "0.4rem" }} />
          </button>

          {pickerOpen && (
            <div className="month-picker-dropdown">
              {/* Year row */}
              <div className="picker-year-row">
                <button
                  className="picker-year-btn"
                  onClick={() => setPickerYear((y) => y - 1)}
                >
                  ‹
                </button>
                <span className="picker-year-label">{pickerYear}</span>
                <button
                  className="picker-year-btn"
                  onClick={() => setPickerYear((y) => y + 1)}
                >
                  ›
                </button>
              </div>

              {/* Month grid */}
              <div className="picker-months-grid">
                {MONTHS.map((m, i) => {
                  const isActive =
                    i === currentDate.getMonth() &&
                    pickerYear === currentDate.getFullYear();
                  return (
                    <button
                      key={m}
                      className={`picker-month-btn ${isActive ? "active" : ""}`}
                      style={isActive ? { backgroundColor: theme.primaryColor, color: "white" } : {}}
                      onClick={() => handleMonthSelect(i)}
                    >
                      {m}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right: next + theme selectors */}
      <div className="nav-right">
        <button onClick={onNext} className="nav-btn" aria-label="Next Month">
          <ChevronRight size={20} />
        </button>

        <div className="theme-selector">
          <Palette size={16} style={{ color: "#9ca3af" }} />
          {THEMES.map((t) => (
            <button
              key={t.id}
              onClick={() => setTheme(t.id)}
              className={`theme-dot ${theme.id === t.id ? "active" : ""}`}
              style={{ backgroundColor: t.primaryColor }}
              title={t.name}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
