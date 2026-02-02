import { Surah } from '@/services/quranApi';
import { useAudioStore } from '@/store/useAudioStore';
import { useQuranStore } from '@/store/useQuranStore';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';

export default function AudioPlayer() {
    const {
        isPlaying,
        currentVerseKey,
        position,
        duration,
        playAudio,
        pauseAudio,
        seekTo,
        isLoading
    } = useAudioStore();

    const { surahs } = useQuranStore();
    const [currentSurah, setCurrentSurah] = useState<Surah | undefined>(undefined);

    useEffect(() => {
        if (currentVerseKey) {
            const surahId = parseInt(currentVerseKey.split(':')[0]);
            const found = surahs.find(s => s.id === surahId);
            setCurrentSurah(found);
        }
    }, [currentVerseKey, surahs]);

    if (!currentVerseKey) {
        return null;
    }

    const formatTime = (milliseconds: number) => {
        const totalSeconds = Math.floor(milliseconds / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    };

    const progress = duration > 0 ? (position / duration) * 100 : 0;

    return (
        <View className="absolute bottom-6 left-4 right-4 bg-[#1E293B] rounded-[24px] p-5 shadow-2xl shadow-black border border-white/5">
            {/* Top Row: Art, Info, Main Controls */}
            <View className="flex-row items-center justify-between mb-4">
                <View className="flex-row items-center flex-1 gap-3">
                    {/* Album Art Placeholder */}
                    <View className="w-12 h-12 rounded-full bg-[#353025] items-center justify-center border border-amber-500/20">
                        <FontAwesome name="book" size={20} color="#F59E0B" />
                    </View>

                    <View className="flex-1">
                        <Text className="text-white text-base font-bold" numberOfLines={1}>
                            {currentSurah ? `Surah ${currentSurah.name_simple}` : 'Surah'}
                        </Text>
                        <Text className="text-amber-500 text-xs">
                            Mishary Rashid Alafasy
                        </Text>
                    </View>
                </View>

                {/* Main Controls */}
                <View className="flex-row items-center gap-2">
                    <TouchableOpacity className="p-2">
                        <FontAwesome name="step-backward" size={16} color="#9CA3AF" />
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={isPlaying ? pauseAudio : playAudio}
                        disabled={isLoading}
                        className="w-12 h-12 rounded-full bg-amber-500 items-center justify-center shadow-lg shadow-amber-500/20"
                    >
                        {isLoading ? (
                            <ActivityIndicator color="#0F172A" size="small" />
                        ) : (
                            <FontAwesome
                                name={isPlaying ? 'pause' : 'play'}
                                size={20}
                                color="#0F172A"
                                style={{ marginLeft: isPlaying ? 0 : 3 }}
                            />
                        )}
                    </TouchableOpacity>

                    <TouchableOpacity className="p-2">
                        <FontAwesome name="step-forward" size={16} color="#9CA3AF" />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Progress Bar */}
            <View className="h-1 bg-gray-700 rounded-full mb-2 overflow-hidden">
                <View
                    className="h-full bg-amber-500 rounded-full"
                    style={{ width: `${progress}%` }}
                />
            </View>

            {/* Time */}
            <View className="flex-row justify-between mb-4">
                <Text className="text-gray-500 text-[10px] font-medium">{formatTime(position)}</Text>
                <Text className="text-gray-500 text-[10px] font-medium">-{formatTime(duration - position)}</Text>
            </View>

            {/* Bottom Actions Row */}
            <View className="flex-row justify-between border-t border-white/5 pt-3">
                <TouchableOpacity className="flex-row items-center gap-2">
                    <FontAwesome name="retweet" size={14} color="#F59E0B" />
                    <Text className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Loop Verse</Text>
                </TouchableOpacity>

                <TouchableOpacity className="flex-row items-center gap-2">
                    <FontAwesome name="tachometer" size={14} color="#F59E0B" />
                    <Text className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">0.8x Speed</Text>
                </TouchableOpacity>

                <TouchableOpacity className="flex-row items-center gap-2">
                    <FontAwesome name="microphone" size={14} color="#F59E0B" />
                    <Text className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Recite</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
