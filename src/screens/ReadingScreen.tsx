import AudioPlayer from '@/components/AudioPlayer';
import { fetchSurahs, fetchVerses, Verse } from '@/services/quranApi';
import { useAudioStore } from '@/store/useAudioStore';
import { useQuranStore } from '@/store/useQuranStore';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
    ActivityIndicator,
    Dimensions,
    FlatList,
    SafeAreaView,
    StatusBar,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

const { width } = Dimensions.get('window');

export default function ReadingScreen() {
    const { id, verse } = useLocalSearchParams<{ id: string; verse?: string }>();
    const router = useRouter();
    const [verses, setVerses] = useState<Verse[]>([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const flatListRef = useRef<FlatList>(null);

    const { surahs, addBookmark, setLastRead, setSurahs } = useQuranStore();
    const { loadAudio, playAudio, pauseAudio, isPlaying, currentVerseKey } = useAudioStore();

    const surah = surahs.find((s) => s.id === parseInt(id));

    useEffect(() => {
        if (surahs.length === 0) {
            fetchSurahs().then(setSurahs).catch(console.error);
        }
    }, [surahs.length]);

    useEffect(() => {
        if (id) {
            loadVerses();
        }
    }, [id]);

    // Auto-scroll to specific verse if provided
    useEffect(() => {
        if (verse && verses.length > 0) {
            const verseIndex = verses.findIndex(v => v.verse_number === parseInt(verse));
            if (verseIndex !== -1) {
                // Scroll to verse after a short delay
                setTimeout(() => {
                    flatListRef.current?.scrollToIndex({
                        index: verseIndex,
                        animated: true,
                        viewPosition: 0.2,
                    });
                }, 500);
            }
        }
    }, [verse, verses]);

    const loadVerses = async () => {
        try {
            setLoading(true);
            const data = await fetchVerses(parseInt(id), page);
            setVerses(data.verses);
        } catch (error) {
            console.error('Failed to load verses:', error);
        } finally {
            setLoading(false);
        }
    };

    const handlePlayAudio = async (verse: Verse) => {
        if (currentVerseKey === verse.verse_key && isPlaying) {
            await pauseAudio();
        } else {
            playVerseAtIndex(verses.indexOf(verse));
        }
    };

    const playVerseAtIndex = async (index: number) => {
        if (index < 0 || index >= verses.length) return;

        const verse = verses[index];
        const surahNum = verse.verse_key.split(':')[0].padStart(3, '0');
        const verseNum = verse.verse_key.split(':')[1].padStart(3, '0');
        const audioUrl = `https://everyayah.com/data/Alafasy_128kbps/${surahNum}${verseNum}.mp3`;

        await loadAudio(verse.verse_key, audioUrl, () => {
            // Auto-play next verse when finished
            playVerseAtIndex(index + 1);
        });
        await playAudio();
    };

    const handleBookmark = (verse: Verse) => {
        addBookmark({
            id: `${id}-${verse.verse_number}-${Date.now()}`,
            surahId: parseInt(id),
            verseNumber: verse.verse_number,
            verseKey: verse.verse_key,
            timestamp: Date.now(),
        });
    };

    const renderVerse = ({ item, index }: { item: Verse; index: number }) => {
        const isActive = currentVerseKey === item.verse_key;

        return (
            <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => handlePlayAudio(item)}
                className={`px-6 py-10 ${index !== verses.length - 1 ? 'border-b border-gray-800' : ''} ${isActive ? 'bg-white/5' : ''}`}
            >
                {/* Verse Number Label */}
                <Text className="text-amber-500 font-bold text-xs tracking-[0.2em] uppercase text-center mb-6">
                    VERSE {item.verse_number}
                </Text>

                {/* Arabic Text */}
                <Text
                    className={`text-center text-3xl mb-6 leading-[60px] ${isActive ? 'text-amber-400' : 'text-white'}`}
                    style={{ fontFamily: 'System', writingDirection: 'rtl' }}
                >
                    {item.text_uthmani || item.text_uthmani_simple || item.text_imlaei}
                </Text>

                {/* Translation */}
                <Text className="text-gray-400 text-lg leading-8 font-light text-center">
                    {item.translations?.[0]?.text}
                </Text>
            </TouchableOpacity>
        );
    };

    if (loading) {
        return (
            <View className="flex-1 bg-[#0F172A] items-center justify-center">
                <ActivityIndicator size="large" color="#F59E0B" />
            </View>
        );
    }

    return (
        <SafeAreaView className="flex-1 bg-[#0F172A]">
            <StatusBar barStyle="light-content" />
            <Stack.Screen options={{ headerShown: false }} />

            {/* Header */}
            <View className="flex-row items-center justify-between px-6 py-4 border-b border-gray-800">
                <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                    <FontAwesome name="angle-left" size={28} color="white" />
                </TouchableOpacity>

                <View className="items-center">
                    <Text className="text-white text-lg font-bold">Surah {surah?.name_simple}</Text>
                    <Text className="text-amber-500 text-xs font-bold tracking-widest uppercase mt-1">HIFZ MODE</Text>
                </View>

                <TouchableOpacity className="p-2 -mr-2">
                    <FontAwesome name="ellipsis-v" size={24} color="white" />
                </TouchableOpacity>
            </View>

            {/* Bismillah */}
            <View className="items-center py-8">
                <Text className="text-amber-500 text-2xl" style={{ fontFamily: 'System' }}>
                    بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
                </Text>
                <Text className="text-gray-500 text-xs mt-4 px-10 text-center leading-5">
                    In the name of Allah, the Entirely Merciful, the Especially Merciful.
                </Text>
            </View>

            <FlatList
                ref={flatListRef}
                data={verses}
                renderItem={renderVerse}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={{ paddingBottom: 180 }}
                showsVerticalScrollIndicator={false}
                onViewableItemsChanged={({ viewableItems }) => {
                    if (viewableItems.length > 0) {
                        const firstViewable = viewableItems[0].item as Verse;
                        setLastRead({
                            surahId: parseInt(id),
                            verseNumber: firstViewable.verse_number,
                            verseKey: firstViewable.verse_key,
                            timestamp: Date.now(),
                        });
                    }
                }}
                viewabilityConfig={{
                    itemVisiblePercentThreshold: 50,
                }}
                onScrollToIndexFailed={(info) => {
                    // Fallback: scroll to offset if index fails
                    flatListRef.current?.scrollToOffset({
                        offset: info.averageItemLength * info.index,
                        animated: true,
                    });
                }}
            />

            <AudioPlayer />
        </SafeAreaView>
    );
}
