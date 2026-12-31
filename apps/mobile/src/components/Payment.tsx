import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Image } from 'expo-image';
import { preparedImage } from './launchAssets';
import { BackHandler, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts, tabularNums } from '@/theme/tokens';
import { Icon } from './Icon';
import { PressableScale } from './MotionPrimitives';
import { PhusaLogo } from './PhusaLogo';

function DemoQr() {
  return <Image source={preparedImage(require('../../assets/qr/payment-demo.png'))} style={{ width: 166, height: 166 }} contentFit="contain" transition={0} accessibilityLabel="Mã QR thử nghiệm, không chuyển tiền" />;
}

function Orbit() {
  const angle = useSharedValue(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    angle.value = withRepeat(
      withTiming(360, {
        duration: 1000,
        easing: Easing.linear,
      }),
      -1,
      false
    );
    return () => cancelAnimation(angle);
  }, [angle, reduced]);
  const motion = useAnimatedStyle(() => ({ transform: [{ rotate: angle.value + 'deg' }] }));
  return <Animated.View style={[s.ring, s.outer, motion]} />;
}

type Props = { planLabel: string; price: string; reference: string; onBack: () => void; onConfirm: () => void };
type Phase = 'ready' | 'pending' | 'settled' | 'leaving';

export function Payment({ planLabel, price, reference, onBack, onConfirm }: Props) {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>('ready');
  // The ref changes synchronously: two taps in one React frame are still one purchase.
  const phaseRef = useRef<Phase>('ready');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onBackRef = useRef(onBack);
  useEffect(() => { onBackRef.current = onBack; }, [onBack]);
  const clearPending = useCallback(() => {
    if (timer.current !== null) clearTimeout(timer.current);
    timer.current = null;
  }, []);

  const back = useCallback(() => {
    if (phaseRef.current === 'pending') {
      clearPending();
      phaseRef.current = 'ready';
      setPhase('ready');
    } else if (phaseRef.current === 'ready') {
      phaseRef.current = 'leaving';
      onBackRef.current();
    }
    return true;
  }, [clearPending]);

  useFocusEffect(useCallback(() => {
    if (phaseRef.current !== 'settled') {
      phaseRef.current = 'ready';
      setPhase('ready');
    }
    const sub = BackHandler.addEventListener('hardwareBackPress', back);
    return () => {
      sub.remove();
      clearPending();
      if (phaseRef.current !== 'settled') phaseRef.current = 'leaving';
    };
  }, [back, clearPending]));

  const confirm = () => {
    if (phaseRef.current !== 'ready') return;
    phaseRef.current = 'pending';
    setPhase('pending');
    timer.current = setTimeout(() => {
      timer.current = null;
      if (phaseRef.current !== 'pending') return;
      phaseRef.current = 'settled';
      setPhase('settled');
      onConfirm();
    }, 1100);
  };
  const simulateFailure = () => {
    if (phaseRef.current !== 'ready') return;
    phaseRef.current = 'leaving';
    router.push({ pathname: '/payment-failed', params: { planLabel, price } });
  };
  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}>
        <Text style={s.kicker}>VIETQR · BẢN THỬ</Text>
        <PressableScale accessibilityLabel="Quay lại" onPress={back} style={s.back}>
          <Icon name="arrow_back" size={20} color={colors.warmIvory} />
        </PressableScale>
      </View>
      {phase === 'pending' || phase === 'settled' ? (
        <View accessibilityLiveRegion="polite" style={s.wait}>
          <View style={s.halo}>
            {phase === 'pending' && <Orbit />}
            <LinearGradient
              style={s.coin}
              colors={['#ffe9bb', '#ffaa6a', '#d96232']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <PhusaLogo stacked width={65} color="#472615" />
            </LinearGradient>
          </View>
          <Text style={s.title}>Đang xác nhận thanh toán</Text>
          <Text style={[s.price, tabularNums]}>{price}</Text>
        </View>
      ) : (
        <ScrollView contentContainerStyle={s.page}>
          <View style={s.card}>
            <View style={s.row}>
              <Text style={s.label}>Thanh toán một lần</Text>
              <Text style={[s.value, s.total, tabularNums]}>{price}</Text>
            </View>
            <View style={s.qr}>
              <DemoQr />
              <Text style={s.caption}>Mã minh họa · Không chuyển tiền thật</Text>
            </View>
            <View style={s.row}>
              <Text style={s.label}>Ngân hàng</Text>
              <Text style={s.value}>Techcombank (demo)</Text>
            </View>
            <View style={s.row}>
              <Text style={s.label}>Mã giao dịch</Text>
              <Text style={s.value}>DEMO-0842</Text>
            </View>
            <View style={s.row}>
              <Text style={s.label}>Nội dung</Text>
              <Text selectable style={s.value}>
                {reference}
              </Text>
            </View>
          </View>
          <PressableScale onPress={confirm} style={s.cta}>
            <Text style={s.ctaLabel}>Xác nhận thanh toán thử</Text>
          </PressableScale>
          <PressableScale onPress={simulateFailure} style={s.link}>
            <Text style={s.label}>Thử tình huống thanh toán lỗi</Text>
          </PressableScale>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.deepEarth },
  header: { height: 60, justifyContent: 'center', alignItems: 'center' },
  back: {
    position: 'absolute',
    right: 20,
    backgroundColor: '#443025',
    borderRadius: 24,
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  kicker: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 12,
    color: colors.softSand,
    letterSpacing: 1.5,
  },
  wait: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingBottom: 60, gap: 10 },
  halo: {
    width: 158,
    height: 158,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 25,
  },
  coin: {
    width: 106,
    height: 106,
    borderRadius: 53,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: { position: 'absolute', borderColor: '#ffcb9d33', borderWidth: 2, borderRadius: 80 },
  outer: { width: 158, height: 158, borderTopColor: '#ffc38c' },
  title: { fontFamily: fonts.displayBold, fontSize: 23, color: '#fff6e9', textAlign: 'center' },
  price: { fontFamily: fonts.bodySemiBold, fontSize: 18, color: '#efbb91' },
  page: { padding: 20, gap: 20 },
  card: { padding: 20, gap: 16, backgroundColor: '#443025', borderRadius: 22 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  label: { color: colors.softSand, fontFamily: fonts.bodyMedium, fontSize: 14 },
  total: { color: colors.naturalClay },
  value: { color: colors.warmIvory, fontFamily: fonts.bodySemiBold },
  qr: {
    backgroundColor: colors.warmIvory,
    padding: 22,
    borderRadius: 16,
    gap: 18,
    alignItems: 'center',
  },
  caption: {
    textAlign: 'center',
    color: colors.richSoil,
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
  },
  cta: {
    backgroundColor: colors.warmIvory,
    borderRadius: 30,
    minHeight: 54,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaLabel: { color: colors.deepEarth, fontFamily: fonts.bodyBold, fontSize: 15 },
  link: { alignItems: 'center', justifyContent: 'center', minHeight: 44 },
});
