import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ADMIN_DESKTOP_MESSAGE, colors, fonts, radius, shadows } from '@/theme/tokens';
import { Icon } from './Icon';
import { PressableScale } from './MotionPrimitives';

/**
 * Exact mobile-only admin route gate matching index.html / main.js in the web demo.
 */
export function AdminDesktopNotice() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.card}>
        <View style={styles.iconBox}>
          <Icon name="laptop_mac" size={26} color={colors.naturalClay} />
        </View>
        <Text style={styles.title}>{ADMIN_DESKTOP_MESSAGE}</Text>
        <Text style={styles.subtitle}>
          Khu vực quản trị hội viên, lịch lớp và quét mã lễ tân được tối ưu cho màn hình máy tính.
        </Text>
        <PressableScale
          onPress={() => router.replace('/')}
          style={styles.button}
          accessibilityRole="button"
          accessibilityLabel="Về trang chủ"
        >
          <Text style={styles.buttonText}>Về trang chủ</Text>
        </PressableScale>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.warmIvory,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  card: {
    width: '100%',
    maxWidth: 332,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmIvory,
    padding: 24,
    alignItems: 'center',
    gap: 14,
    ...shadows.card,
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: colors.deepEarth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: fonts.displayBold,
    fontSize: 19,
    lineHeight: 26,
    color: colors.charcoal,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fonts.bodyRegular,
    fontSize: 13.5,
    lineHeight: 20,
    color: colors.mutedText,
    textAlign: 'center',
  },
  button: {
    marginTop: 4,
    width: '100%',
    minHeight: 46,
    paddingHorizontal: 20,
    borderRadius: radius.full,
    backgroundColor: colors.deepEarth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 14,
    color: colors.warmIvory,
  },
});
