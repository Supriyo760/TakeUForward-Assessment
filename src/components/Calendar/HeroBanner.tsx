"use client";

import React from "react";
import { useTheme } from "@/context/ThemeContext";
import { format } from "date-fns";

type HeroBannerProps = {
  currentDate: Date;
};

export const HeroBanner: React.FC<HeroBannerProps> = ({ currentDate }) => {
  const { theme } = useTheme();

  return (
    <div className="hero-banner">
      {/* Main Image */}
      <img
        src={theme.imageUrl}
        alt={theme.name}
        className="hero-image"
      />

      {/* Angular Color Banner */}
      <div 
        className="hero-overlay-large"
        style={{ backgroundColor: theme.primaryColor }}
      />

      {/* Decorative smaller triangle */}
      <div 
        className="hero-overlay-small"
        style={{ backgroundColor: theme.primaryColor }}
      />

      {/* Year & Month Text Overlay */}
      <div className="hero-text">
        <div className="hero-year">
          {format(currentDate, "yyyy")}
        </div>
        <div className="hero-month">
          {format(currentDate, "MMMM")}
        </div>
      </div>
    </div>
  );
};

