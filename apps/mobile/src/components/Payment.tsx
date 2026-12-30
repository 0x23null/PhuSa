import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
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
import Svg, { Rect } from 'react-native-svg';
import { colors, fonts, tabularNums } from '@/theme/tokens';
import { Icon } from './Icon';
import { PressableScale } from './MotionPrimitives';
import { PhusaLogo } from './PhusaLogo';

function MiniVietQr() {
  return (
    <Svg width={150} height={150} viewBox="0 0 120 120" fill={colors.deepEarth}>
      <Rect
        x={6}
        y={6}
        width={30}
        height={30}
        rx={5}
        fill="none"
        stroke={colors.deepEarth}
        strokeWidth={5}
      />
      <Rect x={14} y={14} width={14} height={14} rx={2} />
      <Rect
        x={84}
        y={6}
        width={30}
        height={30}
        rx={5}
        fill="none"
        stroke={colors.deepEarth}
        strokeWidth={5}
      />
      <Rect x={92} y={14} width={14} height={14} rx={2} />
      <Rect
        x={6}
        y={84}
        width={30}
        height={30}
        rx={5}
        fill="none"
        stroke={colors.deepEarth}
        strokeWidth={5}
      />
      <Rect x={14} y={92} width={14} height={14} rx={2} />
      <Rect x={46} y={10} width={10} height={10} />
      <Rect x={62} y={10} width={12} height={10} />
      <Rect x={46} y={28} width={18} height={10} />
      <Rect x={10} y={48} width={14} height={10} />
      <Rect x={34} y={48} width={22} height={10} />
      <Rect x={64} y={48} width={14} height={18} />
      <Rect x={88} y={48} width={24} height={10} />
      <Rect x={46} y={70} width={18} height={12} />
      <Rect x={72} y={78} width={14} height={12} />
      <Rect x={94} y={74} width={18} height={18} />
      <Rect x={46} y={96} width={20} height={12} />
      <Rect x={76} y={98} width={36} height={10} />
    </Svg>
  );
}

function Orbit({ inner = false }: { inner?: boolean }) {
  const angle = useSharedValue(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    angle.value = withRepeat(
      withTiming(inner ? -360 : 360, {
        duration: inner ? 1900 : 1320,
        easing: Easing.linear,
      }),
      -1,
      false
    );
    return () => cancelAnimation(angle);
  }, [angle, reduced, inner]);
  const motion = useAnimatedStyle(() => ({ transform: [{ rotate: angle.value + 'deg' }] }));
  return <Animated.View style={[s.ring, inner ? s.inner : s.outer, motion]} />;
}

type Props = { price: string; reference: string; onBack: () => void; onConfirm: () => void };

export function Payment({ price, reference, onBack, onConfirm }: Props) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const confirm = () => {
    if (timer.current || pending) return;
    setPending(true);
    // Only the demo transfer is simulated. Native upgrades use the existing EAS runtime.
    timer.current = setTimeout(onConfirm, 1900);
  };
  const back = () => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
      setPending(false);
    } else onBack();
    return true;
  };
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', back);
    return () => sub.remove();
  });
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );
  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}>
        <Text style={s.kicker}>VIETQR · BẢN THỬ</Text>
        <PressableScale accessibilityLabel="Quay lại" onPress={back} style={s.back}>
          <Icon name="arrow_back" size={20} color={colors.warmIvory} />
        </PressableScale>
      </View>
      {pending ? (
        <View accessibilityLiveRegion="polite" style={s.wait}>
          <View style={s.halo}>
            <Orbit />
            <Orbit inner />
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
              <Text style={s.value}>{price}</Text>
            </View>
            <View style={s.qr}>
              <MiniVietQr />
              <Text style={s.caption}>Mã minh họa · Không chuyển tiền thật</Text>
            </View>
            <View style={s.row}>
              <Text style={s.label}>Ngân hàng</Text>
              <Text style={s.value}>Techcombank</Text>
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
          <PressableScale onPress={() => router.push('/payment-failed')} style={s.link}>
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
  inner: { width: 134, height: 134, borderBottomColor: '#ffb16d' },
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
