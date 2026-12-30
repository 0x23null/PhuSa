import React, { useEffect } from 'react';
import { Pressable, View, StyleSheet, useWindowDimensions } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { useAppState } from '@/state/AppStateContext';
import { colors } from '@/theme/tokens';
import { PhusaLogo } from '../PhusaLogo';

const RIDGE_COLORS = ['#f3c9a1', '#da7b49', '#4a2c1e'];

/**
 * Opening wave splash ported from src/animations/splashReveal.js.
 * Animates strictly transform (translateY, translateX, scale) and opacity.
 */
export function AppSplashOverlay() {
  const { width, height } = useWindowDimensions();
  const reduced = useReducedMotion();
  const ridgeH = height*.69;
  const { hydrated, splashVisible, dismissSplash } = useAppState();

  const overlayOp = useSharedValue(1);
  const logoOp = useSharedValue(0);
  const logoY = useSharedValue(12);
  const logoScale = useSharedValue(0.91);

  const r0Y = useSharedValue(ridgeH);
  const r1Y = useSharedValue(ridgeH);
  const r2Y = useSharedValue(ridgeH);
  const r0X = useSharedValue(0);
  const r1X = useSharedValue(-width * 0.25);
  const r2X = useSharedValue(0);

  useEffect(() => {
    if (!splashVisible || !hydrated) return;
    if (reduced) {
      dismissSplash();
      return;
    }

    overlayOp.value = 1;
    logoOp.value = 0;
    logoY.value = 12;
    logoScale.value = 0.91;

    r0Y.value = ridgeH;
    r1Y.value = ridgeH;
    r2Y.value = ridgeH;
    r0X.value = 0;
    r1X.value = -width * 0.25;
    r2X.value = 0;

    logoOp.value = withTiming(1, { duration: 360, easing: Easing.out(Easing.cubic) });
    logoY.value = withTiming(0, { duration: 360, easing: Easing.out(Easing.cubic) });
    logoScale.value = withTiming(1, { duration: 360, easing: Easing.out(Easing.cubic) });

    r0Y.value = withTiming(height*.22, { duration: 510, easing: Easing.out(Easing.cubic) });
    r1Y.value = withDelay(45, withTiming(height*.29, { duration: 510, easing: Easing.out(Easing.cubic) }));
    r2Y.value = withDelay(90, withTiming(height*.36, { duration: 510, easing: Easing.out(Easing.cubic) }));

    r0X.value = withTiming(-width * 0.28, { duration: 1000, easing: Easing.inOut(Easing.sin) });
    r1X.value = withTiming(0, { duration: 1000, easing: Easing.inOut(Easing.sin) });
    r2X.value = withTiming(-width * 0.28, { duration: 1000, easing: Easing.inOut(Easing.sin) });

    const retreat = setTimeout(() => {
      logoY.value = withTiming(-14, { duration: 220, easing: Easing.in(Easing.quad) });
      logoOp.value = withTiming(0, { duration: 220, easing: Easing.in(Easing.quad) });
      r0Y.value = withTiming(ridgeH, { duration: 400, easing: Easing.inOut(Easing.quad) });
      r1Y.value = withDelay(35, withTiming(ridgeH, { duration: 400, easing: Easing.inOut(Easing.quad) }));
      r2Y.value = withDelay(70, withTiming(ridgeH, { duration: 400, easing: Easing.inOut(Easing.quad) }));
    }, 620);

    const fade = setTimeout(() => {
      overlayOp.value = withTiming(0, { duration: 300, easing: Easing.out(Easing.quad) });
    }, 780);

    const done = setTimeout(() => {
      dismissSplash();
    }, 1100);

    return () => {
      clearTimeout(retreat);
      clearTimeout(fade);
      clearTimeout(done);
    };
  }, [hydrated, ridgeH, splashVisible, reduced, width, overlayOp, logoOp, logoY, logoScale, r0Y, r1Y, r2Y, r0X, r1X, r2X, dismissSplash]);

  const rootStyle = useAnimatedStyle(() => ({
    opacity: overlayOp.value,
  }));
  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOp.value,
    transform: [{ translateY: logoY.value }, { scale: logoScale.value }],
  }));
  const r0Style = useAnimatedStyle(() => ({
    transform: [{ translateX: r0X.value }, { translateY: r0Y.value }],
  }));
  const r1Style = useAnimatedStyle(() => ({
    transform: [{ translateX: r1X.value }, { translateY: r1Y.value }],
  }));
  const r2Style = useAnimatedStyle(() => ({
    transform: [{ translateX: r2X.value }, { translateY: r2Y.value }],
  }));

  if (!splashVisible) return null;

  const ridgeStyles = [r0Style, r1Style, r2Style];
  const waveW = width * 1.5;


  return (
    <Animated.View style={[styles.overlay, rootStyle]}>
      <Pressable
        style={styles.press}
        onPress={() => {
          overlayOp.value = withTiming(0, { duration: 120 });
          setTimeout(dismissSplash, 130);
        }}
        accessibilityLabel="Đang mở Phù Sa"
      >
        <Animated.View style={[logoStyle,{marginBottom:width*.20}]}>
          <PhusaLogo stacked width={148} color={colors.deepEarth} />
        </Animated.View>

        {RIDGE_COLORS.map((color, idx) => (
          <Animated.View
            key={color}
            pointerEvents="none"
            style={[styles.ridge, { width: waveW, height: ridgeH }, ridgeStyles[idx]]}
          >
            <Svg width={waveW} height={height*.10} viewBox="0 0 800 80" preserveAspectRatio="none">
              <Path d="M0 34 Q100 -21 200 34 T400 34 T600 34 T800 34 V80 H0Z" fill={color} />
            </Svg>
            <View style={{flex:1,marginTop:-1,backgroundColor:color}}/>
          </Animated.View>
        ))}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
    zIndex: 95,
    backgroundColor: colors.warmIvory,
  },
  press: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  ridge: {
    position: 'absolute',
    left: 0,
    bottom: 0,
  },
});
