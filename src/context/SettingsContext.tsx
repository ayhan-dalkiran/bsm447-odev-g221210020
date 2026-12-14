import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

// The key the load mode is stored under in AsyncStorage
const STORAGE_KEY = 'load-on-scroll';

type SettingsContextValue = {
  loadOnScroll: boolean;
  setLoadOnScroll(value: boolean): void;
};

// null until a SettingsProvider supplies the real value
const SettingsContext = createContext<SettingsContextValue | null>(null);

// Holds the settings for the whole app, so the list and Ayarlar see the same value
export function SettingsProvider({ children }: { children: ReactNode }) {
  // false = "Daha fazla" button mode, true = load when scrolling to the end
  const [loadOnScroll, setLoadOnScrollState] = useState(false);

  // Empty dependency array: load the stored value only once, when the app starts
  useEffect(() => {
    async function loadSetting() {
      try {
        const value = await AsyncStorage.getItem(STORAGE_KEY);
        // getItem returns null when the setting has never been changed
        if (value !== null) {
          setLoadOnScrollState(value === 'true');
        }
      } catch {
        // Unreadable data: keep the default (button mode)
      }
    }
    loadSetting();
  }, []);

  function setLoadOnScroll(value: boolean) {
    setLoadOnScrollState(value);
    // Written here, not in a useEffect watching loadOnScroll, so the initial false
    // can never overwrite the stored value before loading finishes.
    // AsyncStorage only stores strings, so the boolean is stored as 'true' or 'false'.
    AsyncStorage.setItem(STORAGE_KEY, String(value)).catch(() => {
      // Write failed: the switch is still correct until the app closes
    });
  }

  return (
    <SettingsContext.Provider value={{ loadOnScroll, setLoadOnScroll }}>
      {children}
    </SettingsContext.Provider>
  );
}

// Screens call this to read and change the settings
export function useSettings() {
  const value = useContext(SettingsContext);
  // A missing provider would otherwise fail later with a confusing "cannot read property of null"
  if (value === null) {
    throw new Error('useSettings must be used inside SettingsProvider');
  }
  return value;
}
