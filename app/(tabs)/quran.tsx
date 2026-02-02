import SearchModal from '@/components/SearchModal';
import { fetchSurahs, Surah } from '@/services/quranApi';
import { useQuranStore } from '@/store/useQuranStore';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Text, TouchableOpacity, View } from 'react-native';

export default function QuranScreen() {
    const [loading, setLoading] = useState(true);
    const [searchVisible, setSearchVisible] = useState(false);
    const { surahs, setSurahs } = useQuranStore();

    useEffect(() => {
        loadSurahs();
    }, []);

    const loadSurahs = async () => {
        try {
            setLoading(true);
            const data = await fetchSurahs();
            setSurahs(data);
        } catch (error) {
            console.error('Failed to load surahs:', error);
        } finally {
            setLoading(false);
        }
    };

    const renderSurah = ({ item }: { item: Surah }) => (
        <TouchableOpacity
            className="flex-row items-center justify-between p-5 mb-4 mx-6 rounded-3xl bg-[#1E293B] border border-white/5 active:bg-[#334155]"
            onPress={() => router.push(`/surah/${item.id}`)}
        >
            <View className="flex-row items-center flex-1 gap-4">
                {/* Number Badge */}
                <View className="w-10 h-10 items-center justify-center bg-[#0F172A] rounded-full border border-white/10">
                    <Text className="text-amber-500 font-bold">{item.id}</Text>
                </View>

                <View className="flex-1">
                    <Text className="text-lg font-bold text-white mb-0.5">
                        {item.name_simple}
                    </Text>
                    <Text className="text-xs font-medium text-gray-400 uppercase tracking-widest">
                        {item.translated_name.name} • {item.verses_count} Verses
                    </Text>
                </View>
            </View>

            <View className="items-end">
                <Text className="text-2xl text-amber-500 font-arabic" style={{ fontFamily: 'System' }}>
                    {item.name_arabic}
                </Text>
            </View>
        </TouchableOpacity>
    );

    if (loading) {
        return (
            <View className="flex-1 items-center justify-center bg-[#0F172A]">
                <ActivityIndicator size="large" color="#F59E0B" />
                <Text className="mt-4 text-gray-400 font-medium">Loading Surahs...</Text>
            </View>
        );
    }

    return (
        <View className="flex-1 bg-[#0F172A]">
            {/* Search Button Area */}
            <View className="px-6 py-6 border-b border-white/5">
                <TouchableOpacity
                    onPress={() => setSearchVisible(true)}
                    className="flex-row items-center bg-[#1E293B] rounded-[20px] px-5 py-4 border border-white/10"
                >
                    <FontAwesome name="search" size={18} color="#F59E0B" />
                    <Text className="ml-4 text-gray-400 text-base font-medium flex-1">
                        Search Surah, Verse (1.5)...
                    </Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={surahs}
                renderItem={renderSurah}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={{ paddingVertical: 24 }}
                showsVerticalScrollIndicator={false}
            />

            <SearchModal
                visible={searchVisible}
                onClose={() => setSearchVisible(false)}
            />
        </View>
    );
}
