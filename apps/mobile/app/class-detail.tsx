import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '@/components/Icon';
import { PressableScale } from '@/components/MotionPrimitives';
import { classWarning } from '@/data/classHours';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, tabularNums } from '@/theme/tokens';

export default function ClassDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { activeWorkout, classes, toggleClassBooking, showToast } = useAppState();
  const cls = classes.find((c) => c.id === id);
  if (!cls) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.content}>
          <Text style={styles.title}>Không tìm thấy lớp này</Text>
          <PressableScale
            accessibilityRole="button"
            onPress={() => router.navigate({ pathname: '/booking', params: { section: '0' } })}
            style={[styles.primaryBtn, { flex: 0 }]}
          >
            <Text style={styles.primaryText}>Trở về lịch lớp nhóm</Text>
          </PressableScale>
        </View>
      </SafeAreaView>
    );
  }

  const warning = classWarning(cls.dayIndex, cls.time);
  const handleToggle = () => {
    if (warning && !cls.isBooked) return;
    const bookedNow = toggleClassBooking(cls.id);
    if (!bookedNow && !cls.isBooked) return;
    showToast(
      bookedNow
        ? cls.isFull
          ? `Đang chờ · ${cls.title}`
          : `Đã đặt chỗ lớp ${cls.title}`
        : `Đã huỷ đặt lớp ${cls.title}`
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <PressableScale accessibilityRole="button" accessibilityLabel="Quay lại" onPress={() => router.canGoBack() ? router.back() : router.navigate('/booking')} style={styles.backBtn}>
          <Icon name="arrow_back" size={20} color={colors.charcoal} />
        </PressableScale>
        <Text style={styles.title}>Chi tiết lớp</Text>
        <PressableScale
          onPress={() => router.navigate({ pathname: '/booking', params: { section: '2' } })}
        >
          <Text style={styles.link}>Lịch của tôi</Text>
        </PressableScale>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <View style={styles.badges}>
            <View style={styles.catBadge}>
              <Text style={styles.catText}>{cls.category}</Text>
            </View>
            <Text style={[styles.spots, tabularNums]}>
              {warning ? 'Ngưng nhận đặt chỗ' : cls.isFull ? 'Đã đầy' : `Còn ${cls.spotsLeft}/${cls.capacity} chỗ`}
            </Text>
          </View>
          <Text style={styles.className}>{cls.title}</Text>
          <Text style={[styles.time, tabularNums]}>
            {cls.dayLabel} · {cls.time}
          </Text>

          {warning ? <Text style={styles.spots}>{warning}</Text> : null}
          {cls.isBooked ? (
            <View style={styles.bookedRow}>
              <Icon name="check_circle" size={20} color={colors.darkOlive} filled />
              <Text style={styles.bookedText}>{cls.isFull ? 'Đang chờ' : 'Đã đặt chỗ'}</Text>
            </View>
          ) : null}
        </View>

        <View style={styles.card}>
          {[
            ['Huấn luyện viên', cls.instructor],
            ['Phòng tập', cls.room],
            ['Trình độ', cls.level],
          ].map(([lbl, val], i) => (
            <View key={lbl} style={[styles.infoRow, i > 0 && styles.divider]}>
              <Text style={styles.infoLabel}>{lbl}</Text>
              <Text style={styles.infoVal}>{val}</Text>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.noteTitle}>Chuẩn bị khi đến lớp</Text>
          <Text style={styles.noteBody}>Mang khăn và bình nước. Phòng có sẵn thảm tập.</Text>
        </View>

        <View style={styles.policyRow}>
          <Icon name="info" size={18} color={colors.alluvialBrown} />
          <Text style={styles.policyText}>Huỷ miễn phí trước giờ học ít nhất 2 tiếng.</Text>
        </View>
      </ScrollView>

      <View style={[styles.footer, activeWorkout?.minimized && { paddingBottom: 96 }]}>
        {cls.isBooked ? (
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <PressableScale onPress={handleToggle} style={styles.cancelBtn}>
              <Text style={styles.cancelText}>Huỷ đặt</Text>
            </PressableScale>
            <PressableScale
              onPress={() => router.navigate({ pathname: '/booking', params: { section: '2' } })}
              style={styles.primaryBtn}
            >
              <Text style={styles.primaryText}>Xem trong Lịch của tôi</Text>
            </PressableScale>
          </View>
        ) : warning ? null : (
          <PressableScale onPress={handleToggle} style={[styles.primaryBtn, { flex: 0 }]}>
            <Text style={styles.primaryText}>{cls.isFull ? 'Vào danh sách chờ' : 'Đặt chỗ'}</Text>
          </PressableScale>
        )}
      </View>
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
  title: { fontFamily: fonts.displayBold, fontSize: 18, color: colors.charcoal },
  link: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.alluvialBrown },
  content: { paddingHorizontal: 20, paddingBottom: 24, gap: 16 },
  hero: {
    borderRadius: radius.lg,
    backgroundColor: colors.deepEarth,
    padding: 20,
    gap: 10,
  },
  badges: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  catBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.full,
    backgroundColor: 'rgba(212, 154, 115, 0.25)',
  },
  catText: { fontFamily: fonts.bodySemiBold, fontSize: 12, color: colors.naturalClay },
  spots: { fontFamily: fonts.bodyMedium, fontSize: 12.5, color: colors.softSand },
  className: { fontFamily: fonts.displayBold, fontSize: 28, color: colors.warmIvory },
  time: { fontFamily: fonts.bodyMedium, fontSize: 15, color: colors.softSand },
  bookedRow: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.oliveSoft,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.full,
    marginTop: 4,
  },
  bookedText: { fontFamily: fonts.bodySemiBold, fontSize: 12.5, color: colors.darkOlive },
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmPaper,
    padding: 16,
    gap: 6,
  },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
  divider: { borderTopWidth: 1, borderTopColor: colors.outlineSoft },
  infoLabel: { fontFamily: fonts.bodyRegular, fontSize: 14, color: colors.mutedText },
  infoVal: { fontFamily: fonts.bodySemiBold, fontSize: 14, color: colors.charcoal },
  noteTitle: { fontFamily: fonts.displayBold, fontSize: 15, color: colors.charcoal },
  noteBody: {
    fontFamily: fonts.bodyRegular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.mutedText,
  },
  policyRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 4 },
  policyText: { fontFamily: fonts.bodyMedium, fontSize: 13, color: colors.mutedText },
  footer: { paddingHorizontal: 20, paddingBottom: 18, paddingTop: 8 },
  cancelBtn: {
    minHeight: 50,
    paddingHorizontal: 20,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.outline,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: { fontFamily: fonts.bodySemiBold, fontSize: 14.5, color: colors.danger },
  primaryBtn: {
    flex: 1,
    minHeight: 50,
    borderRadius: radius.full,
    backgroundColor: colors.deepEarth,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  primaryText: { fontFamily: fonts.bodySemiBold, fontSize: 14.5, color: colors.warmIvory },
});
