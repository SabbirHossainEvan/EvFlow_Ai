import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";

export type AppearancePreference = "System" | "Light" | "Dark";

type ProfileSettingsValue = {
  name: string;
  email: string;
  appearance: AppearancePreference;
  notificationsEnabled: boolean;
  reminderTime: string;
  setProfile: (name: string, email: string) => void;
  setAppearance: (appearance: AppearancePreference) => void;
  setNotificationsEnabled: (enabled: boolean) => void;
  setReminderTime: (time: string) => void;
};

const ProfileSettingsContext = createContext<ProfileSettingsValue | null>(null);

export function ProfileSettingsProvider({ children }: { children: ReactNode }) {
  const [name, setName] = useState("Alex Morgan");
  const [email, setEmail] = useState("alex.morgan@example.com");
  const [appearance, setAppearance] = useState<AppearancePreference>("Dark");
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [reminderTime, setReminderTime] = useState("8:30 AM");

  const setProfile = useCallback((nextName: string, nextEmail: string) => {
    setName(nextName);
    setEmail(nextEmail);
  }, []);

  const value = useMemo(() => ({
    name,
    email,
    appearance,
    notificationsEnabled,
    reminderTime,
    setProfile,
    setAppearance,
    setNotificationsEnabled,
    setReminderTime,
  }), [name, email, appearance, notificationsEnabled, reminderTime, setProfile]);

  return <ProfileSettingsContext.Provider value={value}>{children}</ProfileSettingsContext.Provider>;
}

export function useProfileSettings() {
  const context = useContext(ProfileSettingsContext);
  if (!context) throw new Error("useProfileSettings must be used inside ProfileSettingsProvider");
  return context;
}
