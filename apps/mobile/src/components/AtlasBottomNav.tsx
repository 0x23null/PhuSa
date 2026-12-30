import { LiquidIndicator, useLiquidIndicator, type LiquidShape } from './LiquidIndicator';
import * as Haptics from 'expo-haptics';
import React, { ComponentRef, useRef, useState } from 'react';
import { LayoutChangeEvent, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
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

const motion = { duration: 340, easing: Easing.bezier(0.2, 0.82, 0.22, 1) };
const TabButton = Animated.createAnimatedComponent(Pressable);
function NavItem({
  tab,
  active,
  width,
  x,
  shape,
  onSelectTab,
}: {
  tab: TabDef;
  active: boolean;
  width: number;
  x: number;
  shape: LiquidShape;
  onSelectTab: AtlasBottomNavProps['onSelectTab'];
}) {
  const position = useDerivedValue(() => withTiming(x, motion));
  const travel = useAnimatedStyle(() => ({ transform: [{ translateX: position.value }] }));
  const lift = useDerivedValue(() =>
    withSpring(active ? 1 : 0, { stiffness: 380, damping: 22, mass: 0.8 })
  );
  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: -1.6 * lift.value }, { scale: 1 + 0.12 * lift.value }],
  }));
  const label = useAnimatedStyle(() => {
    const remaining = Math.abs(shape.value.left - x);
    const reveal = Math.max(0, 1 - remaining / (width * 0.36));
    return { opacity: reveal, transform: [{ translateX: (1 - reveal) * -5 }] };
  });
  const light = useAnimatedStyle(() => {
    const center = position.value + (active ? width * 0.25 : width / 2);
    const { left, w, ax, bx } = shape.value;
    return {
      opacity:
        (center > left && center < left + w) ||
        Math.abs(center - ax) < 11 ||
        Math.abs(center - bx) < 7
          ? 1
          : 0,
    };
  });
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
      style={[styles.tabBtn, { width }, travel]}
    >
      <Animated.View style={iconStyle}>
        <Icon name={tab.icon} size={20} color="#5c4538" filled={active} />
        <Animated.View style={[StyleSheet.absoluteFill, light]}>
          <Icon name={tab.icon} size={20} color={colors.warmIvory} filled={active} />
        </Animated.View>
      </Animated.View>
      {active && (
        <Animated.Text adjustsFontSizeToFit numberOfLines={1} style={[styles.tabLabel, label]}>
          {tab.label}
        </Animated.Text>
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
  const slotWidth = Math.min(114, innerWidth * 0.42);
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
    <View
      pointerEvents="box-none"
      style={[styles.outer, { paddingBottom: Math.max(12, insets.bottom + 8) }]}
    >
      <View style={styles.row} pointerEvents="box-none">
        <View style={styles.tabGroup} onLayout={onGroupLayout}>
          {innerWidth > 0 && <LiquidIndicator width={innerWidth} shape={shape} />}
          {innerWidth > 0 &&
            TABS.map((tab, i) => (
              <NavItem
                key={tab.key}
                tab={tab}
                active={tab.key === activeTab}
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
    borderColor: '#fffaf3',
    backgroundColor: '#fffaf3',
    position: 'relative',
    boxShadow: '0 0 0 1px #673e2215, 0 6px 19px -4px #47281232, 0 1px 3px #44231212',
  },
  tabBtn: {
    position: 'absolute',
    left: 0,
    top: 0,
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
    color: colors.warmIvory,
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
