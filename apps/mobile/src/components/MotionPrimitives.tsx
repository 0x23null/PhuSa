import React, { useEffect } from 'react';
import {
  Modal,
  Pressable,
  PressableProps,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius } from '@/theme/tokens';

/**
 * Tactile press wrapper animating strictly transform (scale).
 */
interface PressableScaleProps extends PressableProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  scaleTo?: number;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function PressableScale({
  children,
  style,
  scaleTo = 0.97,
  onPressIn,
  onPressOut,
  ...rest
}: PressableScaleProps) {
  const reduced = useReducedMotion();
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable style={[style, animStyle]}
      onPressIn={(e) => {
        if (!reduced) scale.value = withTiming(scaleTo, { duration: 100, easing: Easing.out(Easing.quad) });
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        if (!reduced) scale.value = withSpring(1, { damping: 18, stiffness: 280 });
        onPressOut?.(e);
      }}
      {...rest}
    >
      {children}
    </AnimatedPressable>
  );
}

/**
 * Calm entrance container animating strictly opacity + translateY.
 */
export function FadeSlideIn({
  children,
  delay = 0,
  offsetY = 14,
  ready = true,
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  offsetY?: number;
  ready?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const reduced = useReducedMotion();
  const progress = useSharedValue(reduced ? 1 : 0);

  useEffect(() => {
    if (reduced) {
      progress.value = 1;
      return;
    }
    if (!ready) {
      cancelAnimation(progress);
      progress.value = 0;
      return;
    }
    progress.value = withDelay(delay, withTiming(1, {
      duration: 340,
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    }));
    return () => cancelAnimation(progress);
  }, [delay, ready, reduced, progress]);

  const animStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: (1 - progress.value) * offsetY }],
  }));

  return <Animated.View style={[style, animStyle]}>{children}</Animated.View>;
}

/**
 * Bottom sheet modal animating strictly scrim opacity + panel translateY.
 */
type SheetProps = {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  dark?: boolean;
};

export function BottomSheetModal(props: SheetProps) {
  return props.visible ? <OpenSheet {...props} /> : null;
}

function OpenSheet({ onClose, children, dark = false }: SheetProps) {
  const insets = useSafeAreaInsets();
  const reduced = useReducedMotion();
  const progress = useSharedValue(reduced ? 1 : 0);

  useEffect(() => {
    progress.value = reduced
      ? 1
      : withTiming(1, { duration: 260, easing: Easing.bezier(0.2, 0.85, 0.25, 1) });
    return () => cancelAnimation(progress);
  }, [reduced, progress]);

  const scrimStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
  }));

  const panelStyle = useAnimatedStyle(() => ({
    opacity: 0.92 + progress.value * 0.08,
    transform: [{ translateY: (1 - progress.value) * 320 }],
  }));

  return (
    <Modal visible transparent animationType="none" onRequestClose={onClose} statusBarTranslucent>
      <View style={styles.sheetRoot}>
        <Animated.View style={[StyleSheet.absoluteFill, styles.scrim, scrimStyle]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityLabel="Đóng" />
        </Animated.View>
        <Animated.View
          style={[
            styles.panel,
            dark && styles.panelDark,
            { paddingBottom: Math.max(20, insets.bottom + 12) },
            panelStyle,
          ]}
        >
          <View style={[styles.handle, dark && styles.handleDark]} />
          {children}
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  sheetRoot: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  scrim: {
    backgroundColor: 'rgba(25, 24, 22, 0.45)',
  },
  panel: {
    backgroundColor: colors.warmPaper,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingHorizontal: 22,
    paddingTop: 10,
    maxHeight: '88%',
  },
  panelDark: {
    backgroundColor: colors.deepEarth,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 99,
    backgroundColor: colors.outline,
    marginBottom: 14,
  },
  handleDark: {
    backgroundColor: colors.richSoil,
  },
});
