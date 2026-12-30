import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '@/components/Icon';
import { PressableScale } from '@/components/MotionPrimitives';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, tabularNums } from '@/theme/tokens';

export default function MyBookingsScreen() {
  const router = useRouter();
  const { bookings, cancelBooking, showToast } = useAppState();
  const upcoming = bookings.filter((b) => b.isUpcoming);
  const past = bookings.filter((b) => !b.isUpcoming);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <PressableScale onPress={() => router.back()} style={styles.backBtn}>
          <Icon name="arrow_back" size={20} color={colors.charcoal} />
        </PressableScale>
        <Text style={styles.title}>Lịch của tôi</Text>
        <PressableScale onPress={() => router.push('/class-schedule')} style={styles.addPill}>
          <Icon name="add" size={16} color={colors.warmIvory} />
          <Text style={styles.addText}>Đặt thêm</Text>
        </PressableScale>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Sắp tới</Text>
        {upcoming.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>Chưa có lịch hẹn nào sắp tới.</Text>
          </View>
        ) : (
          upcoming.map((b) => (
            <View key={b.id} style={styles.card}>
              <View style={styles.topRow}>
                <Text style={[styles.time, tabularNums]}>{b.timeLabel}</Text>
                <View
                  style={[
                    styles.pill,
                    b.statusTone === 'sage' ? styles.pillSage : styles.pillClay,
                  ]}
                >
                  <Text
                    style={[
                      styles.pillText,
                      b.statusTone === 'sage' ? { color: colors.darkOlive } : { color: colors.alluvialBrown },
                    ]}
                  >
                    {b.statusLabel}
                  </Text>
                </View>
              </View>
              <Text style={styles.cardTitle}>{b.title}</Text>
              <Text style={styles.cardSub}>{b.subtitle}</Text>
              <View style={styles.cardFoot}>
                <Text style={styles.freeText}>Huỷ miễn phí trước 2 giờ</Text>
                <PressableScale
                  onPress={() => {
                    cancelBooking(b.id);
                    showToast(`Đã huỷ ${b.title}`);
                  }}
                  style={styles.cancelBtn}
                >
                  <Text style={styles.cancelText}>Huỷ đặt</Text>
                </PressableScale>
              </View>
            </View>
          ))
        )}

        <Text style={[styles.sectionTitle, { marginTop: 8 }]}>Đã qua</Text>
        <View style={styles.pastCard}>
          {past.map((b, i) => (
            <View key={b.id} style={[styles.pastRow, i > 0 && styles.divider]}>
              <View style={{ flex: 1 }}>
                <Text style={styles.pastTitle}>{b.title}</Text>
                <Text style={[styles.cardSub, tabularNums]}>{b.timeLabel}</Text>
              </View>
              <Text
                style={[
                  styles.pastStatus,
                  b.statusTone === 'sage' && { color: colors.darkOlive },
                ]}
              >
                {b.statusLabel}
              </Text>
            </View>
          ))}
        </View>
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
  addPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radius.full,
    backgroundColor: colors.deepEarth,
  },
  addText: { fontFamily: fonts.bodySemiBold, fontSize: 12.5, color: colors.warmIvory },
  content: { paddingHorizontal: 20, paddingBottom: 32, gap: 12 },
  sectionTitle: { fontFamily: fonts.displayBold, fontSize: 17, color: colors.charcoal },
  emptyCard: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.outline,
    padding: 20,
    alignItems: 'center',
  },
  emptyText: { fontFamily: fonts.bodyRegular, fontSize: 14, color: colors.mutedText },
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmPaper,
    padding: 16,
    gap: 6,
  },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  time: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.alluvialBrown },
  pill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.full },
  pillSage: { backgroundColor: colors.oliveSoft },
  pillClay: { backgroundColor: 'rgba(212, 154, 115, 0.25)' },
  pillText: { fontFamily: fonts.bodySemiBold, fontSize: 11.5 },
  cardTitle: { fontFamily: fonts.displayBold, fontSize: 17, color: colors.charcoal },
  cardSub: { fontFamily: fonts.bodyRegular, fontSize: 13, color: colors.mutedText },
  cardFoot: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: colors.outlineSoft,
  },
  freeText: { fontFamily: fonts.bodyRegular, fontSize: 12, color: colors.mutedText },
  cancelBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.outline,
  },
  cancelText: { fontFamily: fonts.bodySemiBold, fontSize: 12.5, color: colors.danger },
  pastCard: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmPaper,
    overflow: 'hidden',
  },
  pastRow: { flexDirection: 'row', alignItems: 'center', padding: 15, gap: 10 },
  divider: { borderTopWidth: 1, borderTopColor: colors.outlineSoft },
  pastTitle: { fontFamily: fonts.bodySemiBold, fontSize: 14.5, color: colors.charcoal },
  pastStatus: { fontFamily: fonts.bodySemiBold, fontSize: 12.5, color: colors.mutedText },
});
