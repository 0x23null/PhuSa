import { PlusJakartaSans_800ExtraBold } from '@expo-google-fonts/plus-jakarta-sans/800ExtraBold';
import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_500Medium } from '@expo-google-fonts/inter/500Medium';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { Inter_700Bold } from '@expo-google-fonts/inter/700Bold';
import { PlusJakartaSans_500Medium } from '@expo-google-fonts/plus-jakarta-sans/500Medium';
import { PlusJakartaSans_600SemiBold } from '@expo-google-fonts/plus-jakarta-sans/600SemiBold';
import { PlusJakartaSans_700Bold } from '@expo-google-fonts/plus-jakarta-sans/700Bold';
import { useFonts } from 'expo-font';
import { Stack, useRouter, usePathname } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { launchAssets } from '@/components/launchAssets';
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
  const { hydrated, demoResetOnLaunch, hasOnboarded, isSignedIn, splashVisible, showToast } = useAppState();
  const router = useRouter();
  const pathname = usePathname();
  const launched = React.useRef(false);
  const notified = React.useRef(false);
  useEffect(() => {
    if (!hydrated || launched.current) return;
    launched.current = true;
    // A freshly applied preview release deliberately starts from the demo
    // introduction even if the router restored the previous screen/deep link.
    if (demoResetOnLaunch) {
      if (pathname !== '/onboarding') router.replace('/onboarding');
      return;
    }
    if (pathname !== '/' || isSignedIn) return;
    if (!hasOnboarded) router.replace('/onboarding');
    else router.replace('/auth');
  }, [hydrated, demoResetOnLaunch, hasOnboarded, isSignedIn, router, pathname]);
  useEffect(() => {
    if (!hydrated || splashVisible || notified.current) return;
    notified.current = true;
    if (pathname.startsWith('/admin')) return;
    // Preserve the brief mobile-admin notice, but never cover the launch reveal.
    // If the user navigates before it appears, don't follow them with a stale toast.
    const timer = setTimeout(() => {
      showToast('Giao diện quản trị chỉ xem được trên máy tính');
    }, 900);
    return () => clearTimeout(timer);
  }, [hydrated, splashVisible, showToast, pathname]);
  return null;
}

function AppShell({ nativeReady }: { nativeReady: boolean }) {
  return (
    <AppSplashOverlay nativeReady={nativeReady}>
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
        <Stack.Screen name="auth" options={({ route }) => ({
          // The onboarding fluid already owns the whole transition. Skip the
          // concurrent stack fade only for that arrival, not direct login routes.
          animation: (route.params as { fluid?: string } | undefined)?.fluid === '1' ? 'none' : 'fade',
        })} />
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
      <ToastBanner />
    </AppSplashOverlay>
  );
}

export default function RootLayout() {
  // Begin local decoding alongside font registration and state hydration.
  useEffect(launchAssets.start, []);
  const [fontsLoaded, fontError] = useFonts({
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

  const [nativeReady, setNativeReady] = useState(false);
  const hideStarted = useRef(false);
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);
  const handoffNativeSplash = useCallback(() => {
    if (hideStarted.current) return;
    hideStarted.current = true;
    // The JS brand layer is already laid out before hiding the OS splash.
    // Starting its clock afterward avoids a cropped or skipped first beat.
    SplashScreen.hideAsync().catch(() => {}).finally(() => {
      if (mounted.current) setNativeReady(true);
    });
  }, []);
  useEffect(() => {
    if (nativeReady || (!fontsLoaded && !fontError)) return;
    const fallback = setTimeout(handoffNativeSplash, 1200);
    return () => clearTimeout(fallback);
  }, [nativeReady, fontsLoaded, fontError, handoffNativeSplash]);

  // Start reading local state while fonts load, including after an OTA.
  return (
    <AppStateProvider>
      {fontsLoaded || fontError ? (
        <GestureHandlerRootView onLayout={handoffNativeSplash} style={styles.root}>
          <SafeAreaProvider>
            <AppShell nativeReady={nativeReady} />
          </SafeAreaProvider>
        </GestureHandlerRootView>
      ) : null}
    </AppStateProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.warmIvory,
  },
});
