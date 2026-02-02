import FontAwesome from '@expo/vector-icons/FontAwesome';
import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import 'react-native-reanimated';
import '../global.css';

import { useColorScheme } from '@/components/useColorScheme';

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary
} from 'expo-router';

export const unstable_settings = {
  // Ensure that reloading on `/modal` keeps a back button present.
  initialRouteName: '(tabs)',
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    'Amiri': require('../assets/fonts/Amiri-Regular.ttf'),
    'Amiri-Bold': require('../assets/fonts/Amiri-Bold.ttf'),
    ...FontAwesome.font,
  });

  // Expo Router uses Error Boundaries to catch errors in the navigation tree.
  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return <RootLayoutNav />;
}

import { useQuranStore } from '@/store/useQuranStore';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { useRouter, useSegments } from 'expo-router';

function RootLayoutNav() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const segments = useSegments();
  const {
    setFontSize, setArabicFont,
    hasSeenIntro, setHasSeenIntro,
    setNotifications
  } = useQuranStore();

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const saved = await AsyncStorage.getItem('@nurquran_settings');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed.fontSize) setFontSize(parsed.fontSize);
          if (parsed.arabicFont) setArabicFont(parsed.arabicFont);
          if (parsed.hasSeenIntro !== undefined) setHasSeenIntro(parsed.hasSeenIntro);
          if (parsed.notifications !== undefined) setNotifications(parsed.notifications);
        }
      } catch (e) {
        console.error("Failed to load settings", e);
      }
    };
    loadSettings();
  }, []);

  useEffect(() => {
    // Wait for the next tick to ensure router is ready
    const timer = setTimeout(() => {
      const inIntroGroup = segments[0] === 'intro';

      if (!hasSeenIntro && !inIntroGroup) {
        router.replace('/intro');
      } else if (hasSeenIntro && inIntroGroup) {
        router.replace('/(tabs)');
      }
    }, 1);

    return () => clearTimeout(timer);
  }, [hasSeenIntro, segments]);

  return (
    <ThemeProvider value={DarkTheme}>
      <Stack>
        <Stack.Screen name="intro" options={{ headerShown: false, animation: 'fade' }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false, animation: 'fade' }} />
        <Stack.Screen name="surah/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
        <Stack.Screen name="profile" options={{ presentation: 'transparentModal', animation: 'fade', headerShown: false }} />
      </Stack>
    </ThemeProvider>
  );
}
