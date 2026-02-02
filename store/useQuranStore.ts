import { Surah } from '@/services/quranApi';
import { saveBookmarksToFirebase, saveLastReadToFirebase } from '@/services/syncService';
import { create } from 'zustand';

interface Bookmark {
    id: string;
    surahId: number;
    verseNumber: number;
    verseKey: string;
    timestamp: number;
    note?: string;
}

interface LastRead {
    surahId: number;
    verseNumber: number;
    verseKey: string;
    timestamp: number;
}

interface QuranState {
    surahs: Surah[];
    bookmarks: Bookmark[];
    lastRead: LastRead | null;

    // Actions
    setSurahs: (surahs: Surah[]) => void;
    addBookmark: (bookmark: Bookmark) => void;
    removeBookmark: (id: string) => void;
    setLastRead: (lastRead: LastRead) => void;
    setBookmarks: (bookmarks: Bookmark[]) => void;
    clearBookmarks: () => void;
}

export const useQuranStore = create<QuranState>((set, get) => ({
    surahs: [],
    bookmarks: [],
    lastRead: null,

    setSurahs: (surahs) => set({ surahs }),

    addBookmark: (bookmark) => {
        const newBookmarks = [...get().bookmarks, bookmark];
        set({ bookmarks: newBookmarks });
        saveBookmarksToFirebase(newBookmarks);
    },

    removeBookmark: (id) => {
        const newBookmarks = get().bookmarks.filter((b) => b.id !== id);
        set({ bookmarks: newBookmarks });
        saveBookmarksToFirebase(newBookmarks);
    },

    setLastRead: (lastRead) => {
        set({ lastRead });
        saveLastReadToFirebase(lastRead);
    },

    setBookmarks: (bookmarks) => set({ bookmarks }),

    clearBookmarks: () => {
        set({ bookmarks: [] });
        saveBookmarksToFirebase([]);
    },
}));
