import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '@/components/Icon';
import { PressableScale } from '@/components/MotionPrimitives';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius } from '@/theme/tokens';

export default function SystemStatesScreen() {
  const router = useRouter();
  const { showToast } = useAppState();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <PressableScale onPress={() => router.back()} style={styles.backBtn}>
          <Icon name="arrow_back" size={20} color={colors.charcoal} />
        </PressableScale>
        <Text style={styles.title}>Trạng thái hệ thống</Text>
        <View style={{ width: 42 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionLabel}>Đang tải</Text>
        <View style={styles.card}>
          <View style={styles.skelLg} />
          <View style={styles.skelSm} />
          <View style={[styles.skelSm, { width: '58%' }]} />
        </View>

        <Text style={styles.sectionLabel}>Chưa có dữ liệu</Text>
        <View style={styles.cardCenter}>
          <View style={styles.iconCircle}>
            <Icon name="event_note" size={24} color={colors.alluvialBrown} />
          </View>
          <Text style={styles.cardTitle}>Tuần này chưa có buổi tập</Text>
          <PressableScale onPress={() => router.push('/workout-plan')} style={styles.primaryBtn}>
            <Text style={styles.primaryText}>Chọn buổi tập</Text>
          </PressableScale>
        </View>

        <Text style={styles.sectionLabel}>Ngoại tuyến / Lỗi</Text>
        <View style={styles.cardCenter}>
          <View style={[styles.iconCircle, { backgroundColor: colors.softSand }]}>
            <Icon name="wifi_off" size={24} color={colors.deepEarth} />
          </View>
          <Text style={styles.cardTitle}>Không có kết nối mạng</Text>
          <Text style={styles.cardSub}>
            Mã QR thành viên và dữ liệu tập gần nhất vẫn dùng được ngoại tuyến. Vui lòng thử tải lại khi có mạng.
          </Text>
          <PressableScale onPress={() => showToast('Đã thử kết nối lại')} style={styles.outlineBtn}>
            <Text style={styles.outlineText}>Thử lại</Text>
          </PressableScale>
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
  title: { fontFamily: fonts.displayBold, fontSize: 18, color: colors.charcoal },
  content: { paddingHorizontal: 20, paddingBottom: 32, gap: 14 },
  sectionLabel: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.mutedText },
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmPaper,
    padding: 18,
    gap: 10,
  },
  skelLg: { height: 22, width: '75%', borderRadius: 8, backgroundColor: colors.softSand },
  skelSm: { height: 14, width: '90%', borderRadius: 7, backgroundColor: colors.outlineSoft },
  cardCenter: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmPaper,
    padding: 22,
    alignItems: 'center',
    gap: 12,
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(212, 154, 115, 0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: { fontFamily: fonts.displayBold, fontSize: 17, color: colors.charcoal, textAlign: 'center' },
  cardSub: { fontFamily: fonts.bodyRegular, fontSize: 13.5, lineHeight: 20, color: colors.mutedText, textAlign: 'center' },
  primaryBtn: {
    minHeight: 44,
    paddingHorizontal: 22,
    borderRadius: radius.full,
    backgroundColor: colors.deepEarth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryText: { fontFamily: fonts.bodySemiBold, fontSize: 14, color: colors.warmIvory },
  outlineBtn: {
    minHeight: 44,
    paddingHorizontal: 22,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.outline,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineText: { fontFamily: fonts.bodySemiBold, fontSize: 14, color: colors.charcoal },
});
