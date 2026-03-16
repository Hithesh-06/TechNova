"use client";

import React, { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { translations, type Language } from "@/lib/i18n/translations";

type TranslationSet = typeof translations[Language];

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationSet;
  lowDataMode: boolean;
  toggleLowDataMode: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  const [lowDataMode, setLowDataMode] = useState(false);

  const toggleLowDataMode = useCallback(() => {
    setLowDataMode(prev => !prev);
  }, []);

  const t = translations[language];

  return (
    <AppContext.Provider value={{ language, setLanguage, t, lowDataMode, toggleLowDataMode }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
}
