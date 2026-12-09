import React, { useEffect, useMemo, useState } from "react";
import { LocaleContext } from "./localeContextValue";

const LOCALE_KEY = "portfolio-locale";

function getInitialLocale() {
  if (typeof window === "undefined") {
    return "pt-BR";
  }

  const storedLocale = window.localStorage.getItem(LOCALE_KEY);
  if (storedLocale === "pt-BR" || storedLocale === "en-US") {
    return storedLocale;
  }

  return window.navigator.language.startsWith("en") ? "en-US" : "pt-BR";
}

export function LocaleProvider({ children }) {
  const [locale, setLocale] = useState(getInitialLocale);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    document.documentElement.lang = locale;
    window.localStorage.setItem(LOCALE_KEY, locale);
  }, [locale]);

  const value = useMemo(
    () => ({
      locale,
      setLocale,
    }),
    [locale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}
