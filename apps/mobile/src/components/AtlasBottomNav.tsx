import { LiquidIndicator, useLiquidIndicator, type LiquidShape } from './LiquidIndicator';
import { pillWidth, tabMotion } from './liquidMotion';
import { useIsFocused } from 'expo-router';
import * as Haptics from 'expo-haptics';
import React, { ComponentRef, useEffect, useRef, useState } from 'react';
import { LayoutChangeEvent, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
  withSpring,
  useDerivedValue,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, shadows } from '@/theme/tokens';
import { AssistantDot } from './AssistantDot';
import { Icon } from './Icon';
import { IconName } from './iconGlyphMap';

export type TabKey = 'index' | 'workout' | 'booking' | 'profile';

interface TabDef {
  key: TabKey;
  label: string;
  icon: IconName;
}

const TABS: TabDef[] = [
  { key: 'index', label: 'Trang chủ', icon: 'home' },
  { key: 'workout', label: 'Tập luyện', icon: 'fitness_center' },
  { key: 'booking', label: 'Đặt lịch', icon: 'calendar_month' },
  { key: 'profile', label: 'Cá nhân', icon: 'person' },
];

interface AtlasBottomNavProps {
  activeTab: TabKey;
  onSelectTab: (key: TabKey) => void;
  onPressAsk: (cx: number, cy: number) => void;
}

function NavItem({
  tab,
  index,
  target,
  width,
  x,
  shape,
  onSelectTab,
}: {
  tab: TabDef;
  index: number;
  target: number;
  width: number;
  x: number;
  shape: LiquidShape;
  onSelectTab: AtlasBottomNavProps['onSelectTab'];
}) {
  const active = index === target;
  const motion = useDerivedValue(() => tabMotion(shape.value, index, target));
  const travel = useAnimatedStyle(() => ({
    transform: [{ translateX: motion.value.offset }],
  }));
  const lift = useDerivedValue(() =>
    withSpring(active ? 1 : 0, { stiffness: 380, damping: 22, mass: 0.8 })
  );
  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: -lift.value }, { scale: 1 + 0.06 * lift.value }],
  }));
  const label = useAnimatedStyle(() => {
    const { reveal } = motion.value;
    return { opacity: reveal, transform: [{ translateX: (1 - reveal) * -5 }] };
  });
  const onPill = useAnimatedStyle(() => ({ opacity: motion.value.onPill ? 1 : 0 }));
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityLabel={tab.label}
      accessibilityState={{ selected: active }}
      onPress={() => {
        if (active) return;
        Haptics.selectionAsync().catch(() => {});
        onSelectTab(tab.key);
      }}
      style={[styles.tabBtn, { width, left: x }]}
    >
      <Animated.View pointerEvents="none" style={[styles.tabContent, travel]}>
        <Animated.View style={iconStyle}>
          <Icon name={tab.icon} size={22} color="#FFF2E4" filled={active} />
          <Animated.View style={[StyleSheet.absoluteFill, onPill]}>
            <Icon name={tab.icon} size={22} color="#382113" filled={active} />
          </Animated.View>
        </Animated.View>
        {active && (
          <Animated.Text adjustsFontSizeToFit numberOfLines={1} style={[styles.tabLabel, label]}>
            {tab.label}
          </Animated.Text>
        )}
      </Animated.View>
    </Pressable>
  );
}

export function AtlasBottomNav({ activeTab, onSelectTab, onPressAsk }: AtlasBottomNavProps) {
  const insets = useSafeAreaInsets();
  const reduced = useReducedMotion();
  const { mascotMood, setMascotMood, splashVisible, hydrated } = useAppState();
  const focused = useIsFocused();
  const launchReady = hydrated && !splashVisible;
  const launchProgress = useSharedValue(reduced || launchReady ? 1 : 0);
  useEffect(() => {
    if (reduced) launchProgress.value = 1;
    else if (!launchReady) launchProgress.value = 0;
    else launchProgress.value = withDelay(210, withTiming(1, { duration: 290, easing: Easing.out(Easing.cubic) }));
    return () => cancelAnimation(launchProgress);
  }, [launchReady, reduced, launchProgress]);
  const launchStyle = useAnimatedStyle(() => ({ opacity: launchProgress.value, transform: [{ translateY: (1 - launchProgress.value) * 12 }] }));
  const [groupWidth, setGroupWidth] = useState(0);
  const askRef = useRef<ComponentRef<typeof View>>(null);

  const activeIndex = Math.max(
    0,
    TABS.findIndex((t) => t.key === activeTab)
  );
  const innerWidth = Math.max(0, groupWidth - 10); // 5px border left & right
  const slotWidth = pillWidth(innerWidth);
  const compactWidth = (innerWidth - slotWidth) / (TABS.length - 1);

  const shape = useLiquidIndicator(activeIndex, innerWidth);
  const askScale = useSharedValue(1);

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
    <Animated.View
      pointerEvents={launchReady ? 'box-none' : 'none'}
      style={[styles.outer, { paddingBottom: Math.max(12, insets.bottom + 8) }, launchStyle]}
    >
      <View style={styles.row} pointerEvents="box-none">
        <View style={styles.tabGroup} onLayout={onGroupLayout}>
          {innerWidth > 0 && <LiquidIndicator width={innerWidth} shape={shape} />}
          {innerWidth > 0 &&
            TABS.map((tab, i) => (
              <NavItem
                key={tab.key}
                tab={tab}
                index={i}
                target={activeIndex}
                width={tab.key === activeTab ? slotWidth : compactWidth}
                x={i * compactWidth + (i > activeIndex ? slotWidth - compactWidth : 0)}
                shape={shape}
                onSelectTab={onSelectTab}
              />
            ))}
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
              <AssistantDot size={54} mood={mascotMood} instanceId="atlas-nav" awake={focused && launchReady} />
            </Animated.View>
          </Pressable>
        </View>
      </View>
    </Animated.View>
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
    maxWidth: 376,
    width: '100%',
    alignSelf: 'center',
  },
  tabGroup: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 48,
    borderWidth: 5,
    height: 58,
    borderColor: colors.deepEarth,
    backgroundColor: colors.deepEarth,
    position: 'relative',
    ...shadows.floatingNav,
  },
  tabBtn: {
    position: 'absolute',
    top: 0,
    height: 48,
  },
  tabContent: {
    flexDirection: 'row',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  tabLabel: {
    color: '#382113',
    fontFamily: fonts.bodySemiBold,
    fontSize: 13,
    flexShrink: 1,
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
