import FontAwesome from '@expo/vector-icons/FontAwesome';
import React, { useState } from 'react';
import { ScrollView, Switch, Text, TouchableOpacity, View } from 'react-native';

export default function SettingsScreen() {
    const [darkMode, setDarkMode] = useState(false);
    const [notifications, setNotifications] = useState(true);
    const [arabicFont, setArabicFont] = useState('Uthmani');

    return (
        <ScrollView className="flex-1 bg-gray-50 dark:bg-gray-900">
            <View className="p-4">
                {/* App Settings */}
                <View className="mb-6">
                    <Text className="text-lg font-bold text-gray-900 dark:text-white mb-3">
                        App Settings
                    </Text>

                    <View className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden">
                        <View className="flex-row items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                            <View className="flex-row items-center">
                                <FontAwesome name="moon-o" size={20} color="#7F8C8D" />
                                <Text className="ml-3 text-base text-gray-900 dark:text-white">Dark Mode</Text>
                            </View>
                            <Switch value={darkMode} onValueChange={setDarkMode} />
                        </View>

                        <View className="flex-row items-center justify-between p-4">
                            <View className="flex-row items-center">
                                <FontAwesome name="bell-o" size={20} color="#7F8C8D" />
                                <Text className="ml-3 text-base text-gray-900 dark:text-white">Notifications</Text>
                            </View>
                            <Switch value={notifications} onValueChange={setNotifications} />
                        </View>
                    </View>
                </View>

                {/* Reading Settings */}
                <View className="mb-6">
                    <Text className="text-lg font-bold text-gray-900 dark:text-white mb-3">
                        Reading Settings
                    </Text>

                    <View className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden">
                        <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                            <View className="flex-row items-center">
                                <FontAwesome name="font" size={20} color="#7F8C8D" />
                                <Text className="ml-3 text-base text-gray-900 dark:text-white">Arabic Font</Text>
                            </View>
                            <View className="flex-row items-center">
                                <Text className="text-gray-600 dark:text-gray-400 mr-2">{arabicFont}</Text>
                                <FontAwesome name="chevron-right" size={16} color="#7F8C8D" />
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity className="flex-row items-center justify-between p-4">
                            <View className="flex-row items-center">
                                <FontAwesome name="text-height" size={20} color="#7F8C8D" />
                                <Text className="ml-3 text-base text-gray-900 dark:text-white">Font Size</Text>
                            </View>
                            <View className="flex-row items-center">
                                <Text className="text-gray-600 dark:text-gray-400 mr-2">Medium</Text>
                                <FontAwesome name="chevron-right" size={16} color="#7F8C8D" />
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* About */}
                <View className="mb-6">
                    <Text className="text-lg font-bold text-gray-900 dark:text-white mb-3">
                        About
                    </Text>

                    <View className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden">
                        <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                            <View className="flex-row items-center">
                                <FontAwesome name="info-circle" size={20} color="#7F8C8D" />
                                <Text className="ml-3 text-base text-gray-900 dark:text-white">About NurQuran</Text>
                            </View>
                            <FontAwesome name="chevron-right" size={16} color="#7F8C8D" />
                        </TouchableOpacity>

                        <TouchableOpacity className="flex-row items-center justify-between p-4">
                            <View className="flex-row items-center">
                                <FontAwesome name="heart-o" size={20} color="#7F8C8D" />
                                <Text className="ml-3 text-base text-gray-900 dark:text-white">Rate App</Text>
                            </View>
                            <FontAwesome name="chevron-right" size={16} color="#7F8C8D" />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Version */}
                <Text className="text-center text-sm text-gray-500 dark:text-gray-500 mt-4">
                    NurQuran v1.0.0
                </Text>
            </View>
        </ScrollView>
    );
}
