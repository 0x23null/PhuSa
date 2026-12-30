import { Alluvium } from '@/components/Alluvium';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '@/components/Icon';
import { PressableScale } from '@/components/MotionPrimitives';
import { PhusaLogo } from '@/components/PhusaLogo';
import { useAppState } from '@/state/AppStateContext';
import { colors, fonts, radius, shadows } from '@/theme/tokens';

export default function RegisterScreen() {
  const router = useRouter();
  const { updateMember, setIsSignedIn } = useAppState();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [pwd, setPwd] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = () => {
    if (!fullName.trim()) {
      setError('Vui lòng nhập họ và tên.');
      return;
    }
    if (!/^0\d{8,10}$/.test(phone.replace(/\s+/g, ''))) {
      setError('Số điện thoại không hợp lệ.');
      return;
    }
    if (pwd.length < 6) {
      setError('Mật khẩu tối thiểu 6 ký tự.');
      return;
    }
    if (pwd !== confirm) {
      setError('Mật khẩu xác nhận không khớp.');
      return;
    }
    setError('');
    const shortName = fullName.trim().split(/\s+/).slice(-1)[0];
    updateMember({ fullName: fullName.trim(), name: shortName, phone: phone.replace(/\s+/g, '') });
    setIsSignedIn(true);
    setSuccess(true);
  };

  return (
    <View style={styles.root}>
      <SafeAreaView edges={['top']} style={styles.sky}>
        <Alluvium />
        <View style={styles.header}>
          <PressableScale onPress={() => router.back()} style={styles.backBtn}>
            <Icon name="arrow_back" size={20} color={colors.deepEarth} />
          </PressableScale>
          <PhusaLogo width={96} color={colors.deepEarth} />
        </View>
        <View style={styles.miniPass}>
          <PhusaLogo stacked width={104} color={colors.warmIvory} />
        </View>
      </SafeAreaView>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.panel}
      >
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          {success ? (
            <View style={styles.successBox}>
              <Icon name="check_circle" size={52} color={colors.darkOlive} filled />
              <Text style={styles.successTitle}>Đã tạo tài khoản</Text>
              <PressableScale onPress={() => router.replace('/')} style={styles.primaryBtn}>
                <Text style={styles.primaryText}>Vào trang chủ</Text>
                <Icon name="arrow_forward" size={19} color={colors.warmIvory} />
              </PressableScale>
            </View>
          ) : (
            <>
              <View style={styles.titleRow}>
                <Text style={styles.title}>Đăng ký</Text>
                <PressableScale
                  onPress={() => {
                    setFullName('Nguyễn Minh Hải');
                    setPhone('0908123412');
                    setPwd('phusa123');
                    setConfirm('phusa123');
                    setError('');
                  }}
                >
                  <Text style={styles.demoFill}>Điền mẫu</Text>
                </PressableScale>
              </View>

              {[
                {
                  label: 'Họ và tên',
                  value: fullName,
                  onChange: setFullName,
                  placeholder: 'Nguyễn Minh Hải',
                  keyboard: 'default' as const,
                  secure: false,
                },
                {
                  label: 'Số điện thoại',
                  value: phone,
                  onChange: setPhone,
                  placeholder: '0908 123 412',
                  keyboard: 'phone-pad' as const,
                  secure: false,
                },
                {
                  label: 'Mật khẩu',
                  value: pwd,
                  onChange: setPwd,
                  placeholder: 'Tối thiểu 6 ký tự',
                  keyboard: 'default' as const,
                  secure: true,
                },
                {
                  label: 'Xác nhận mật khẩu',
                  value: confirm,
                  onChange: setConfirm,
                  placeholder: 'Nhập lại mật khẩu',
                  keyboard: 'default' as const,
                  secure: true,
                },
              ].map((f) => (
                <View key={f.label} style={styles.field}>
                  <Text style={styles.label}>{f.label}</Text>
                  <TextInput
                    value={f.value}
                    onChangeText={f.onChange}
                    placeholder={f.placeholder}
                    placeholderTextColor="#928479"
                    keyboardType={f.keyboard}
                    secureTextEntry={f.secure}
                    style={styles.input}
                  />
                </View>
              ))}

              {error ? <Text style={styles.error}>{error}</Text> : null}

              <PressableScale onPress={handleSubmit} style={styles.primaryBtn}>
                <Text style={styles.primaryText}>Tạo tài khoản</Text>
                <Icon name="arrow_forward" size={19} color={colors.warmIvory} />
              </PressableScale>

              <View style={styles.switchRow}>
                <Text style={styles.switchMuted}>Đã có tài khoản? </Text>
                <PressableScale onPress={() => router.replace('/auth')}>
                  <Text style={styles.switchLink}>Đăng nhập</Text>
                </PressableScale>
              </View>
            </>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F3E3CE' },
  sky: { overflow: 'hidden', paddingBottom: 46, alignItems: 'center', gap: 18 },
  header: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  backBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255, 250, 244, 0.72)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniPass: {
    width: 170,
    height: 104,
    borderRadius: 20,
    backgroundColor: colors.deepEarth,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-5deg' }],
    ...shadows.elevated,
  },
  panel: {
    marginTop: -22,
    flex: 1,
    backgroundColor: colors.warmIvory,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  scroll: {
    padding: 24,
    gap: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  title: {
    fontFamily: fonts.displayExtra,
    fontSize: 26,
    color: colors.deepEarth,
  },
  demoFill: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 13.5,
    color: colors.alluvialBrown,
  },
  field: { gap: 5 },
  label: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 13,
    color: colors.deepEarth,
  },
  input: {
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#DDCFC0',
    backgroundColor: colors.white,
    paddingHorizontal: 14,
    fontFamily: fonts.bodyRegular,
    fontSize: 15,
    color: colors.charcoal,
  },
  error: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.danger,
  },
  primaryBtn: {
    marginTop: 6,
    minHeight: 52,
    width: '100%',
    borderRadius: radius.full,
    backgroundColor: colors.deepEarth,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primaryText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 15,
    color: '#FFFBF4',
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 6,
  },
  switchMuted: {
    fontFamily: fonts.bodyRegular,
    fontSize: 14,
    color: colors.mutedText,
  },
  switchLink: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 14,
    color: colors.alluvialBrown,
  },
  successBox: {
    paddingVertical: 40,
    alignItems: 'center',
    gap: 18,
  },
  successTitle: {
    fontFamily: fonts.displayBold,
    fontSize: 24,
    color: colors.deepEarth,
  },
});
