import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '@/components/Icon';
import { PressableScale } from '@/components/MotionPrimitives';
import { PT_DAYS, PT_TIMES, TRAINERS } from '@/data/demoData';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, tabularNums } from '@/theme/tokens';

export default function PtBookingScreen() {
  const router = useRouter();
  const { ptRemaining, addPtBooking, showToast } = useAppState();
  const [openIdx, setOpenIdx] = useState<number>(0);
  const [selectedDayByPt, setSelectedDayByPt] = useState<Record<string, number>>({
    qa: 2,
    ml: 1,
    dt: 3,
  });
  const [selectedTimeByPt, setSelectedTimeByPt] = useState<Record<string, string>>({
    qa: '09:00',
    ml: '17:00',
    dt: '10:00',
  });
  const [bookedNote, setBookedNote] = useState<string | null>(null);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <PressableScale onPress={() => router.back()} style={styles.backBtn}>
          <Icon name="arrow_back" size={20} color={colors.charcoal} />
        </PressableScale>
        <Text style={styles.title}>Đặt lịch</Text>
        <PressableScale onPress={() => router.push('/my-bookings')} style={styles.minePill}>
          <Icon name="event_note" size={16} color={colors.charcoal} />
          <Text style={styles.mineText}>Lịch của tôi</Text>
        </PressableScale>
      </View>

      <View style={styles.segmentWrap}>
        <PressableScale onPress={() => router.replace('/class-schedule')} style={styles.segBtn}>
          <Text style={styles.segText}>Lịch lớp</Text>
        </PressableScale>
        <View style={[styles.segBtn, styles.segActive]}>
          <Text style={[styles.segText, styles.segTextActive]}>PT 1:1</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.packageBanner}>
          <View>
            <Text style={styles.bannerTitle}>Huấn luyện viên cá nhân</Text>
            <Text style={[styles.bannerSub, tabularNums]}>Còn {ptRemaining}/10 buổi PT</Text>
          </View>
          <PressableScale onPress={() => router.push('/pt-packages')} style={styles.buyBtn}>
            <Text style={styles.buyText}>Mua thêm</Text>
          </PressableScale>
        </View>

        {TRAINERS.map((pt, idx) => {
          const open = openIdx === idx;
          const dayIdx = selectedDayByPt[pt.id] ?? pt.defaultDayIdx;
          const timeVal = selectedTimeByPt[pt.id] ?? pt.defaultTime;

          return (
            <View key={pt.id} style={styles.trainerCard}>
              <PressableScale
                onPress={() => setOpenIdx(open ? -1 : idx)}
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
                <View style={styles.drawer}>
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
                          onPress={() => setSelectedDayByPt((prev) => ({ ...prev, [pt.id]: di }))}
                          style={[styles.dayBtn, active && styles.dayBtnActive]}
                        >
                          <Text
                            numberOfLines={1}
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
                      const slot = idx === 2 && ti === 2 ? '10:00' : t;
                      const disabled = ti === 0 || ti === 3;
                      const active = slot === timeVal;
                      return (
                        <PressableScale
                          key={slot}
                          disabled={disabled}
                          onPress={() =>
                            setSelectedTimeByPt((prev) => ({ ...prev, [pt.id]: slot }))
                          }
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
                    disabled={ptRemaining <= 0}
                    onPress={() => {
                      const ok = addPtBooking(pt.name, PT_DAYS[dayIdx], timeVal);
                      if (ok) {
                        const msg = `Đã đặt ${timeVal}, ${PT_DAYS[dayIdx]} với ${pt.name}.`;
                        setBookedNote(msg);
                        showToast(msg);
                      }
                    }}
                    style={[styles.confirmBtn, ptRemaining <= 0 && { opacity: 0.5 }]}
                  >
                    <Text style={styles.confirmText}>
                      {ptRemaining <= 0 ? 'Đã dùng hết gói PT' : 'Đặt buổi PT'}
                    </Text>
                  </PressableScale>

                  {bookedNote ? <Text style={styles.bookedNote}>{bookedNote}</Text> : null}
                </View>
              ) : null}
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.warmIvory },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  backBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: colors.outline,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontFamily: fonts.displayBold, fontSize: 19, color: colors.charcoal },
  minePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.outline,
  },
  mineText: { fontFamily: fonts.bodySemiBold, fontSize: 12, color: colors.charcoal },
  segmentWrap: {
    marginHorizontal: 20,
    marginBottom: 12,
    flexDirection: 'row',
    padding: 4,
    borderRadius: radius.full,
    backgroundColor: 'rgba(233, 216, 197, 0.72)',
  },
  segBtn: { flex: 1, minHeight: 38, borderRadius: radius.full, alignItems: 'center', justifyContent: 'center' },
  segActive: { backgroundColor: colors.deepEarth },
  segText: { fontFamily: fonts.bodySemiBold, fontSize: 13.5, color: colors.mutedText },
  segTextActive: { color: colors.warmIvory },
  content: { paddingHorizontal: 20, paddingBottom: 32, gap: 14 },
  packageBanner: {
    borderRadius: radius.lg,
    backgroundColor: colors.deepEarth,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bannerTitle: { fontFamily: fonts.displayBold, fontSize: 16, color: colors.warmIvory },
  bannerSub: { fontFamily: fonts.bodyMedium, fontSize: 13, color: colors.naturalClay, marginTop: 2 },
  buyBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.full,
    backgroundColor: colors.warmIvory,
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
    width: '31.5%',
    minHeight: 42,
    borderRadius: 14,
    backgroundColor: colors.oliveSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  slotBtnActive: { backgroundColor: '#495E3C' },
  slotDisabled: { backgroundColor: '#F4EEE7' },
  slotText: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: '#3C512F' },
  confirmBtn: {
    minHeight: 48,
    borderRadius: radius.full,
    backgroundColor: colors.deepEarth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmText: { fontFamily: fonts.bodySemiBold, fontSize: 14, color: colors.warmPaper },
  bookedNote: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12.5,
    color: colors.darkOlive,
    textAlign: 'center',
  },
});
