import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import React, { ComponentRef, useEffect, useRef, useState } from 'react';
import { LayoutChangeEvent, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Rect } from 'react-native-svg';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, shadows } from '@/theme/tokens';
import { AssistantDot } from './AssistantDot';
import { Icon } from './Icon';
import { IconName } from './iconGlyphMap';

export type TabKey = 'index' | 'workout' | 'progress' | 'profile';

interface TabDef {
  key: TabKey;
  label: string;
  icon?: IconName;
  isProgressSvg?: boolean;
}

const TABS: TabDef[] = [
  { key: 'index', label: 'Trang chủ', icon: 'home' },
  { key: 'workout', label: 'Tập luyện', icon: 'fitness_center' },
  { key: 'progress', label: 'Tiến độ', isProgressSvg: true },
  { key: 'profile', label: 'Cá nhân', icon: 'person' },
];

interface AtlasBottomNavProps {
  activeTab: TabKey;
  onSelectTab: (key: TabKey) => void;
  onPressAsk: (cx: number, cy: number) => void;
}

/**
 * Floating Atlas bottom navigation matching web demo src/index.css (.atlas-bottom-nav).
 * Animates strictly transform (translateX, scale) and opacity.
 */
export function AtlasBottomNav({ activeTab, onSelectTab, onPressAsk }: AtlasBottomNavProps) {
  const insets = useSafeAreaInsets();
  const reduced = useReducedMotion();
  const { mascotMood, setMascotMood } = useAppState();
  const [groupWidth, setGroupWidth] = useState(0);
  const askRef = useRef<ComponentRef<typeof View>>(null);

  const activeIndex = Math.max(
    0,
    TABS.findIndex((t) => t.key === activeTab)
  );
  const innerWidth = Math.max(0, groupWidth - 10); // 5px border left & right
  const slotWidth = innerWidth / TABS.length;

  const indicatorX = useSharedValue(0);
  const askScale = useSharedValue(1);

  useEffect(() => {
    if (slotWidth <= 0) return;
    const target = activeIndex * slotWidth;
    indicatorX.value = reduced
      ? target
      : withTiming(target, {
          duration: 340,
          easing: Easing.bezier(0.2, 0.82, 0.22, 1),
        });
  }, [activeIndex, slotWidth, reduced, indicatorX]);

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: indicatorX.value }],
  }));

  const askScaleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: askScale.value }],
  }));

  const onGroupLayout = (e: LayoutChangeEvent) => {
    setGroupWidth(e.nativeEvent.layout.width);
  };

  const handleAskPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setMascotMood('thinking');
    askRef.current?.measureInWindow((x, y, w, h) => {
      onPressAsk(x + w / 2, y + h / 2);
    });
  };

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.outer,
        { paddingBottom: Math.max(12, insets.bottom + 8) },
      ]}
    >
      <View style={styles.row} pointerEvents="box-none">
        <View style={styles.tabGroup} onLayout={onGroupLayout}>
          {slotWidth > 0 ? (
            <Animated.View
              pointerEvents="none"
              style={[
                styles.indicatorWrap,
                { width: slotWidth },
                indicatorStyle,
              ]}
            >
              <LinearGradient
                colors={[colors.copperGlow, colors.copperBright]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.indicatorGradient}
              />
            </Animated.View>
          ) : null}

          {TABS.map((tab) => {
            const active = tab.key === activeTab;
            const tint = active ? '#382113' : '#FFF2E4';
            return (
              <Pressable
                key={tab.key}
                onPress={() => {
                  if (!active) {
                    Haptics.selectionAsync().catch(() => {});
                    onSelectTab(tab.key);
                  }
                }}
                style={styles.tabBtn}
                accessibilityRole="tab"
                accessibilityState={{ selected: active }}
                accessibilityLabel={tab.label}
              >
                {tab.isProgressSvg ? (
                  <Svg width={19} height={19} viewBox="0 0 24 24" fill="none">
                    <Rect
                      x="3.5"
                      y="13.5"
                      width="4"
                      height="7"
                      rx="1.6"
                      stroke={tint}
                      strokeWidth="1.9"
                      fill={active ? tint : 'none'}
                    />
                    <Rect
                      x="10"
                      y="9"
                      width="4"
                      height="11.5"
                      rx="1.6"
                      stroke={tint}
                      strokeWidth="1.9"
                      fill={active ? tint : 'none'}
                    />
                    <Rect
                      x="16.5"
                      y="4"
                      width="4"
                      height="16.5"
                      rx="1.6"
                      stroke={tint}
                      strokeWidth="1.9"
                      fill={active ? tint : 'none'}
                    />
                  </Svg>
                ) : (
                  <Icon
                    name={tab.icon || 'home'}
                    size={19}
                    color={tint}
                    filled={active}
                  />
                )}
                <Text
                  numberOfLines={1}
                  style={[
                    styles.tabLabel,
                    { color: tint, opacity: active ? 1 : 0.78 },
                  ]}
                >
                  {tab.label.replace('Trang chủ', 'Nhà').replace('Tập luyện', 'Tập')}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View ref={askRef} collapsable={false} style={styles.askWrap}>
          <Pressable
            onPressIn={() => {
              if (!reduced) askScale.value = withTiming(0.92, { duration: 90 });
            }}
            onPressOut={() => {
              if (!reduced) askScale.value = withTiming(1, { duration: 150 });
            }}
            onPress={handleAskPress}
            accessibilityRole="button"
            accessibilityLabel="Hỏi trợ lý Phù Sa"
          >
            <Animated.View style={[styles.askBtn, askScaleStyle]}>
              <AssistantDot size={54} mood={mascotMood} instanceId="atlas-nav" />
            </Animated.View>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 14,
    zIndex: 30,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    maxWidth: 410,
    width: '100%',
    alignSelf: 'center',
  },
  tabGroup: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 48,
    borderWidth: 5,
    borderColor: colors.deepEarth,
    backgroundColor: colors.deepEarth,
    position: 'relative',
    ...shadows.floatingNav,
  },
  indicatorWrap: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    borderRadius: 38,
    overflow: 'hidden',
  },
  indicatorGradient: {
    flex: 1,
    borderRadius: 38,
  },
  tabBtn: {
    flex: 1,
    height: 48,
    borderRadius: 38,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    zIndex: 1,
  },
  tabLabel: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 10,
    lineHeight: 12,
    letterSpacing: -0.2,
  },
  askWrap: {
    width: 56,
    height: 56,
  },
  askBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.floatingNav,
  },
});
