import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Bookmark, LastRead } from '../types';

interface AppState {
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  bookmarks: Bookmark[];
  addBookmark: (bookmark: Bookmark) => void;
  removeBookmark: (surahNumber: number, ayahNumber: number) => void;
  lastRead: LastRead | null;
  setLastRead: (lastRead: LastRead) => void;
  audioPlayer: {
    isOpen: boolean;
    currentSurah: number | null;
    currentAyah: number | null;
    audioUrl: string | null;
    isPlaying: boolean;
    reciter: string;
  };
  setAudioPlayer: (state: Partial<AppState['audioPlayer']>) => void;
  language: 'fr' | 'en' | 'ar';
  setLanguage: (lang: 'fr' | 'en' | 'ar') => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      theme: 'light',
      setTheme: (theme) => set({ theme }),
      bookmarks: [],
      addBookmark: (bookmark) => set((state) => ({ bookmarks: [...state.bookmarks, bookmark] })),
      removeBookmark: (surah, ayah) => set((state) => ({
        bookmarks: state.bookmarks.filter(b => !(b.surahNumber === surah && b.ayahNumber === ayah))
      })),
      lastRead: null,
      setLastRead: (lastRead) => set({ lastRead }),
      audioPlayer: {
        isOpen: false,
        currentSurah: null,
        currentAyah: null,
        audioUrl: null,
        isPlaying: false,
        reciter: 'ar.alafasy', // Default reciter
      },
      setAudioPlayer: (state) => set((prev) => ({ audioPlayer: { ...prev.audioPlayer, ...state } })),
      language: 'fr',
      setLanguage: (language) => set({ language }),
    }),
    {
      name: 'quran-app-storage',
      partialize: (state) => ({ 
        theme: state.theme, 
        bookmarks: state.bookmarks, 
        lastRead: state.lastRead,
        language: state.language
      }),
    }
  )
);
