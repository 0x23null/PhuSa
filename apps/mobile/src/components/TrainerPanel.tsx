import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import { ScrollView, type ScrollViewInstance, StyleSheet, Text, View } from 'react-native';
import Animated, { LinearTransition, FadeInDown, Easing, useReducedMotion } from 'react-native-reanimated';
import { Icon } from '@/components/Icon';
import { PressableScale } from '@/components/MotionPrimitives';
import { PT_DAYS, PT_TIMES, TRAINERS } from '@/data/demoData';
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
  const reduced = useReducedMotion();
  const bottomInset = activeWorkout?.minimized ? 206 : 124;

  return (
    <ScrollView
      ref={scroller}
      onLayout={(e) => { viewportHeight.current = e.nativeEvent.layout.height; }}
      onScroll={(e) => { scrollY.current = e.nativeEvent.contentOffset.y; }}
      scrollEventThrottle={16}
      contentContainerStyle={[styles.content, { paddingBottom: bottomInset }]}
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
        const booked = bookings.some(
          (b) =>
            b.isUpcoming &&
            b.title === 'PT 1:1 · ' + pt.name &&
            b.timeLabel === PT_DAYS[dayIdx] + ' · ' + timeVal
        );

        return (
          <Animated.View
            onLayout={(e) => {
              if (!active || !open || reveal.current !== pt.id || !viewportHeight.current) return;
              reveal.current = null;
              const { y, height } = e.nativeEvent.layout;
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
              <Animated.View entering={reduced ? undefined : FadeInDown.duration(270)} style={styles.drawer}>
                <View style={styles.drawerHead}>
                  <Text style={styles.drawerTitle}>Lịch trống</Text>
                  <Text style={styles.drawerSub}>60 phút/buổi</Text>
                </View>

                <View style={styles.dayGrid}>
                  {PT_DAYS.map((d, di) => {
                    const active = di === dayIdx;
                    return (
                      <PressableScale
                        key={d}
                        accessibilityRole="button"
                        accessibilityState={{ selected: active }}
                        onPress={() => setSelectedDayByPt((prev) => ({ ...prev, [pt.id]: di }))}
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
                  {PT_TIMES.map((t, ti) => {
                    const slot = pt.id === 'dt' && ti === 2 ? '10:00' : t;
                    const disabled = ti === 0 || ti === 3;
                    const active = slot === timeVal;
                    return (
                      <PressableScale
                        key={slot}
                        accessibilityRole="button"
                        accessibilityState={{ selected: active, disabled }}
                        disabled={disabled}
                        onPress={() => setSelectedTimeByPt((prev) => ({ ...prev, [pt.id]: slot }))}
                        style={[
                          styles.slotBtn,
                          active && styles.slotBtnActive,
                          disabled && styles.slotDisabled,
                        ]}
                      >
                        <Text
                          style={[
                            styles.slotText,
                            tabularNums,
                            active && { color: colors.white },
                            disabled && { color: '#8A7972', textDecorationLine: 'line-through' },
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
                  accessibilityState={{ disabled: booked || ptRemaining <= 0 }}
                  disabled={booked || ptRemaining <= 0}
                  onPress={() => {
                    const ok = addPtBooking(pt.name, PT_DAYS[dayIdx], timeVal);
                    if (ok) {
                      const msg = `Đã đặt ${timeVal}, ${PT_DAYS[dayIdx]} với ${pt.name}.`;

                      showToast(msg);
                    }
                  }}
                  style={[styles.confirmBtn, (booked || ptRemaining <= 0) && { opacity: 0.6 }]}
                >
                  <Text style={styles.confirmText}>
                    {booked
                      ? 'Đã đặt buổi PT'
                      : ptRemaining <= 0
                        ? 'Đã dùng hết gói PT'
                        : 'Đặt buổi PT'}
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
  drawerHead: { flexDirection: 'row', justifyContent: 'space-between' },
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
    paddingHorizontal: 2,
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
  slotDisabled: { backgroundColor: '#F4EEE7' },
  slotText: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.darkOlive },
  confirmBtn: {
    minHeight: 48,
    borderRadius: radius.full,
    backgroundColor: colors.deepEarth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmText: { fontFamily: fonts.bodySemiBold, fontSize: 14, color: colors.warmPaper },
});
