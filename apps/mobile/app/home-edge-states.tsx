import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '@/components/Icon';
import { LazyMedia, LazyScrollProvider } from '@/components/LazyMedia';
import { BottomSheetModal, PressableScale } from '@/components/MotionPrimitives';
import { PhusaLogo } from '@/components/PhusaLogo';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, tabularNums } from '@/theme/tokens';

const HERO_IMG = require('../assets/images/abcgym_strength_workout.webp');
const AVATAR_IMG = require('../assets/images/member_avatar_hai.webp');

type EdgeMode = 'expiring' | 'expired' | 'frozen' | 'rest';

export default function HomeEdgeStatesScreen() {
  const router = useRouter();
  const { member } = useAppState();
  const [mode, setMode] = useState<EdgeMode>('expiring');
  const [frozenOpen, setFrozenOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [viewportH, setViewportH] = useState(640);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    setScrollY(e.nativeEvent.contentOffset.y);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <PressableScale onPress={() => router.back()} style={styles.backBtn}>
          <Icon name="arrow_back" size={20} color={colors.charcoal} />
        </PressableScale>
        <Text style={styles.title}>Trạng thái thẻ &amp; lịch tập</Text>
        <View style={{ width: 42 }} />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.modes}
        style={{ flexGrow: 0 }}
      >
        {[
          { key: 'expiring' as const, label: '< 7 ngày' },
          { key: 'expired' as const, label: 'Hết hạn' },
          { key: 'frozen' as const, label: 'Bảo lưu' },
          { key: 'rest' as const, label: 'Nghỉ tập' },
        ].map((m) => (
          <PressableScale
            key={m.key}
            onPress={() => setMode(m.key)}
            style={[styles.modeChip, mode === m.key && styles.modeChipActive]}
          >
            <Text style={[styles.modeText, mode === m.key && { color: colors.warmIvory }]}>
              {m.label}
            </Text>
          </PressableScale>
        ))}
      </ScrollView>

      <LazyScrollProvider scrollY={scrollY} viewportHeight={viewportH}>
        <ScrollView
          onScroll={onScroll}
          scrollEventThrottle={32}
          onLayout={(e) => setViewportH(e.nativeEvent.layout.height)}
          contentContainerStyle={styles.content}
        >
          <View style={styles.greetRow}>
            <Text style={styles.greet}>Chào {member.name}.</Text>
            <LazyMedia source={AVATAR_IMG} style={styles.avatar} eager />
          </View>

          <LazyMedia source={HERO_IMG} style={styles.heroPhoto} eager />

          <View style={styles.passCard}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <PhusaLogo width={80} color={colors.warmIvory} />
              <Text style={styles.badge}>
                {mode === 'expiring'
                  ? 'Còn 5 ngày · Hạn 03/01/2027'
                  : mode === 'expired'
                  ? 'Đã hết hạn'
                  : mode === 'frozen'
                  ? 'Đang bảo lưu'
                  : 'Premium'}
              </Text>
            </View>
            <Text style={[styles.metric, tabularNums]}>
              3 <Text style={{ color: colors.softSand, fontSize: 24 }}>/5</Text>{' '}
              <Text style={{ fontSize: 14, color: colors.softSand }}>buổi tuần này</Text>
            </Text>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              {mode === 'expired' ? (
                <PressableScale onPress={() => router.push('/renewal')} style={styles.whiteBtn}>
                  <Text style={styles.whiteBtnText}>Gia hạn ngay</Text>
                  <Icon name="arrow_forward" size={16} color={colors.deepEarth} />
                </PressableScale>
              ) : mode === 'frozen' ? (
                <PressableScale onPress={() => setFrozenOpen(true)} style={styles.whiteBtn}>
                  <Icon name="ac_unit" size={17} color={colors.deepEarth} />
                  <Text style={styles.whiteBtnText}>Thẻ đang bảo lưu</Text>
                </PressableScale>
              ) : (
                <>
                  <PressableScale onPress={() => router.push('/qr-pass')} style={styles.whiteBtn}>
                    <Icon name="qr_code_2" size={18} color={colors.deepEarth} />
                    <Text style={styles.whiteBtnText}>Hiện mã QR</Text>
                  </PressableScale>
                  {mode === 'expiring' ? (
                    <PressableScale onPress={() => router.push('/renewal')} style={styles.soilBtn}>
                      <Text style={{ fontFamily: fonts.bodySemiBold, color: colors.warmIvory }}>Gia hạn</Text>
                    </PressableScale>
                  ) : null}
                </>
              )}
            </View>
          </View>

          {mode === 'rest' ? (
            <View style={styles.restCard}>
              <Text style={styles.restTitle}>Hôm nay không có lịch tập</Text>
              <Text style={styles.restSub}>Ngày nghỉ phục hồi cơ bắp</Text>
              <PressableScale onPress={() => router.push('/workout-plan')} style={styles.pickBtn}>
                <Text style={styles.pickText}>Chọn bài</Text>
              </PressableScale>
            </View>
          ) : (
            <View style={styles.restCard}>
              <Text style={styles.restTitle}>Ngực &amp; tay sau</Text>
              <Text style={styles.restSub}>6 bài · 45 phút</Text>
            </View>
          )}
        </ScrollView>
      </LazyScrollProvider>

      <BottomSheetModal visible={frozenOpen} onClose={() => setFrozenOpen(false)}>
        <View style={styles.sheetHead}>
          <Text style={styles.sheetTitle}>Thẻ đang bảo lưu</Text>
          <PressableScale onPress={() => setFrozenOpen(false)} style={styles.closeBtn}>
            <Icon name="close" size={20} color={colors.charcoal} />
          </PressableScale>
        </View>
        <Text style={styles.sheetBody}>
          Gói Premium của bạn đang bảo lưu đến 10/01/2027. Toàn bộ 24 ngày còn lại được giữ nguyên và sẽ tự động kích hoạt lại khi hết thời gian bảo lưu.
        </Text>
        <PressableScale
          onPress={() => {
            setFrozenOpen(false);
            router.push('/profile');
          }}
          style={[styles.soilBtn, { marginTop: 14, width: '100%' }]}
        >
          <Text style={{ fontFamily: fonts.bodySemiBold, color: colors.warmIvory }}>Xem hồ sơ thẻ</Text>
        </PressableScale>
      </BottomSheetModal>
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
    paddingVertical: 10,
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
  title: { fontFamily: fonts.displayBold, fontSize: 17, color: colors.charcoal },
  modes: { paddingHorizontal: 20, gap: 8, paddingBottom: 10 },
  modeChip: {
    minHeight: 36,
    paddingHorizontal: 14,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.outline,
    justifyContent: 'center',
  },
  modeChipActive: { backgroundColor: colors.deepEarth, borderColor: colors.deepEarth },
  modeText: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.charcoal },
  content: { paddingHorizontal: 20, paddingBottom: 32, gap: 16 },
  greetRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  greet: { fontFamily: fonts.displayBold, fontSize: 28, color: colors.charcoal },
  avatar: { width: 42, height: 42, borderRadius: 21 },
  heroPhoto: { height: 196, borderRadius: radius.lg },
  passCard: {
    marginTop: -46,
    marginHorizontal: 8,
    borderRadius: radius.lg,
    backgroundColor: colors.deepEarth,
    padding: 18,
    gap: 14,
  },
  badge: { fontFamily: fonts.bodySemiBold, fontSize: 12, color: colors.naturalClay },
  metric: { fontFamily: fonts.displayBold, fontSize: 42, color: colors.warmIvory },
  whiteBtn: {
    flex: 1,
    minHeight: 44,
    borderRadius: radius.full,
    backgroundColor: colors.warmIvory,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  whiteBtnText: { fontFamily: fonts.bodySemiBold, fontSize: 13.5, color: colors.deepEarth },
  soilBtn: {
    minHeight: 44,
    paddingHorizontal: 18,
    borderRadius: radius.full,
    backgroundColor: colors.richSoil,
    alignItems: 'center',
    justifyContent: 'center',
  },
  restCard: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmPaper,
    padding: 18,
    gap: 6,
  },
  restTitle: { fontFamily: fonts.displayBold, fontSize: 18, color: colors.charcoal },
  restSub: { fontFamily: fonts.bodyRegular, fontSize: 13.5, color: colors.mutedText },
  pickBtn: {
    alignSelf: 'flex-start',
    marginTop: 6,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: radius.full,
    backgroundColor: colors.alluvialBrown,
  },
  pickText: { fontFamily: fonts.bodySemiBold, fontSize: 13.5, color: colors.white },
  sheetHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  sheetTitle: { fontFamily: fonts.displayBold, fontSize: 19, color: colors.charcoal },
  closeBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.softSand, alignItems: 'center', justifyContent: 'center' },
  sheetBody: { fontFamily: fonts.bodyRegular, fontSize: 14.5, lineHeight: 22, color: colors.charcoal },
});
