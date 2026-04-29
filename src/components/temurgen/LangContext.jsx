import React, { createContext, useContext, useState } from "react";

const LangContext = createContext({ lang: "tr", setLang: () => {} });

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem("temurgen_lang") || "tr"; } catch { return "tr"; }
  });

  const handleSetLang = (l) => {
    setLang(l);
    try { localStorage.setItem("temurgen_lang", l); } catch {}
  };

  return (
    <LangContext.Provider value={{ lang, setLang: handleSetLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}