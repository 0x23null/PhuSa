import { Alluvium } from '@/components/Alluvium';
import { useIsFocused, usePathname, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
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
import Svg, { Path } from 'react-native-svg';
import { Image } from 'expo-image';
import { preparedImage } from '@/components/launchAssets';
import { Icon } from '@/components/Icon';
import { useWindowDimensions } from 'react-native';
import { BottomSheetModal, PressableScale } from '@/components/MotionPrimitives';
import { PhusaLogo } from '@/components/PhusaLogo';
import { FirstFrame } from '@/components/skia/AppSplashOverlay';
import { useAppState, useRevealState } from '@/state/AppStateContext';
import { colors, fonts, radius } from '@/theme/tokens';

function GoogleMark() {
  return (
    <Svg width={18} height={18} viewBox="0 0 18 18">
      <Path
        fill="#35251D"
        d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 01-1.8 2.72v2.26h2.9c1.7-1.57 2.7-3.88 2.7-6.62z"
      />
      <Path
        fill="#986446"
        d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.26c-.8.54-1.83.86-3.06.86-2.35 0-4.34-1.59-5.05-3.72H.96v2.33A9 9 0 009 18z"
      />
      <Path
        fill="#D49A73"
        d="M3.95 10.7A5.4 5.4 0 013.67 9c0-.59.1-1.17.28-1.7V4.97H.96A9 9 0 000 9c0 1.45.35 2.82.96 4.03l2.99-2.33z"
      />
      <Path
        fill="#503626"
        d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 00.96 4.97L3.95 7.3C4.66 5.17 6.65 3.58 9 3.58z"
      />
    </Svg>
  );
}

export default function AuthScreen() {
  const reportFrame = React.useContext(FirstFrame);
  const { height } = useWindowDimensions();
  const router = useRouter();
  const pathname = usePathname();
  const focused = useIsFocused();
  const { fluidReveal, reportFluidDestinationReady } = useRevealState();
  const laidOut = React.useRef(false);
  const [companion] = useState(() => preparedImage(require('../assets/images/login-companion.webp')));
  const artworkReady = React.useRef(typeof companion !== 'number');
  const { setIsSignedIn, showToast } = useAppState();
  const companionSize = Math.min(224, Math.max(100, (height - 455) * 0.65));
  const [loginOpen, setLoginOpen] = useState(false);
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');

  const reportReady = React.useCallback(() => {
    // A pathname update is not a native layout. Report only this transaction
    // and only when the destination is current (including a reused auth route).
    if (!laidOut.current || !artworkReady.current || !focused || pathname !== '/auth') return;
    reportFrame('/auth');
    if (fluidReveal) reportFluidDestinationReady(fluidReveal);
  }, [focused, pathname, fluidReveal, reportFrame, reportFluidDestinationReady]);
  useEffect(reportReady, [reportReady]);
  const settleArtwork = React.useCallback(() => {
    artworkReady.current = true;
    reportReady();
  }, [reportReady]);

  const submitLogin = () => {
    const cleaned = phone.replace(/\s+/g, '');
    if (!/^0\d{8,10}$/.test(cleaned)) {
      setError('Vui lòng nhập số điện thoại hợp lệ (bắt đầu bằng 0).');
      return;
    }
    if (password.trim().length < 6) {
      setError('Mật khẩu tối thiểu 6 ký tự.');
      return;
    }
    setError('');
    setIsSignedIn(true);
    setLoginOpen(false);
    router.replace('/');
  };

  return (
    <View style={styles.root} onLayout={() => { laidOut.current = true; reportReady(); }}>
      <View style={styles.sky}>
        <Alluvium />
        <SafeAreaView edges={['top']} style={styles.skySafe}>
          <View style={styles.header}>
            <PhusaLogo width={100} color={colors.deepEarth} />
            <PressableScale onPress={() => router.push('/onboarding')} style={styles.introPill}>
              <Text style={styles.introText}>Giới thiệu</Text>
            </PressableScale>
          </View>
          <View style={styles.artWrap}>
            <Image
              source={companion}
              style={{ width: companionSize, height: companionSize }}
              contentFit="contain"
              priority="high"
              onLoad={settleArtwork}
              onError={settleArtwork}
              transition={0}
              accessible={false}
            />
          </View>
        </SafeAreaView>
      </View>

      <SafeAreaView
        edges={['bottom']}
        style={[styles.panel, height < 695 && { gap: 6, paddingVertical: 10 }]}
      >
        <Text style={styles.headline}>
          Chào mừng{'\n'}đến <Text style={styles.headlineEm}>Phù Sa.</Text>
        </Text>

        <PressableScale onPress={() => setLoginOpen(true)} style={styles.primaryBtn}>
          <Text style={styles.primaryBtnText}>Đăng nhập</Text>
          <Icon name="arrow_forward" size={20} color={colors.warmIvory} />
        </PressableScale>

        <PressableScale
          onPress={() => {
            setIsSignedIn(true);
            showToast('Đăng nhập demo bằng Google');
            router.replace('/');
          }}
          style={styles.googleBtn}
        >
          <GoogleMark />
          <Text style={styles.googleBtnText}>Tiếp tục với Google</Text>
        </PressableScale>

        <View style={styles.switchRow}>
          <Text style={styles.switchMuted}>Chưa có tài khoản? </Text>
          <PressableScale onPress={() => router.push('/register')}>
            <Text style={styles.switchLink}>Đăng ký</Text>
          </PressableScale>
        </View>

        <PressableScale
          onPress={() => {
            setIsSignedIn(true);
            router.replace('/');
          }}
          style={styles.demoBtn}
        >
          <Text style={styles.demoText}>Đăng nhập demo</Text>
        </PressableScale>
      </SafeAreaView>

      <BottomSheetModal visible={loginOpen} onClose={() => setLoginOpen(false)}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView keyboardShouldPersistTaps="handled">
            <View style={styles.sheetHead}>
              <Text style={styles.sheetTitle}>Đăng nhập</Text>
              <PressableScale onPress={() => setLoginOpen(false)} style={styles.closeBtn}>
                <Icon name="close" size={20} color={colors.charcoal} />
              </PressableScale>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Số điện thoại</Text>
              <TextInput
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                placeholder="0908 123 412"
                placeholderTextColor="#928479"
                style={styles.input}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Mật khẩu</Text>
              <View style={styles.inputWrap}>
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPwd}
                  placeholder="Nhập mật khẩu"
                  placeholderTextColor="#928479"
                  style={[styles.input, { paddingRight: 48 }]}
                />
                <PressableScale onPress={() => setShowPwd((v) => !v)} style={styles.eyeBtn}>
                  <Icon
                    name={showPwd ? 'visibility_off' : 'visibility'}
                    size={20}
                    color={colors.mutedText}
                  />
                </PressableScale>
              </View>
            </View>

            <View style={styles.linksRow}>
              <PressableScale
                onPress={() => {
                  setPhone('0908123412');
                  setPassword('phusa123');
                  setError('');
                }}
              >
                <Text style={styles.helperLink}>Dùng tài khoản mẫu</Text>
              </PressableScale>
              <PressableScale
                onPress={() => {
                  setLoginOpen(false);
                  router.push('/forgot-pin');
                }}
              >
                <Text style={styles.helperLink}>Quên mật khẩu?</Text>
              </PressableScale>
            </View>

            {error ? <Text style={styles.error}>{error}</Text> : null}

            <PressableScale onPress={submitLogin} style={[styles.primaryBtn, { marginTop: 12 }]}>
              <Text style={styles.primaryBtnText}>Đăng nhập</Text>
              <Icon name="arrow_forward" size={20} color={colors.warmIvory} />
            </PressableScale>

            <View style={[styles.switchRow, { marginTop: 14 }]}>
              <Text style={styles.switchMuted}>Chưa có tài khoản? </Text>
              <PressableScale
                onPress={() => {
                  setLoginOpen(false);
                  router.push('/register');
                }}
              >
                <Text style={styles.switchLink}>Đăng ký</Text>
              </PressableScale>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </BottomSheetModal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.warmIvory },
  sky: {
    flex: 1,
    minHeight: 130,
    position: 'relative',
    overflow: 'hidden',
  },
  skySafe: { flex: 1, justifyContent: 'space-between' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingTop: 12,
  },
  introPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255, 251, 243, 0.72)',
  },
  introText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 13,
    color: colors.deepEarth,
  },
  artWrap: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingBottom: 26 },
  panel: {
    backgroundColor: colors.warmIvory,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -24,
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 20,
    gap: 12,
  },
  headline: {
    textAlign: 'center',
    fontFamily: fonts.displayExtra,
    fontSize: 30,
    lineHeight: 36,
    letterSpacing: -0.7,
    color: colors.deepEarth,
    marginBottom: 8,
  },
  headlineEm: {
    color: '#be572b',
  },
  primaryBtn: {
    minHeight: 54,
    borderRadius: radius.full,
    backgroundColor: colors.deepEarth,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  primaryBtnText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 15,
    color: '#FFFBF4',
  },
  googleBtn: {
    minHeight: 52,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: '#DACBBD',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  googleBtnText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 15,
    color: colors.deepEarth,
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
  demoBtn: {
    alignSelf: 'center',
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  demoText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 13.5,
    color: colors.mutedText,
    textDecorationLine: 'underline',
  },
  sheetHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sheetTitle: {
    fontFamily: fonts.displayBold,
    fontSize: 22,
    color: colors.deepEarth,
  },
  closeBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.softSand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  field: { gap: 6, marginBottom: 12 },
  label: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 13,
    color: colors.deepEarth,
  },
  inputWrap: { position: 'relative', justifyContent: 'center' },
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
  eyeBtn: {
    position: 'absolute',
    right: 6,
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  linksRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  helperLink: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 13,
    color: colors.alluvialBrown,
  },
  error: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.danger,
  },
});
