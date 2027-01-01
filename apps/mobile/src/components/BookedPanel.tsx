import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { LinearTransition, useReducedMotion } from 'react-native-reanimated';

import { PressableScale } from '@/components/MotionPrimitives';
import { savedPtWarning } from '@/data/ptHours';
import { classWarning } from '@/data/classHours';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, tabularNums } from '@/theme/tokens';

export default function BookedPanel() {
  const { activeWorkout, classes, bookings, cancelBooking, showToast } = useAppState();
  const reduced = useReducedMotion();
  const upcoming = bookings.filter((b) => b.isUpcoming);
  const past = bookings.filter((b) => !b.isUpcoming);

  return (
    <ScrollView
      contentContainerStyle={[styles.content, activeWorkout?.minimized && { paddingBottom: 206 }]}
    >
      <Text style={styles.sectionTitle}>Sắp tới</Text>
      {upcoming.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyText}>Chưa có lịch hẹn nào sắp tới.</Text>
        </View>
      ) : (
        upcoming.map((b) => {
          const slot = b.kind === 'class' && classes.find((c) => c.id === b.classId);
          const warning = b.kind === 'pt'
            ? savedPtWarning(b.title, b.timeLabel)
            : slot && classWarning(slot.dayIndex, slot.time);
          return (
            <Animated.View layout={reduced ? undefined : LinearTransition.duration(260)} key={b.id} style={styles.card}>
              <View style={styles.topRow}>
                <Text style={[styles.time, tabularNums]}>{b.timeLabel}</Text>
              </View>
              <Text style={styles.cardTitle}>{b.title}</Text>
              <Text style={styles.cardSub}>{b.subtitle}</Text>
              {warning ? <Text style={[styles.cardSub, { color: colors.alluvialBrown }]}>{warning}</Text> : null}
              <View style={styles.cardFoot}>
                <Text style={styles.freeText}>{b.statusLabel}</Text>
                <PressableScale
                  accessibilityRole="button"
                  accessibilityLabel={`Huỷ lịch ${b.title}, ${b.timeLabel}`}
                  onPress={() => {
                    cancelBooking(b.id);
                    showToast(`Đã huỷ ${b.title}`);
                  }}
                  style={styles.cancelBtn}
                >
                  <Text style={styles.cancelText}>Huỷ lịch</Text>
                </PressableScale>
              </View>
            </Animated.View>
          );
        })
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
              style={[styles.pastStatus, b.statusTone === 'sage' && { color: colors.darkOlive }]}
            >
              {b.statusLabel}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 20, paddingBottom: 124, gap: 12 },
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
    minHeight: 44,
    justifyContent: 'center',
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
