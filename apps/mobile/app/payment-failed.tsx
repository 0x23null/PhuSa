import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '@/components/Icon';
import { PressableScale } from '@/components/MotionPrimitives';
import { colors, fonts, radius, tabularNums } from '@/theme/tokens';

export default function PaymentFailedScreen() {
  const router = useRouter();
  const { planLabel, price } = useLocalSearchParams<{ planLabel?: string; price?: string }>();
  const retry = () => {
    // A failed demo leaves the initiating checkout mounted with its selection intact.
    if (router.canGoBack() && planLabel && price) router.back();
    else router.replace('/renewal');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <PressableScale onPress={() => router.canGoBack() ? router.back() : router.replace('/renewal')} accessibilityLabel="Quay lại" style={styles.backBtn}>
          <Icon name="arrow_back" size={20} color={colors.charcoal} />
        </PressableScale>
        <Text style={styles.headerTitle}>Thanh toán</Text>
        <View style={{ width: 42 }} />
      </View>

      <View style={styles.body}>
        <View style={styles.iconWrap}>
          <Icon name="error_outline" size={40} color={colors.danger} />
        </View>
        <Text style={styles.title}>Thanh toán chưa hoàn tất</Text>
        <Text style={styles.sub}>Tài khoản chưa bị trừ tiền.</Text>

        <View style={styles.card}>
          {[
            ['Gói đã chọn', planLabel || 'Premium · 3 tháng'],
            ['Số tiền', price || '2.400.000đ'],
            ['Lý do', 'Hết hạn mã VietQR'],
          ].map(([lbl, val], i) => (
            <View key={lbl} style={[styles.row, i > 0 && styles.divider]}>
              <Text style={styles.lbl}>{lbl}</Text>
              <Text style={[styles.val, tabularNums]}>{val}</Text>
            </View>
          ))}
        </View>

        <PressableScale onPress={retry} style={styles.primaryBtn}>
          <Icon name="qr_code_2" size={19} color={colors.warmIvory} />
          <Text style={styles.primaryText}>Thử lại với VietQR</Text>
        </PressableScale>

        <Text style={[styles.support, tabularNums]}>
          Quầy lễ tân Phù Sa: 028 3822 0842 (06:00 – 22:00)
        </Text>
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
  headerTitle: { fontFamily: fonts.displayBold, fontSize: 18, color: colors.charcoal },
  body: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
    alignItems: 'center',
    gap: 14,
  },
  iconWrap: {
    width: 74,
    height: 74,
    borderRadius: 37,
    backgroundColor: colors.dangerSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontFamily: fonts.displayBold, fontSize: 22, color: colors.charcoal, textAlign: 'center' },
  sub: { fontFamily: fonts.bodyRegular, fontSize: 14.5, color: colors.mutedText },
  card: {
    width: '100%',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmPaper,
    paddingHorizontal: 16,
    marginTop: 10,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 14 },
  divider: { borderTopWidth: 1, borderTopColor: colors.outlineSoft },
  lbl: { fontFamily: fonts.bodyRegular, fontSize: 14, color: colors.mutedText },
  val: { fontFamily: fonts.bodySemiBold, fontSize: 14, color: colors.charcoal },
  primaryBtn: {
    marginTop: 10,
    width: '100%',
    minHeight: 52,
    borderRadius: radius.full,
    backgroundColor: colors.deepEarth,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primaryText: { fontFamily: fonts.bodySemiBold, fontSize: 15, color: colors.warmIvory },
  support: {
    fontFamily: fonts.bodyRegular,
    fontSize: 12.5,
    color: colors.mutedText,
    textAlign: 'center',
    marginTop: 6,
  },
});
