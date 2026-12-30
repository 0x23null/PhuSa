import { Alluvium } from '@/components/Alluvium';
import { useRouter } from 'expo-router';
import Svg, { Path, Rect } from 'react-native-svg';
import React, { useState, useEffect } from 'react';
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
import { colors, fonts, radius, tabularNums } from '@/theme/tokens';

const DEMO_CODE = '482910';

export default function ForgotPinScreen() {
  const router = useRouter();
  const { showToast } = useAppState();
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [pwd, setPwd] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');

  const [cooldown, setCooldown] = useState(0);
  useEffect(() => {
    if (step !== 1 || !cooldown) return;
    const timer = setTimeout(() => setCooldown((t) => Math.max(t - 1, 0)), 1000);
    return () => clearTimeout(timer);
  }, [step, cooldown]);

  const sendOtp = () => {
    const cleaned = phone.replace(/\s+/g, '');
    if (!/^0\d{8,10}$/.test(cleaned)) {
      setError('Vui lòng nhập số điện thoại hợp lệ.');
      return;
    }
    setError('');
    setCooldown(30);
    setOtp('');
    setStep(1);
  };

  const verifyOtp = () => {
    if (otp.trim() !== DEMO_CODE) {
      setError(`Mã thử là ${DEMO_CODE}`);
      return;
    }
    setError('');
    setStep(2);
  };

  const savePwd = () => {
    if (pwd.length < 6) {
      setError('Mật khẩu tối thiểu 6 ký tự.');
      return;
    }
    if (pwd !== confirm) {
      setError('Mật khẩu xác nhận không khớp.');
      return;
    }
    setError('');
    setStep(3);
  };

  return (
    <View style={styles.root}>
      <SafeAreaView edges={['top']} style={styles.sky}>
        <Alluvium />
        <View style={styles.header}>
          <PressableScale
            onPress={() => {
              setError('');
              if (step === 1) setStep(0);
              else if (step === 2) setStep(1);
              else router.back();
            }}
            style={styles.backBtn}
          >
            <Icon name="arrow_back" size={20} color={colors.deepEarth} />
          </PressableScale>
          <PhusaLogo width={96} color={colors.deepEarth} />
        </View>
        <View style={styles.lockBadge}>
          {step === 3 ? (
            <Icon name="check_circle" size={36} color={colors.warmIvory} filled />
          ) : (
            <Svg width={40} height={40} viewBox="0 0 40 40">
              <Path d="M11 18V12A9 9 0 0 1 29 12V18" fill="none" stroke="#fff8ec" strokeWidth={4} />
              <Rect x={5} y={15} width={30} height={22} rx={6} fill="#fff8ec" />
              <Path d="M20 24v5" stroke={colors.copperDeep} strokeWidth={4} strokeLinecap="round" />
            </Svg>
          )}
        </View>
      </SafeAreaView>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.panel}
      >
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          {step < 3 ? (
            <View style={styles.steps}>
              {[0, 1, 2].map((i) => (
                <View key={i} style={[styles.stepBar, i <= step && styles.stepBarActive]} />
              ))}
            </View>
          ) : null}

          {step === 0 ? (
            <>
              <Text style={styles.title}>Quên mật khẩu?</Text>
              <Text style={styles.sub}>Nhập số điện thoại đã đăng ký để nhận mã xác nhận.</Text>
              <Text style={styles.label}>Số điện thoại</Text>
              <TextInput
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                placeholder="0908 123 412"
                placeholderTextColor="#928479"
                style={styles.input}
              />
              {error ? <Text style={styles.error}>{error}</Text> : null}
              <PressableScale onPress={sendOtp} style={styles.primaryBtn}>
                <Text style={styles.primaryText}>Gửi mã xác nhận</Text>
                <Icon name="arrow_forward" size={19} color={colors.warmIvory} />
              </PressableScale>
            </>
          ) : null}

          {step === 1 ? (
            <>
              <Text style={styles.title}>Nhập mã xác nhận</Text>
              <Text style={styles.sub}>
                Mã dành cho <Text style={{ fontFamily: fonts.bodySemiBold }}>{phone}</Text>
              </Text>
              <View style={styles.otpRow}>
                {Array.from({ length: 6 }, (_, i) => (
                  <View key={i} style={[styles.otpCell, otp.length === i && styles.otpCellActive]}>
                    <Text style={[styles.otpDigit, tabularNums]}>{otp[i] || ''}</Text>
                  </View>
                ))}
                <TextInput
                  value={otp}
                  onChangeText={(v) => setOtp(v.replace(/\D/g, '').slice(0, 6))}
                  keyboardType="number-pad"
                  maxLength={6}
                  style={styles.otpHiddenInput}
                />
              </View>
              <View style={styles.linksRow}>
                <PressableScale onPress={() => setOtp(DEMO_CODE)}>
                  <Text style={styles.link}>Mã thử · {DEMO_CODE}</Text>
                </PressableScale>
                <PressableScale
                  disabled={cooldown > 0}
                  onPress={() => {
                    sendOtp();
                    showToast('Đã gửi lại mã xác nhận demo');
                  }}
                >
                  <Text style={styles.link}>
                    {cooldown ? 'Gửi lại sau ' + cooldown + 's' : 'Gửi lại'}
                  </Text>
                </PressableScale>
              </View>
              {error ? <Text style={styles.error}>{error}</Text> : null}
              <PressableScale onPress={verifyOtp} style={styles.primaryBtn}>
                <Text style={styles.primaryText}>Xác nhận</Text>
                <Icon name="arrow_forward" size={19} color={colors.warmIvory} />
              </PressableScale>
            </>
          ) : null}

          {step === 2 ? (
            <>
              <Text style={styles.title}>Mật khẩu mới</Text>
              <Text style={styles.label}>Mật khẩu mới</Text>
              <TextInput
                value={pwd}
                onChangeText={setPwd}
                secureTextEntry
                placeholder="Tối thiểu 6 ký tự"
                placeholderTextColor="#928479"
                style={styles.input}
              />
              <Text style={styles.label}>Xác nhận mật khẩu</Text>
              <TextInput
                value={confirm}
                onChangeText={setConfirm}
                secureTextEntry
                placeholder="Nhập lại mật khẩu"
                placeholderTextColor="#928479"
                style={styles.input}
              />
              {error ? <Text style={styles.error}>{error}</Text> : null}
              <PressableScale onPress={savePwd} style={styles.primaryBtn}>
                <Text style={styles.primaryText}>Lưu mật khẩu</Text>
                <Icon name="arrow_forward" size={19} color={colors.warmIvory} />
              </PressableScale>
            </>
          ) : null}

          {step === 3 ? (
            <View style={{ alignItems: 'center', gap: 16, paddingVertical: 24 }}>
              <Icon name="check_circle" size={48} color={colors.darkOlive} filled />
              <Text style={styles.title}>Đã đổi mật khẩu</Text>
              <PressableScale onPress={() => router.replace('/auth')} style={styles.primaryBtn}>
                <Text style={styles.primaryText}>Về đăng nhập</Text>
              </PressableScale>
            </View>
          ) : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#EFE0CD' },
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
    backgroundColor: 'rgba(255,250,244,0.75)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockBadge: {
    width: 72,
    height: 72,
    borderRadius: 24,
    backgroundColor: colors.copperDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  panel: {
    marginTop: -22,
    flex: 1,
    backgroundColor: colors.warmIvory,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  scroll: { padding: 24, gap: 12 },
  steps: { flexDirection: 'row', gap: 6, marginBottom: 4 },
  stepBar: { width: 32, height: 5, borderRadius: 99, backgroundColor: '#E8DCCD' },
  stepBarActive: { backgroundColor: '#BC602F' },
  title: { fontFamily: fonts.displayExtra, fontSize: 26, color: colors.deepEarth },
  sub: { fontFamily: fonts.bodyRegular, fontSize: 15, color: '#736052' },
  label: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.deepEarth, marginTop: 4 },
  input: {
    height: 50,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#DDCFC0',
    backgroundColor: colors.white,
    paddingHorizontal: 14,
    fontFamily: fonts.bodyRegular,
    fontSize: 15,
    color: colors.charcoal,
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    position: 'relative',
    marginVertical: 8,
  },
  otpCell: {
    flex: 1,
    height: 54,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#DDCFC0',
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpCellActive: {
    borderColor: '#B45E36',
    borderWidth: 2,
  },
  otpDigit: {
    fontFamily: fonts.displayBold,
    fontSize: 22,
    color: colors.deepEarth,
  },
  otpHiddenInput: {
    ...StyleSheet.absoluteFill,
    opacity: 0.01,
  },
  linksRow: { flexDirection: 'row', justifyContent: 'space-between' },
  link: { fontFamily: fonts.bodySemiBold, fontSize: 13.5, color: colors.alluvialBrown },
  error: { fontFamily: fonts.bodyMedium, fontSize: 13, color: colors.danger },
  primaryBtn: {
    marginTop: 8,
    minHeight: 52,
    width: '100%',
    borderRadius: radius.full,
    backgroundColor: colors.deepEarth,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primaryText: { fontFamily: fonts.bodySemiBold, fontSize: 15, color: '#FFFBF4' },
});
