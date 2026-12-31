import React, { useEffect } from 'react';
import { StyleSheet, Text } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useToastMessage } from '@/state/AppStateContext';
import { colors, fonts, radius, shadows } from '@/theme/tokens';

export function ToastBanner() {
  const insets = useSafeAreaInsets();
  const toastMessage = useToastMessage();
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(toastMessage ? 1 : 0, { duration: 180 });
  }, [toastMessage, progress]);

  const animStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: (1 - progress.value) * -14 }],
  }));

  if (!toastMessage) return null;

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.wrap,
        { top: Math.max(16, insets.top + 8) },
        animStyle,
      ]}
    >
      <Text style={styles.text}>{toastMessage}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    alignSelf: 'center',
    zIndex: 100,
    backgroundColor: colors.deepEarth,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: radius.full,
    maxWidth: '88%',
    ...shadows.elevated,
  },
  text: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 13,
    color: colors.warmIvory,
    textAlign: 'center',
  },
});
