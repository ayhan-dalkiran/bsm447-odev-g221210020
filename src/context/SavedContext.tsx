import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

import type { Podcast } from '../navigation/types';

// The key the saved list is stored under in AsyncStorage
const STORAGE_KEY = 'saved-podcasts';

type SavedContextValue = {
  saved: Podcast[];
  isSaved(id: number): boolean;
  toggleSaved(podcast: Podcast): void;
};

// null until a SavedProvider supplies the real value
const SavedContext = createContext<SavedContextValue | null>(null);

// Holds the saved list for the whole app, so every screen sees the same data
export function SavedProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<Podcast[]>([]);

  // Empty dependency array: load the stored list only once, when the app starts
  useEffect(() => {
    async function loadSaved() {
      try {
        const json = await AsyncStorage.getItem(STORAGE_KEY);
        // getItem returns null when nothing has been saved yet
        if (json !== null) {
          setSaved(JSON.parse(json));
        }
      } catch {
        // Unreadable data: keep the empty list
      }
    }
    loadSaved();
  }, []);

  function isSaved(id: number) {
    return saved.some((p) => p.collectionId === id);
  }

  function toggleSaved(podcast: Podcast) {
    // Remove it if already saved, otherwise add it to the end
    const next = isSaved(podcast.collectionId)
      ? saved.filter((p) => p.collectionId !== podcast.collectionId)
      : [...saved, podcast];
    setSaved(next);
    // Written here, not in a useEffect watching saved, so the empty initial []
    // can never overwrite the stored list before loading finishes.
    // AsyncStorage only stores strings, so the array is turned into JSON text.
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {
      // Write failed: the list on screen is still correct until the app closes
    });
  }

  return (
    <SavedContext.Provider value={{ saved, isSaved, toggleSaved }}>
      {children}
    </SavedContext.Provider>
  );
}

// Screens call this to read the saved list and the functions
export function useSaved() {
  const value = useContext(SavedContext);
  // A missing provider would otherwise fail later with a confusing "cannot read property of null"
  if (value === null) {
    throw new Error('useSaved must be used inside SavedProvider');
  }
  return value;
}
