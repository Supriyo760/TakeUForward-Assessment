"use client";

import { useState, useCallback } from "react";
import { addMonths, subMonths, isSameDay, isBefore, isAfter } from "date-fns";

export type DateRange = {
  start: Date | null;
  end: Date | null;
};

export function useCalendarState() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selection, setSelection] = useState<DateRange>({ start: null, end: null });
  const [isFlipping, setIsFlipping] = useState(false);

  const clearSelection = useCallback(() => {
    setSelection({ start: null, end: null });
  }, []);

  const nextMonth = useCallback(() => {
    setIsFlipping(true);
    setSelection({ start: null, end: null });
    setTimeout(() => {
      setCurrentDate((prev) => addMonths(prev, 1));
      setIsFlipping(false);
    }, 300); // Match the CSS animation duration
  }, []);

  const prevMonth = useCallback(() => {
    setIsFlipping(true);
    setSelection({ start: null, end: null });
    setTimeout(() => {
      setCurrentDate((prev) => subMonths(prev, 1));
      setIsFlipping(false);
    }, 300); // Match the CSS animation duration
  }, []);

  const handleDateClick = useCallback((date: Date) => {
    setSelection((prev) => {
      // If no start date, or both dates are already selected, start a new selection
      if (!prev.start || (prev.start && prev.end)) {
        return { start: date, end: null };
      }

      // If start date exists but no end date
      if (isSameDay(date, prev.start)) {
        // Deselect if same day
        return { start: null, end: null };
      }

      if (isBefore(date, prev.start)) {
        // If clicked date is before start date, make it the new start
        return { start: date, end: prev.start };
      }

      // Normal range selection
      return { ...prev, end: date };
    });
  }, []);

  const isInRange = useCallback((date: Date) => {
    if (!selection.start || !selection.end) return false;
    return (
      (isAfter(date, selection.start) && isBefore(date, selection.end)) ||
      isSameDay(date, selection.start) ||
      isSameDay(date, selection.end)
    );
  }, [selection]);

  const jumpToDate = useCallback((year: number, month: number) => {
    setIsFlipping(true);
    setSelection({ start: null, end: null });
    setTimeout(() => {
      setCurrentDate(new Date(year, month, 1));
      setIsFlipping(false);
    }, 300); // Match the CSS animation duration
  }, []);

  return {
    currentDate,
    nextMonth,
    prevMonth,
    selection,
    clearSelection,
    handleDateClick,
    isInRange,
    isFlipping,
    jumpToDate,
  };
}
