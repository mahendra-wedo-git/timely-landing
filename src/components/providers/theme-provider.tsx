"use client";

import React from "react";
import { ThemeProvider } from "next-themes";

export const AppThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ThemeProvider
    attribute="data-theme"
    themes={["light", "dark"]}
    defaultTheme="system"
    enableSystem
  >
    {children}
  </ThemeProvider>
);
