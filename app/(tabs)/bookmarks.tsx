import { useQuranStore } from '@/store/useQuranStore';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import React from 'react';
import { Alert, FlatList, Text, TouchableOpacity, View } from 'react-native';

export default function BookmarksScreen() {
    const { bookmarks, removeBookmark } = useQuranStore();

    const handleDelete = (id: string) => {
        Alert.alert(
            'Delete Bookmark',
            'Are you sure you want to delete this bookmark?',
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Delete', style: 'destructive', onPress: () => removeBookmark(id) },
            ]
        );
    };

    const renderBookmark = ({ item }: { item: any }) => (
        <View className="p-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
            <View className="flex-row items-center justify-between">
                <View className="flex-1">
                    <Text className="text-base font-semibold text-gray-900 dark:text-white">
                        Surah {item.surahId} - Verse {item.verseNumber}
                    </Text>
                    <Text className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {item.verseKey}
                    </Text>
                    {item.note && (
                        <Text className="text-sm text-gray-700 dark:text-gray-300 mt-2 italic">
                            {item.note}
                        </Text>
                    )}
                </View>
                <TouchableOpacity onPress={() => handleDelete(item.id)} className="ml-4">
                    <FontAwesome name="trash" size={20} color="#E74C3C" />
                </TouchableOpacity>
            </View>
        </View>
    );

    if (bookmarks.length === 0) {
        return (
            <View className="flex-1 items-center justify-center bg-gray-50 dark:bg-gray-900">
                <FontAwesome name="bookmark-o" size={64} color="#BDC3C7" />
                <Text className="mt-4 text-lg text-gray-600 dark:text-gray-400">No bookmarks yet</Text>
                <Text className="mt-2 text-sm text-gray-500 dark:text-gray-500 text-center px-8">
                    Bookmark verses while reading to save them here
                </Text>
            </View>
        );
    }

    return (
        <View className="flex-1 bg-gray-50 dark:bg-gray-900">
            <FlatList
                data={bookmarks}
                renderItem={renderBookmark}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ paddingBottom: 20 }}
            />
        </View>
    );
}
