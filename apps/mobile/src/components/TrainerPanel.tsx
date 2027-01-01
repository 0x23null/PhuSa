import { useRouter } from 'expo-router';
import React, { useLayoutEffect, useRef, useState } from 'react';
import { ScrollView, type ScrollViewInstance, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated, { LinearTransition, FadeInDown, Easing, useReducedMotion } from 'react-native-reanimated';
import { Icon } from '@/components/Icon';
import { PressableScale } from '@/components/MotionPrimitives';
import { PT_DAYS, TRAINERS } from '@/data/demoData';
import { trainerTimes, ptWarning, ptHolidayHours, ptConfirmLabel } from '@/data/ptHours';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, tabularNums } from '@/theme/tokens';

export default function TrainerPanel({ active }: { active: boolean }) {
  const router = useRouter();
  const { activeWorkout, bookings, ptRemaining, addPtBooking, showToast } = useAppState();
  const [openIdx, setOpenIdx] = useState<number>(0);
  const [selectedDayByPt, setSelectedDayByPt] = useState<Record<string, number>>({});
  const [selectedTimeByPt, setSelectedTimeByPt] = useState<Record<string, string>>({});
  const scroller = useRef<ScrollViewInstance>(null);
  const viewportHeight = useRef(0);
  const scrollY = useRef(0);
  const reveal = useRef<string | null>(null);
  const { width } = useWindowDimensions();
  const reduced = useReducedMotion();
  const openBottom = useRef(0);
  // A retained press handler cannot submit a selection from an earlier render.
  const live = useRef<object | null>(null);
  const selection = {};
  useLayoutEffect(() => {
    live.current = active ? selection : null;
    return () => { live.current = null; };
  });
  const bottomInset = activeWorkout?.minimized ? 206 : 124;

  function revealSelection() {
    if (!viewportHeight.current) return;
    const target = openBottom.current - viewportHeight.current + bottomInset + 8;
    if (target > scrollY.current) scroller.current?.scrollTo({ y: target, animated: !reduced });
  }

  return (
    <ScrollView
      ref={scroller}
      onLayout={(e) => { viewportHeight.current = e.nativeEvent.layout.height; }}
      onScroll={(e) => { scrollY.current = e.nativeEvent.contentOffset.y; }}
      scrollEventThrottle={16}
      contentContainerStyle={[styles.content, { paddingBottom: bottomInset, paddingHorizontal: width < 365 ? 14 : 20 }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.packageBanner}>
        <View>
          <Text style={[styles.bannerTitle, tabularNums]}>Còn {ptRemaining} buổi PT</Text>
        </View>
        <PressableScale onPress={() => router.push('/pt-packages')} style={styles.buyBtn}>
          <Text style={styles.buyText}>Mua thêm</Text>
        </PressableScale>
      </View>

      {TRAINERS.map((pt, idx) => {
        const open = openIdx === idx;
        const dayIdx = selectedDayByPt[pt.id] ?? pt.defaultDayIdx;
        const timeVal = selectedTimeByPt[pt.id] ?? pt.defaultTime;
        const day = PT_DAYS[dayIdx];
        const hours = ptHolidayHours(day);
        const warning = ptWarning(pt.name, day, timeVal);
        const booked = bookings.some(
          (b) =>
            b.isUpcoming &&
            b.title === 'PT 1:1 · ' + pt.name &&
            b.timeLabel === day + ' · ' + timeVal
        );
        const unavailable = !!warning || booked || ptRemaining <= 0;

        return (
          <Animated.View
            onLayout={(e) => {
              if (!open) return;
              const { y, height } = e.nativeEvent.layout;
              openBottom.current = y + height;
              if (!active || reveal.current !== pt.id || !viewportHeight.current) return;
              reveal.current = null;
              const visible = viewportHeight.current - bottomInset;
              const target = Math.min(y, y + height - visible + 8);
              if (target > scrollY.current || y < scrollY.current) {
                scroller.current?.scrollTo({ y: Math.max(0, y < scrollY.current ? y : target), animated: !reduced });
              }
            }}
            layout={reduced ? undefined : LinearTransition.duration(330).easing(Easing.bezier(0.2, 0.82, 0.22, 1))}
            key={pt.id}
            style={styles.trainerCard}
          >
            <PressableScale
              accessibilityRole="button"
              accessibilityState={{ expanded: open }}
              onPress={() => {
                live.current = null;
                reveal.current = open ? null : pt.id;
                setOpenIdx(open ? -1 : idx);
              }}
              style={styles.ptRow}
            >
              <View style={[styles.initials, open && styles.initialsActive]}>
                <Text style={[styles.initialsText, open && { color: colors.warmPaper }]}>
                  {pt.initials}
                </Text>
              </View>
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={styles.ptName}>
                  {pt.name} <Text style={styles.ptRating}>{pt.rating} ★</Text>
                </Text>
                <Text style={styles.ptFocus}>{pt.focus}</Text>
                <Text style={[styles.ptPrice, tabularNums]}>
                  {pt.price}/buổi · {PT_DAYS[dayIdx].split(' ')[0]} lúc {timeVal}
                </Text>
              </View>
              <Icon
                name={open ? 'expand_more' : 'chevron_right'}
                size={22}
                color={colors.mutedText}
              />
            </PressableScale>

            {open ? (
              <Animated.View entering={reduced ? undefined : FadeInDown.duration(270)} style={[styles.drawer, width < 365 && { paddingHorizontal: 10 }]}>
                <View style={styles.drawerHead}>
                  <Text style={styles.drawerTitle}>{hours ? 'Buổi PT · 60 phút' : 'Lịch trống'}</Text>
                  <Text style={styles.drawerSub}>{hours ? 'Mở cửa ' + hours : '60 phút/buổi'}</Text>
                </View>

                <View style={[styles.dayGrid, width < 365 && { gap: 4 }]}>
                  {PT_DAYS.map((d, di) => {
                    const active = di === dayIdx;
                    return (
                      <PressableScale
                        key={d}
                        accessibilityRole="button"
                        accessibilityState={{ selected: active }}
                        onPress={() => {
                          if (live.current !== selection) return;
                          live.current = null;
                          setSelectedDayByPt((prev) => ({ ...prev, [pt.id]: di }));
                          revealSelection();
                        }}
                        style={[styles.dayBtn, active && styles.dayBtnActive]}
                      >
                        <Text
                          numberOfLines={1}
                          adjustsFontSizeToFit
                          style={[styles.dayBtnText, active && { color: colors.warmPaper }]}
                        >
                          {d}
                        </Text>
                      </PressableScale>
                    );
                  })}
                </View>

                <View style={styles.timeGrid}>
                  {trainerTimes(pt.id).map((slot) => {
                    const disabled = !!ptWarning(pt.name, day, slot);
                    const active = slot === timeVal;
                    return (
                      <PressableScale
                        key={slot}
                        accessibilityRole="button"
                        accessibilityState={{ selected: active, disabled }}
                        disabled={disabled}
                        onPress={() => {
                          if (disabled || live.current !== selection) return;
                          live.current = null;
                          setSelectedTimeByPt((prev) => ({ ...prev, [pt.id]: slot }));
                          revealSelection();
                        }}
                        style={[
                          styles.slotBtn,
                          active && styles.slotBtnActive,
                          disabled && styles.slotDisabled,
                          disabled && active && styles.blockedSelection,
                        ]}
                      >
                        <Text
                          style={[
                            styles.slotText,
                            tabularNums,
                            active && { color: colors.white },
                            disabled && { color: active ? '#8b401f' : '#78685e', textDecorationLine: 'line-through' },
                          ]}
                        >
                          {slot}
                        </Text>
                      </PressableScale>
                    );
                  })}
                </View>

                <PressableScale
                  accessibilityRole="button"
                  accessibilityState={{ disabled: unavailable }}
                  disabled={unavailable}
                  onPress={() => {
                    if (unavailable || live.current !== selection) return;
                    if (addPtBooking(pt.name, day, timeVal)) {
                      live.current = null;
                      showToast(`Đã đặt ${timeVal}, ${day} với ${pt.name}.`);
                    }
                  }}
                  style={[styles.confirmBtn, unavailable && { backgroundColor: '#efe6da' }]}
                >
                  <Text accessibilityLiveRegion="polite" style={[styles.confirmText, unavailable && { color: '#685143' }]}>
                    {ptConfirmLabel(warning, booked, ptRemaining)}
                  </Text>
                </PressableScale>
              </Animated.View>
            ) : null}
          </Animated.View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 20, paddingBottom: 124, gap: 14 },
  packageBanner: {
    borderRadius: radius.lg,
    backgroundColor: colors.deepEarth,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bannerTitle: { fontFamily: fonts.displayBold, fontSize: 16, color: colors.warmIvory },
  bannerSub: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.naturalClay,
    marginTop: 2,
  },
  buyBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.full,
    backgroundColor: colors.copperGlow,
  },
  buyText: { fontFamily: fonts.bodySemiBold, fontSize: 12.5, color: colors.deepEarth },
  trainerCard: {
    backgroundColor: colors.warmPaper,
    borderWidth: 1,
    borderColor: '#DFD4C7',
    borderRadius: 22,
    overflow: 'hidden',
  },
  ptRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 15,
  },
  initials: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#EFE6DA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  initialsActive: { backgroundColor: '#3A281E' },
  initialsText: { fontFamily: fonts.displayBold, fontSize: 14, color: '#302019' },
  ptName: { fontFamily: fonts.displayBold, fontSize: 15, color: '#302019' },
  ptRating: { fontFamily: fonts.bodySemiBold, fontSize: 12, color: '#924422' },
  ptFocus: { fontFamily: fonts.bodyRegular, fontSize: 12.5, color: '#6E5F55' },
  ptPrice: { fontFamily: fonts.bodyMedium, fontSize: 12, color: '#6E5F55' },
  drawer: {
    borderTopWidth: 1,
    borderTopColor: colors.outlineSoft,
    padding: 14,
    gap: 12,
  },
  drawerHead: { flexDirection: 'row', flexWrap: 'wrap', gap: 4, justifyContent: 'space-between' },
  drawerTitle: { fontFamily: fonts.bodySemiBold, fontSize: 12.5, color: colors.charcoal },
  drawerSub: { fontFamily: fonts.bodyRegular, fontSize: 12, color: '#6E5F55' },
  dayGrid: { flexDirection: 'row', gap: 6 },
  dayBtn: {
    flex: 1,
    minHeight: 40,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DFD4C7',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 0,
  },
  dayBtnActive: { backgroundColor: colors.deepEarth, borderColor: colors.deepEarth },
  dayBtnText: { fontFamily: fonts.bodySemiBold, fontSize: 11, color: colors.charcoal },
  timeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  slotBtn: {
    width: '31%',
    minHeight: 42,
    borderRadius: 14,
    backgroundColor: colors.oliveSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  slotBtnActive: { backgroundColor: colors.darkOlive },
  blockedSelection: { backgroundColor: '#f8e4d5', borderWidth: 1, borderColor: '#bc704b' },
  slotDisabled: { backgroundColor: '#F4EEE7' },
  slotText: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.darkOlive },
  confirmBtn: {
    minHeight: 48,
    borderRadius: radius.full,
    backgroundColor: colors.deepEarth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmText: { textAlign: 'center', fontFamily: fonts.bodySemiBold, fontSize: 14, color: colors.warmPaper },
});
