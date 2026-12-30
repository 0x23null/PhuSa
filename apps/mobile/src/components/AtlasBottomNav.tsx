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

const motion = { duration: 340, easing: Easing.bezier(0.2, 0.82, 0.22, 1) };
const TabButton = Animated.createAnimatedComponent(Pressable);
function NavItem({
  tab,
  active,
  width,
  onSelectTab,
}: {
  tab: TabDef;
  active: boolean;
  width: number;
  onSelectTab: AtlasBottomNavProps['onSelectTab'];
}) {
  const tint = active ? '#382113' : '#FFF2E4';
  const size = useAnimatedStyle(() => ({ width: withTiming(width, motion) }));
  return (
    <TabButton
      accessibilityRole="tab"
      accessibilityLabel={tab.label}
      accessibilityState={{ selected: active }}
      onPress={() => {
        if (active) return;
        Haptics.selectionAsync().catch(() => {});
        onSelectTab(tab.key);
      }}
      style={[styles.tabBtn, size]}
    >
      <Icon name={tab.icon} size={20} color={tint} filled={active} />
      {active && (
        <Text adjustsFontSizeToFit numberOfLines={1} style={[styles.tabLabel, { color: tint }]}>
          {tab.label}
        </Text>
      )}
    </TabButton>
  );
}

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
  const slotWidth = Math.min(116, innerWidth * 0.42);
  const compactWidth = (innerWidth - slotWidth) / (TABS.length - 1);

  const indicatorX = useSharedValue(0);
  const askScale = useSharedValue(1);

  useEffect(() => {
    if (slotWidth <= 0) return;
    const target = activeIndex * compactWidth;
    indicatorX.value = reduced
      ? target
      : withTiming(target, {
          duration: 340,
          easing: Easing.bezier(0.2, 0.82, 0.22, 1),
        });
  }, [activeIndex, compactWidth, slotWidth, reduced, indicatorX]);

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
      style={[styles.outer, { paddingBottom: Math.max(12, insets.bottom + 8) }]}
    >
      <View style={styles.row} pointerEvents="box-none">
        <View style={styles.tabGroup} onLayout={onGroupLayout}>
          {slotWidth > 0 ? (
            <Animated.View
              pointerEvents="none"
              style={[styles.indicatorWrap, { width: slotWidth }, indicatorStyle]}
            >
              <LinearGradient
                colors={[colors.copperGlow, colors.copperBright]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.indicatorGradient}
              />
            </Animated.View>
          ) : null}

          {TABS.map((tab) => (
            <NavItem
              key={tab.key}
              tab={tab}
              active={tab.key === activeTab}
              width={tab.key === activeTab ? slotWidth : compactWidth}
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
    flexDirection: 'row',
    overflow: 'hidden',
    height: 48,
    borderRadius: 38,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    zIndex: 1,
  },
  tabLabel: {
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
