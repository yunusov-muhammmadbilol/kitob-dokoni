import { useSettings } from "../../context/SettingsContext";

function Settings() {
  const { settings, setSettings } = useSettings();

  return (
    <div className="settings">

      <h1>Settings</h1>

      {/* DARK MODE */}
      <div className="card">
        <h3>Dark Mode</h3>
        <button
          onClick={() =>
            setSettings({ ...settings, dark: !settings.dark })
          }
        >
          {settings.dark ? "OFF" : "ON"}
        </button>
      </div>

      {/* FONT SIZE */}
      <div className="card">
        <h3>Font Size ({settings.fontSize}px)</h3>

        <input
          type="range"
          min="10"
          max="70"
          value={settings.fontSize}
          onChange={(e) =>
            setSettings({
              ...settings,
              fontSize: Number(e.target.value),
            })
          }
        />
      </div>

    </div>
  );
}

export default Settings;