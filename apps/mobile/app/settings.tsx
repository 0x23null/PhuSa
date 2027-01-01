import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import * as Updates from 'expo-updates';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '@/components/Icon';
import { PressableScale } from '@/components/MotionPrimitives';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, tabularNums } from '@/theme/tokens';

export default function SettingsScreen() {
  const router = useRouter();
  const { activeWorkout, prefs, updatePrefs, replaySplash, resetDemoState, setIsSignedIn, showToast } =
    useAppState();
  const { isChecking, isDownloading, isRestarting, isUpdatePending, isStartupProcedureRunning,
    checkError, downloadError } = Updates.useUpdates();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const disabled = __DEV__ || !Updates.isEnabled;
  const working = busy || isChecking || isDownloading || isRestarting || isStartupProcedureRunning;
  const blocked = disabled || working || (isUpdatePending && !!activeWorkout);
  const build = Updates.isEmbeddedLaunch ? 'Bản cài sẵn' : 'OTA';
  const updateId = Updates.updateId ? ' · ' + Updates.updateId.slice(-8) : '';
  function updateStatus() {
    if (disabled) return 'Cập nhật chưa bật';
    if (isRestarting) return 'Đang cài đặt…';
    if (isDownloading) return 'Đang tải…';
    if (working) return 'Đang kiểm tra…';
    if (isUpdatePending && activeWorkout) return 'Hoàn thành buổi tập trước khi cài đặt';
    if (message) return message;
    if (isUpdatePending) return 'Bấm lần nữa để cài đặt';
    if (downloadError || checkError) return 'Lỗi cập nhật. Bấm để thử lại';
    return '';
  }
  const status = updateStatus();

  const checkForUpdate = async () => {
    if (blocked) return;
    setBusy(true);
    setMessage('');
    try {
      // Only restart on a separate tap, and never during an active workout.
      if (isUpdatePending) {
        await Updates.reloadAsync();
        return;
      }
      const update = await Updates.checkForUpdateAsync();
      if (!update.isAvailable && !update.isRollBackToEmbedded) {
        setMessage(update.reason === Updates.UpdateCheckResultNotAvailableReason.UPDATE_PREVIOUSLY_FAILED
          ? 'Bản cập nhật trước gặp lỗi'
          : 'Đã dùng bản mới nhất');
        return;
      }
      const result = await Updates.fetchUpdateAsync();
      if (!result.isNew && !result.isRollBackToEmbedded) {
        setMessage('Chưa có bản mới');
      }
    } catch {
      setMessage(isUpdatePending ? 'Hãy mở lại ứng dụng'
        : 'Kiểm tra kết nối rồi thử lại');
    } finally {
      setBusy(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <PressableScale onPress={() => router.back()} style={styles.backBtn}>
          <Icon name="arrow_back" size={20} color={colors.charcoal} />
        </PressableScale>
        <Text style={styles.title}>Cài đặt</Text>
        <View style={{ width: 42 }} />
      </View>

      <ScrollView contentContainerStyle={[styles.content, activeWorkout?.minimized && { paddingBottom: 116 }]}>
        <Text style={styles.sectionTitle}>Thông báo</Text>
        <View style={styles.card}>
          {[
            { key: 'workoutReminder' as const, label: 'Nhắc lịch tập', sub: 'Trước giờ tập 30 phút' },
            { key: 'crowdAlerts' as const, label: 'Mật độ phòng', sub: 'Báo giờ vắng' },
            { key: 'renewalReminder' as const, label: 'Gia hạn & hóa đơn', sub: 'Trước hạn 7 ngày' },
          ].map((item, i) => (
            <View key={item.key} style={[styles.row, i > 0 && styles.divider]}>
              <View style={{ flex: 1 }}>
                <Text style={styles.rowTitle}>{item.label}</Text>
                <Text style={styles.rowSub}>{item.sub}</Text>
              </View>
              <Switch
                value={prefs[item.key]}
                onValueChange={(v) => updatePrefs({ [item.key]: v })}
                trackColor={{ false: colors.outline, true: colors.darkOlive }}
                thumbColor={colors.white}
              />
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Chung</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={[styles.rowTitle, { flex: 1 }]}>Giờ yên lặng</Text>
            <Text style={[styles.rowSub, tabularNums]}>22:00 – 06:30</Text>
          </View>
          <View style={[styles.row, styles.divider]}>
            <Text style={[styles.rowTitle, { flex: 1 }]}>Ngôn ngữ</Text>
            <Text style={styles.rowSub}>Tiếng Việt</Text>
          </View>
          <PressableScale onPress={checkForUpdate} disabled={blocked}
            accessibilityRole="button" accessibilityState={{ disabled: blocked, busy: working }}
            style={[styles.row, styles.divider]}>
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={styles.rowTitle}>
                {isUpdatePending ? 'Cài đặt bản cập nhật' : 'Kiểm tra cập nhật'}
              </Text>
              <Text style={[styles.rowSub, tabularNums]}>
                {Updates.runtimeVersion || Constants.expoConfig?.version} · {Updates.channel || 'Chưa có kênh'}
                {'\n'}{build}{updateId}
              </Text>
            </View>
            <Icon name="cloud_download" size={20} color={colors.alluvialBrown} />
          </PressableScale>
          {status ? <Text accessibilityLiveRegion="polite" style={styles.otaNote}>{status}</Text> : null}
        </View>

        <Text style={styles.sectionTitle}>Demo</Text>
        <View style={styles.card}>
          <PressableScale
            onPress={() => {
              replaySplash();
              router.push('/onboarding');
            }}
            style={styles.row}
          >
            <Text style={[styles.rowTitle, { flex: 1 }]}>Mở lại Splash &amp; Giới thiệu</Text>
            <Icon name="chevron_right" size={19} color={colors.mutedText} />
          </PressableScale>
          <PressableScale onPress={() => router.push('/staff-workspace')} accessibilityRole="button" style={[styles.row, styles.divider]}>
            <View style={{ flex: 1 }}>
              <Text style={styles.rowTitle}>Ca làm việc</Text>
              <Text style={styles.rowSub}>Demo nhân sự</Text>
            </View>
            <Icon name="chevron_right" size={19} color={colors.mutedText} />
          </PressableScale>
          <PressableScale onPress={() => router.push('/home-edge-states')} style={[styles.row, styles.divider]}>
            <Text style={[styles.rowTitle, { flex: 1 }]}>Trạng thái thẻ &amp; lịch tập</Text>
            <Icon name="chevron_right" size={19} color={colors.mutedText} />
          </PressableScale>
          <PressableScale onPress={() => router.push('/system-states')} style={[styles.row, styles.divider]}>
            <Text style={[styles.rowTitle, { flex: 1 }]}>Trạng thái hệ thống</Text>
            <Icon name="chevron_right" size={19} color={colors.mutedText} />
          </PressableScale>
          <PressableScale onPress={() => router.push('/admin-dashboard')} style={[styles.row, styles.divider]}>
            <Text style={[styles.rowTitle, { flex: 1 }]}>Quản trị web</Text>
            <Icon name="laptop_mac" size={18} color={colors.mutedText} />
          </PressableScale>
          <PressableScale
            onPress={() => {
              resetDemoState();
              showToast('Đã đặt lại dữ liệu demo');
            }}
            style={[styles.row, styles.divider]}
          >
            <Text style={[styles.rowTitle, { flex: 1, color: colors.alluvialBrown }]}>
              Đặt lại dữ liệu demo
            </Text>
            <Icon name="restart_alt" size={19} color={colors.alluvialBrown} />
          </PressableScale>
        </View>
        <PressableScale
          accessibilityRole="button"
          onPress={() => {
            setIsSignedIn(false);
            if (router.canDismiss()) router.dismissAll();
            router.replace('/auth');
          }}
          style={styles.logoutBtn}
        >
          <Icon name="logout" size={18} color={colors.danger} />
          <Text style={styles.logoutText}>Đăng xuất</Text>
        </PressableScale>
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
  content: { paddingHorizontal: 20, paddingBottom: 32, gap: 14 },
  sectionTitle: { fontFamily: fonts.displayBold, fontSize: 15.5, color: colors.charcoal, marginTop: 4 },
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.warmPaper,
    overflow: 'hidden',
  },
  row: { flexDirection: 'row', alignItems: 'center', padding: 15, gap: 10 },
  divider: { borderTopWidth: 1, borderTopColor: colors.outlineSoft },
  rowTitle: { fontFamily: fonts.bodySemiBold, fontSize: 14.5, color: colors.charcoal },
  rowSub: { fontFamily: fonts.bodyRegular, fontSize: 12.5, color: colors.mutedText },
  logoutBtn: {
    minHeight: 48,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: 'rgba(163, 55, 21, 0.28)',
    backgroundColor: colors.dangerSoft,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  logoutText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 14.5,
    color: colors.danger,
  },
  otaNote: { paddingHorizontal: 15, paddingBottom: 12, fontFamily: fonts.bodyMedium, fontSize: 12, color: colors.alluvialBrown },

});
