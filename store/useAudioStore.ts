import { Audio, AVPlaybackStatus } from 'expo-av';
import { create } from 'zustand';

interface AudioState {
    sound: Audio.Sound | null;
    isPlaying: boolean;
    currentVerseKey: string | null;
    currentAudioUrl: string | null;
    position: number;
    duration: number;
    isLoading: boolean;
    onFinish: (() => void) | null;

    // Actions
    loadAudio: (verseKey: string, audioUrl: string, onFinish?: () => void) => Promise<void>;
    playAudio: () => Promise<void>;
    pauseAudio: () => Promise<void>;
    stopAudio: () => Promise<void>;
    seekTo: (position: number) => Promise<void>;
    setPlaybackStatus: (status: AVPlaybackStatus) => void;
}

export const useAudioStore = create<AudioState>((set, get) => ({
    sound: null,
    isPlaying: false,
    currentVerseKey: null,
    currentAudioUrl: null,
    position: 0,
    duration: 0,
    isLoading: false,
    onFinish: null,

    loadAudio: async (verseKey: string, audioUrl: string, onFinish?: () => void) => {
        try {
            set({ isLoading: true, onFinish: onFinish || null });

            // Unload previous sound
            const { sound: currentSound } = get();
            if (currentSound) {
                await currentSound.unloadAsync();
            }

            // Configure audio mode
            await Audio.setAudioModeAsync({
                allowsRecordingIOS: false,
                staysActiveInBackground: true,
                playsInSilentModeIOS: true,
                shouldDuckAndroid: true,
                playThroughEarpieceAndroid: false,
            });

            // Load new sound
            const { sound: newSound } = await Audio.Sound.createAsync(
                { uri: audioUrl },
                { shouldPlay: false },
                (status) => get().setPlaybackStatus(status)
            );

            set({
                sound: newSound,
                currentVerseKey: verseKey,
                currentAudioUrl: audioUrl,
                isLoading: false,
            });
        } catch (error) {
            console.error('Error loading audio:', error);
            set({ isLoading: false });
        }
    },

    playAudio: async () => {
        const { sound } = get();
        if (sound) {
            await sound.playAsync();
            set({ isPlaying: true });
        }
    },

    pauseAudio: async () => {
        const { sound } = get();
        if (sound) {
            await sound.pauseAsync();
            set({ isPlaying: false });
        }
    },

    stopAudio: async () => {
        const { sound } = get();
        if (sound) {
            await sound.stopAsync();
            await sound.unloadAsync();
            set({
                sound: null,
                isPlaying: false,
                currentVerseKey: null,
                currentAudioUrl: null,
                position: 0,
                duration: 0,
            });
        }
    },

    seekTo: async (position: number) => {
        const { sound } = get();
        if (sound) {
            await sound.setPositionAsync(position);
        }
    },

    setPlaybackStatus: (status: AVPlaybackStatus) => {
        if (status.isLoaded) {
            set({
                position: status.positionMillis,
                duration: status.durationMillis || 0,
                isPlaying: status.isPlaying,
            });

            // Auto-stop when finished
            if (status.didJustFinish) {
                set({ isPlaying: false, position: 0 });
                const { onFinish } = get();
                if (onFinish) onFinish();
            }
        }
    },
}));
