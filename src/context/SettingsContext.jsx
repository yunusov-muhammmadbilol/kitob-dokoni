import { createContext, useContext, useEffect, useState } from "react";

const SettingsContext = createContext();

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState({
    dark: false,
    fontSize: 16,
  });

  // LOAD (faqat 1 marta)
  useEffect(() => {
    const saved = localStorage.getItem("settings");
    if (saved) {
      setSettings(JSON.parse(saved));
    }
  }, []);

  // APPLY GLOBAL
  useEffect(() => {
    const root = document.documentElement;

    // 🌙 DARK MODE
    if (settings.dark) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }

    // 🔠 FONT SIZE
    root.style.setProperty("--font-size", `${settings.fontSize}px`);

    // SAVE
    localStorage.setItem("settings", JSON.stringify(settings));
  }, [settings]);

  return (
    <SettingsContext.Provider value={{ settings, setSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export const useSettings = () => useContext(SettingsContext);