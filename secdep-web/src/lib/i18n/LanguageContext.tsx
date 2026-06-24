"use client";

import React, { createContext, useContext, useState, useEffect, startTransition } from "react";
import { Locale, dictionaries } from "./dictionaries";

type Dictionary = typeof dictionaries.en;

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  dict: Dictionary;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  // Load locale from localStorage on mount
  useEffect(() => {
    const savedLocale = localStorage.getItem("secdep-locale") as Locale;
    if (savedLocale && (savedLocale === "en" || savedLocale === "hil")) {
      startTransition(() => {
        setLocaleState(savedLocale);
      });
    }
  }, []);

  const setLocale = (newLocale: Locale) => {
    console.log("Setting locale to:", newLocale);
    setLocaleState(newLocale);
    localStorage.setItem("secdep-locale", newLocale);
  };

  const dict = dictionaries[locale];

  return (
    <LanguageContext.Provider value={{ locale, setLocale, dict }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
