"use client";

import React, { useMemo } from "react";
import { format, isSameDay } from "date-fns";
import { getCalendarDays } from "@/lib/dateUtils";
import { useTheme } from "@/context/ThemeContext";

type CalendarGridProps = {
  currentDate: Date;
  selection: { start: Date | null; end: Date | null };
  onDateClick: (date: Date) => void;
  isInRange: (date: Date) => boolean;
  isFlipping: boolean;
};

const WEEKDAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

export const CalendarGrid: React.FC<CalendarGridProps> = ({
  currentDate,
  selection,
  onDateClick,
  isInRange,
  isFlipping,
}) => {
  const { theme } = useTheme();
  const days = useMemo(() => getCalendarDays(currentDate), [currentDate]);

  return (
    <div className={`calendar-grid-container ${isFlipping ? "flipping" : ""}`}>
      {/* Weekday headers */}
      <div className="weekday-header">
        {WEEKDAYS.map((day, i) => (
          <div
            key={day}
            className="weekday"
            style={{ color: (i === 5 || i === 6) ? theme.primaryColor : undefined }}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Date grid */}
      <div className="date-grid">
        {days.map((day, i) => {
          const isStart = selection.start && isSameDay(day.date, selection.start);
          const isEnd = selection.end && isSameDay(day.date, selection.end);
          const inRange = isInRange(day.date);

          return (
            <button
              key={i}
              onClick={() => onDateClick(day.date)}
              disabled={!day.isCurrentMonth}
              className={`date-cell ${day.isToday ? "today" : ""} ${
                inRange ? "in-range" : ""
              } ${isStart ? "range-start" : ""} ${isEnd ? "range-end" : ""} ${
                isStart && isEnd ? "range-solo" : ""
              }`}
              style={{
                backgroundColor: isStart || isEnd ? theme.primaryColor : (inRange ? theme.lightBackground : undefined),
              }}

            >
              <span className="date-text">
                {format(day.date, "d")}
              </span>

              {/* Holiday indicator */}
              {day.isHoliday && day.isCurrentMonth && (
                <div 
                  className="holiday-dot"
                  style={{ 
                    backgroundColor: isStart || isEnd ? "white" : theme.primaryColor,
                    animation: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite"
                  }}
                />
              )}
              
              {/* Tooltip for holiday */}
              {day.isHoliday && (
                <div className="holiday-tooltip">
                  {day.isHoliday.name}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

