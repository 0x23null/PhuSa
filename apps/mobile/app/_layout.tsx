import { PlusJakartaSans_800ExtraBold } from '@expo-google-fonts/plus-jakarta-sans/800ExtraBold';
import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_500Medium } from '@expo-google-fonts/inter/500Medium';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { Inter_700Bold } from '@expo-google-fonts/inter/700Bold';
import { PlusJakartaSans_400Regular } from '@expo-google-fonts/plus-jakarta-sans/400Regular';
import { PlusJakartaSans_500Medium } from '@expo-google-fonts/plus-jakarta-sans/500Medium';
import { PlusJakartaSans_600SemiBold } from '@expo-google-fonts/plus-jakarta-sans/600SemiBold';
import { PlusJakartaSans_700Bold } from '@expo-google-fonts/plus-jakarta-sans/700Bold';
import { useFonts } from 'expo-font';
import { Stack, useRouter, usePathname } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GlobalWorkoutPill } from '@/components/GlobalWorkoutPill';
import { ToastBanner } from '@/components/ToastBanner';
import { AppSplashOverlay } from '@/components/skia/AppSplashOverlay';
import { AskRippleOverlay } from '@/components/skia/AskRippleOverlay';
import { FluidRevealOverlay } from '@/components/skia/FluidRevealOverlay';
import { SedimentRevealOverlay } from '@/components/skia/SedimentRevealOverlay';
import { AppStateProvider, useAppState } from '@/state/AppStateContext';
import { colors } from '@/theme/tokens';

SplashScreen.preventAutoHideAsync().catch(() => {});

function LaunchRoute() {
  const { hydrated, hasOnboarded, isSignedIn, splashVisible, showToast } = useAppState();
  const router = useRouter();
  const pathname = usePathname();
  const launched = React.useRef(false);
  const notified = React.useRef(false);
  useEffect(() => {
    if (!hydrated || launched.current) return;
    launched.current = true;
    if (pathname !== '/' || isSignedIn) return;
    if (!hasOnboarded) router.replace('/onboarding');
    else router.replace('/auth');
  }, [hydrated, hasOnboarded, isSignedIn, router, pathname]);
  useEffect(() => {
    if (!hydrated || splashVisible || notified.current) return;
    notified.current = true;
    if (!pathname.startsWith('/admin')) showToast('Giao diện quản trị chỉ xem được trên máy tính');
  }, [hydrated, splashVisible, showToast, pathname]);
  return null;
}

function AppShell() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.warmIvory },
          animation: 'fade_from_bottom',
        }}
      >
        <Stack.Screen name="(tabs)" options={{ animation: 'none' }} />
        <Stack.Screen name="onboarding" options={{ animation: 'fade' }} />
        <Stack.Screen name="auth" options={{ animation: 'fade' }} />
        {/* QR owns its ticket entrance. Avoid animating the entire route at the same time. */}
        <Stack.Screen name="qr-pass" options={{ animation: 'none', contentStyle: { backgroundColor: colors.deepEarthDarker } }} />
        <Stack.Screen name="renewal" options={{ contentStyle: { backgroundColor: colors.deepEarth } }} />
        <Stack.Screen name="pt-packages" options={{ contentStyle: { backgroundColor: colors.deepEarth } }} />
        <Stack.Screen name="assistant-hub" options={{ animation: 'fade' }} />
        <Stack.Screen name="active-workout" options={{ presentation: 'transparentModal', contentStyle: { backgroundColor: 'transparent' }, animation: 'none', gestureEnabled: false }} />
      </Stack>
      <LaunchRoute />
      <GlobalWorkoutPill />
      <AskRippleOverlay />
      <FluidRevealOverlay />
      <SedimentRevealOverlay />
      <AppSplashOverlay />
      <ToastBanner />
    </>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    PhuSaSymbolsOutlined: require('../assets/fonts/phusa-symbols-outlined.ttf'),
    PhuSaSymbolsFilled: require('../assets/fonts/phusa-symbols-filled.ttf'),
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <AppStateProvider>
          <AppShell />
        </AppStateProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.warmIvory,
  },
});
