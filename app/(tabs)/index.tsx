import SearchModal from '@/components/SearchModal';
import { useAuth } from '@/hooks/useAuth';
import { Surah, fetchSurahs } from '@/services/quranApi';
import { useQuranStore } from '@/store/useQuranStore';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { BlurView } from 'expo-blur';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  RefreshControl,
  SafeAreaView,
  StatusBar,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { surahs, setSurahs, lastRead } = useQuranStore();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchVisible, setSearchVisible] = useState(false);


  const loadData = async () => {
    try {
      const data = await fetchSurahs();
      // Data is cached in store or updated
      if (data.length > 0) {
        setSurahs(data); // Update store
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Initial load check
  useEffect(() => {
    if (surahs.length === 0) {
      loadData();
    } else {
      setLoading(false);
    }

    // Sync Firebase data
    let unsubscribe: any;
    if (user) {
      unsubscribe = require('@/services/syncService').syncUserData();
    }
    return () => unsubscribe?.();
  }, [user]);

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };



  const lastReadSurah = lastRead ? surahs.find(s => s.id === lastRead.surahId) : null;

  const renderHeader = () => (
    <View className="px-6 pt-4 pb-6">
      {/* Top Bar */}
      <View className="flex-row items-center justify-between mb-10">
        <TouchableOpacity className="w-10">
          <BlurView intensity={20} tint="light" className="w-10 h-10 rounded-full items-center justify-center overflow-hidden border border-white/10">
            <FontAwesome name="bars" size={20} color="white" />
          </BlurView>
        </TouchableOpacity>

        <Text className="text-white text-2xl font-bold tracking-tight text-center flex-1">
          NurQuran
        </Text>

        <TouchableOpacity
          onPress={() => router.push('/profile')}
          className="w-10 items-end"
        >
          <View className="w-10 h-10 rounded-full bg-amber-500/20 items-center justify-center border border-white/10 overflow-hidden">
            <Image
              source={{ uri: user?.photoURL || 'file:///C:/Users/pc/.gemini/antigravity/brain/0e1204cc-425b-4dbe-a9ca-fdf170a92f5b/modern_muslim_avatar_1769883501070.png' }}
              className="w-full h-full"
            />
          </View>
        </TouchableOpacity>
      </View>

      {/* Greeting */}
      <View className="mb-10">
        <Text className="text-white text-[32px] font-bold mb-2">
          Salam, {user?.displayName?.split(' ')[0] || 'Emunot'}
        </Text>
        <Text className="text-amber-500 text-base font-medium opacity-80">
          "Indeed, the Quran is a guide for the righteous."
        </Text>
      </View>

      {/* Last Read Card - Liquid Glass Overhaul */}
      <View className="mb-10 rounded-[40px] overflow-hidden shadow-2xl shadow-black/80 border border-white/10">
        <Image
          source={{ uri: 'file:///C:/Users/pc/.gemini/antigravity/brain/0e1204cc-425b-4dbe-a9ca-fdf170a92f5b/islamic_art_bg_1769883469073.png' }}
          className="absolute inset-0 w-full h-full"
          resizeMode="cover"
        />
        <BlurView intensity={60} tint="dark" className="p-8">
          <View className="items-center mb-8">
            <BlurView intensity={30} tint="light" className="w-16 h-16 rounded-full items-center justify-center border border-white/20 overflow-hidden">
              <FontAwesome name="book" size={28} color="white" />
            </BlurView>
          </View>

          <View className="mb-6">
            <Text className="text-amber-500 text-xs font-bold tracking-[2px] uppercase mb-4">
              Last Read Progress
            </Text>

            <View className="flex-row items-center gap-3 mb-2">
              <Text className="text-white text-3xl font-bold">
                {lastReadSurah?.name_simple || 'Al-Baqarah'}
              </Text>
              <FontAwesome name="check-circle" size={18} color="#10B981" />
            </View>

            <Text className="text-amber-500/80 text-lg font-medium">
              {lastReadSurah?.translated_name.name || 'The Cow'} • Ayah {lastRead?.verseNumber || 15}
            </Text>
          </View>

          <View className="mb-2 flex-row justify-between items-center">
            <Text className="text-gray-300 text-sm font-medium">Progress Control</Text>
            <Text className="text-white text-sm font-bold">
              {lastReadSurah ? Math.round(((lastRead?.verseNumber || 0) / lastReadSurah.verses_count) * 100) : 5}% ({lastRead?.verseNumber || 15}/{lastReadSurah?.verses_count || 286})
            </Text>
          </View>

          {/* Progress Bar - Liquid Style */}
          <View className="h-2.5 bg-white/10 rounded-full mb-8 overflow-hidden border border-white/5">
            <View
              className="h-full bg-amber-500 rounded-full"
              style={{ width: lastReadSurah ? `${((lastRead?.verseNumber || 0) / lastReadSurah.verses_count) * 100}%` : '5%' }}
            />
          </View>

          <TouchableOpacity
            onPress={() => router.push(lastReadSurah ? `/surah/${lastReadSurah.id}` : `/surah/2`)}
            className="overflow-hidden rounded-[24px]"
          >
            <BlurView intensity={40} tint="light" className="bg-amber-500/90 py-5 items-center flex-row justify-center gap-3">
              <FontAwesome name="play" size={16} color="#0F172A" />
              <Text className="text-[#0F172A] font-bold text-lg">Continue Reading</Text>
            </BlurView>
          </TouchableOpacity>
        </BlurView>
      </View>

      <View className="flex-row justify-between items-center mb-6">
        <Text className="text-white text-2xl font-bold">Recommended Insights</Text>
        <TouchableOpacity onPress={() => router.push('/(tabs)/quran')}>
          <Text className="text-amber-500 text-sm font-bold uppercase tracking-wider">Explore All</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const surahInsights: Record<number, string> = {
    1: "The opening to divine guidance.",
    2: "The comprehensive foundation of faith.",
    3: "Strengthening faith and family.",
    4: "Justice and kindness for the vulnerable.",
    5: "Completing the divine favor.",
    6: "The oneness and power of Allah.",
    7: "Lessons from history for the wise.",
    18: "Protection and light in trials.",
    36: "The heart of the Quran.",
    67: "The dominion and majesty of Allah.",
  };

  const renderSurahItem = ({ item }: { item: Surah }) => (
    <TouchableOpacity
      className="flex-row items-center mb-6 mx-6 rounded-[32px] overflow-hidden border border-white/5 bg-[#1E293B]"
      onPress={() => router.push(`/surah/${item.id}`)}
    >
      <BlurView intensity={20} tint="dark" className="flex-row items-center p-4 flex-1">
        <View className="w-16 h-16 rounded-2xl overflow-hidden mr-4 border border-white/10 bg-white/5">
          <Image
            source={{ uri: 'file:///C:/Users/pc/.gemini/antigravity/brain/0e1204cc-425b-4dbe-a9ca-fdf170a92f5b/quran_reading_insight_1_1769883484615.png' }}
            className="w-full h-full opacity-60"
          />
          <View className="absolute inset-0 items-center justify-center">
            <Text className="text-amber-500 font-bold text-lg">{item.id}</Text>
          </View>
        </View>

        <View className="flex-1">
          <Text className="text-white text-lg font-bold">{item.name_simple}</Text>
          <Text className="text-gray-400 text-xs font-medium uppercase tracking-widest mb-1">
            {item.translated_name.name}
          </Text>
          <Text className="text-amber-500/80 text-[10px] font-bold">
            {surahInsights[item.id] || "Exploring divine secrets and wisdom."}
          </Text>
        </View>

        <FontAwesome name="chevron-right" size={14} color="#475569" className="mr-2" />
      </BlurView>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-[#0F172A]">
        <ActivityIndicator size="large" color="#F59E0B" />
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-[#0F172A]">
      <StatusBar barStyle="light-content" backgroundColor="#0F172A" />
      <FlatList
        data={surahs.slice(0, 10)}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderSurahItem}
        ListHeaderComponent={renderHeader}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#F59E0B" />
        }
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      />
      <SearchModal
        visible={searchVisible}
        onClose={() => setSearchVisible(false)}
      />
    </SafeAreaView>
  );
}
