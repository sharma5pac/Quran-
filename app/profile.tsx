import { useAuth } from '@/hooks/useAuth';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, SafeAreaView, StatusBar, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
    const { user, signInWithGoogle, signOut } = useAuth();
    const router = useRouter();

    return (
        <SafeAreaView className="flex-1 bg-[#0F172A]">
            <StatusBar barStyle="light-content" />

            {/* Header */}
            <View className="px-6 py-4 flex-row items-center border-b border-gray-800">
                <TouchableOpacity onPress={() => router.back()} className="mr-4">
                    <FontAwesome name="arrow-left" size={24} color="white" />
                </TouchableOpacity>
                <Text className="text-white text-xl font-bold">My Account</Text>
            </View>

            <View className="flex-1 px-6 pt-10 items-center">
                {/* Avatar */}
                <View className="w-24 h-24 rounded-full bg-gray-700 items-center justify-center mb-6 overflow-hidden border-2 border-amber-500">
                    {user?.photoURL ? (
                        <Image source={{ uri: user.photoURL }} className="w-full h-full" />
                    ) : (
                        <FontAwesome name="user" size={48} color="#9CA3AF" />
                    )}
                </View>

                {/* Name */}
                <Text className="text-white text-2xl font-bold mb-1">
                    {user?.displayName || 'Guest User'}
                </Text>
                <Text className="text-gray-400 mb-10">
                    {user?.email || 'Sign in to sync your progress'}
                </Text>

                {/* Auth Actions */}
                {user ? (
                    <TouchableOpacity
                        onPress={signOut}
                        className="bg-red-600/10 border border-red-600 w-full py-4 rounded-xl items-center flex-row justify-center gap-3"
                    >
                        <FontAwesome name="sign-out" size={20} color="#EF4444" />
                        <Text className="text-red-500 font-bold text-lg">Sign Out</Text>
                    </TouchableOpacity>
                ) : (
                    <TouchableOpacity
                        onPress={signInWithGoogle}
                        className="bg-white w-full py-4 rounded-xl items-center flex-row justify-center gap-3"
                    >
                        <Image
                            source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg' }}
                            style={{ width: 24, height: 24 }}
                        />
                        {/* Fallback icon if SVG fails or use FontAwesome */}
                        <FontAwesome name="google" size={24} color="black" />
                        <Text className="text-black font-bold text-lg">Sign In with Google</Text>
                    </TouchableOpacity>
                )}

                {/* Settings Links */}
                <View className="w-full mt-10">
                    <TouchableOpacity className="flex-row items-center justify-between py-4 border-b border-gray-800">
                        <View className="flex-row items-center gap-4">
                            <View className="w-10 h-10 rounded-full bg-gray-800 items-center justify-center">
                                <FontAwesome name="cog" size={20} color="white" />
                            </View>
                            <Text className="text-white text-lg">Settings</Text>
                        </View>
                        <FontAwesome name="angle-right" size={20} color="gray" />
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}
