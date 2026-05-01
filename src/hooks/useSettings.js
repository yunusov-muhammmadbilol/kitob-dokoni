import { useEffect, useState } from "react";

const defaultSettings = {
  dark: false,
  fontSize: 16,
};

export default function useSettings() {
  const [settings, setSettings] = useState(defaultSettings);

  // LOAD (1-marta ishlaydi)
  useEffect(() => {
    const saved = localStorage.getItem("settings");
    if (saved) {
      setSettings(JSON.parse(saved));
    }
  }, []);

  // APPLY + SAVE (HAR O‘ZGARGANDA)
  useEffect(() => {
    const root = document.documentElement;

    // 🌙 DARK MODE
    if (settings.dark) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }

    // 🔠 FONT SIZE GLOBAL
    root.style.setProperty("--font-size", `${settings.fontSize}px`);

    // 💾 SAVE LOCALSTORAGE (ENG MUHIM QISM)
    localStorage.setItem("settings", JSON.stringify(settings));
  }, [settings]);

  return [settings, setSettings];
}