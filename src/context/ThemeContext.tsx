"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { THEMES, Theme } from "@/lib/themes";

type ThemeContextType = {
  theme: Theme;
  setTheme: (themeId: string) => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(THEMES[0]);

  // Apply CSS variables to root based on theme
  useEffect(() => {
    document.documentElement.style.setProperty("--theme-primary", theme.primaryColor);
    document.documentElement.style.setProperty("--theme-light", theme.lightBackground);
  }, [theme]);

  const setTheme = (themeId: string) => {
    const newTheme = THEMES.find((t) => t.id === themeId);
    if (newTheme) {
      setThemeState(newTheme);
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
