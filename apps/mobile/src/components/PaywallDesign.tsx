import React, { useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useReducedMotion } from 'react-native-reanimated';
import { Icon, IconProps } from './Icon';
import { PressableScale } from './MotionPrimitives';
import { colors, fonts, tabularNums } from '@/theme/tokens';

type Benefit = { icon: IconProps['name']; text: string };
type Option = { id: string; amount: string; unit: string; price: string; per: string; pill: string; popular?: boolean };

export function PaywallHeader({ label, close }: { label: string; close: () => void }) {
  return (
    <View style={s.header}>
      <View style={s.headerSpacer} />
      <Text style={s.tier}>{label.toUpperCase()}</Text>
      <PressableScale onPress={close} accessibilityLabel="Đóng" style={s.close}>
        <Icon name="close" size={21} color={colors.warmIvory} />
      </PressableScale>
    </View>
  );
}

export function PaywallEmblem() {
  return (
    <View style={s.emblemStage} pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Svg width="100%" height="94" viewBox="0 0 390 94" preserveAspectRatio="xMidYMid slice" style={StyleSheet.absoluteFill}>
        <Path d="M-8 62 C62 84,124 20,195 50 C266 80,326 24,398 48" stroke="#986446" strokeOpacity={.55} strokeWidth={2.5} strokeLinecap="round" fill="none" />
        <Path d="M-8 50 C58 24,118 82,166 56 C182 47,174 28,195 28 C216 28,208 47,224 56 C272 82,332 22,398 48" stroke="#D49A73" strokeWidth={5} strokeLinecap="round" fill="none" />
      </Svg>
      <View style={s.badge}>
        <Svg width={30} height={30} viewBox="0 0 32 32" fill="none" strokeLinecap="round">
          <Path d="M5 11.5C8.5 8.5 12.5 8.5 16 11.5C19.5 14.5 23.5 14.5 27 11.5" stroke="#F8F5EF" strokeWidth={2.4} />
          <Path d="M5 17.5C8.5 14.5 12.5 14.5 16 17.5C19.5 20.5 23.5 20.5 27 17.5" stroke="#D49A73" strokeWidth={2.4} />
          <Path d="M8 23.2C10.8 21.2 13.4 21.2 16 23.2C18.6 25.2 21.2 25.2 24 23.2" stroke="#A8B99A" strokeWidth={2.2} />
        </Svg>
      </View>
    </View>
  );
}

export function BenefitCarousel({ benefits }: { benefits: Benefit[] }) {
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const [width, setWidth] = useState(0);
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const pick = (i: number) => { setIndex(i); scroll.current?.scrollTo({ x: width * i, animated: !reduced }); };
  return (
    <View style={s.benefitCard}>
      <View style={{ minHeight: 44 }} onLayout={e => {
        const nextWidth = e.nativeEvent.layout.width;
        if (nextWidth !== width) { setWidth(nextWidth); setIndex(0); scroll.current?.scrollTo({ x: 0, animated: false }); }
      }}>
        {width > 0 && <ScrollView ref={scroll} horizontal pagingEnabled showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={e => { if (width > 0) setIndex(Math.max(0, Math.min(benefits.length - 1, Math.round(e.nativeEvent.contentOffset.x / width)))); }}>
          {benefits.map((b, i) => <View key={b.text} style={[s.benefitSlide, { width }]} accessibilityElementsHidden={index !== i} importantForAccessibility={index === i ? 'auto' : 'no-hide-descendants'}>
            <View style={s.benefitIcon}><Icon name={b.icon} size={21} color="#D49A73" /></View>
            <Text style={s.benefitText}>{b.text}</Text>
          </View>)}
        </ScrollView>}
      </View>
      <View style={s.dots}>
        {benefits.map((b, i) => <Pressable key={b.text} onPress={() => pick(i)} accessibilityRole="tab" accessibilityState={{ selected: index === i }} accessibilityLabel={`Quyền lợi ${i + 1}`} style={s.dotButton}>
          <View style={[s.dot, index === i && s.dotActive]} />
        </Pressable>)}
      </View>
    </View>
  );
}

export function PaywallOptions({ options, selected, onSelect }: { options: Option[]; selected: string; onSelect: (id: string) => void }) {
  const { width, fontScale } = useWindowDimensions();
  const stacked = width < 360 || fontScale > 1.3;
  return (
    <View style={[s.grid, stacked && s.gridStack]} accessibilityRole="radiogroup">
      {options.map(o => {
        const active = selected === o.id;
        const ink = active ? colors.deepEarth : colors.warmIvory;
        return <PressableScale key={o.id} onPress={() => onSelect(o.id)} accessibilityRole="radio" accessibilityState={{ checked: active }}
          accessibilityLabel={`${o.amount} ${o.unit}, ${o.price}, ${o.per}, ${o.popular ? 'Phổ biến, ' : ''}${o.pill}`}
          style={[s.card, stacked && s.stackedCard, active && s.cardActive]} scaleTo={0.985}>
          {o.popular && <View style={s.popular}><Text style={s.popularText}>Phổ biến</Text></View>}
          <View style={[s.check, active && s.checked]}>{active && <Icon name="check" size={12} color={colors.warmIvory} />}</View>
          <Text style={[s.amount, tabularNums, { color: ink }]}>{o.amount}</Text>
          <Text style={[s.unit, { color: ink }]}>{o.unit}</Text>
          <Text numberOfLines={1} adjustsFontSizeToFit style={[s.price, tabularNums, { color: ink }]}>{o.price}</Text>
          <Text numberOfLines={1} adjustsFontSizeToFit style={[s.per, tabularNums, { color: active ? colors.deepEarth : colors.softSand }]}>{o.per}</Text>
          <View style={[s.pill, active && (o.pill.startsWith('-') ? s.saveActive : s.neutralActive), !active && o.pill.startsWith('-') && s.save]}>
            <Text numberOfLines={1} adjustsFontSizeToFit style={[s.pillText, active && !o.pill.startsWith('-') && { color: colors.deepEarth }]}>{o.pill}</Text>
          </View>
        </PressableScale>;
      })}
    </View>
  );
}

// The demo has no payment service to contact; show only the balance already on this device.
export function PaywallRestore({ summary }: { summary: string }) {
  const [visible, setVisible] = useState(false);
  return <View style={s.restore}>
    <PressableScale accessibilityRole="button" onPress={() => setVisible(true)} style={s.restoreButton}>
      <Text style={s.restoreLabel}>Khôi phục giao dịch</Text>
    </PressableScale>
    {visible && <Text accessibilityLiveRegion="polite" style={s.restoreSummary}>{summary}</Text>}
  </View>;
}

export function PaywallPerks({ heading, items, onCompare }: { heading: string; items: string[]; onCompare: () => void }) {
  return <View style={s.perks}>
    <View style={s.perkHead}>
      <Text style={s.perkTitle}>{heading}</Text>
      <PressableScale onPress={onCompare}><Text style={s.compare}>So sánh gói</Text></PressableScale>
    </View>
    {items.map(item => <View key={item} style={s.perkRow}><Icon name="check_circle" filled size={17} color={colors.sageGreen} /><Text style={s.perkText}>{item}</Text></View>)}
  </View>;
}

const s = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 10, paddingBottom: 4 },
  headerSpacer: { width: 44 },
  tier: { fontFamily: fonts.bodySemiBold, fontSize: 12, color: colors.softSand, letterSpacing: 1.4 },
  close: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#443025', borderColor: '#E9D8C533', borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  emblemStage: { marginHorizontal: -20, height: 94, alignItems: 'center', justifyContent: 'center' },
  badge: { width: 52, height: 52, borderRadius: 16, backgroundColor: colors.deepEarth, borderColor: '#D49A73', borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  benefitCard: { backgroundColor: '#443025', borderColor: '#E9D8C526', borderWidth: 1, borderRadius: 18, padding: 14, gap: 5 },
  benefitSlide: { flexDirection: 'row', minHeight: 44, alignItems: 'center', gap: 12 },
  benefitIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: '#D49A732E', alignItems: 'center', justifyContent: 'center' },
  benefitText: { flex: 1, fontFamily: fonts.bodySemiBold, fontSize: 14, lineHeight: 20, color: colors.warmIvory },
  dots: { flexDirection: 'row', justifyContent: 'center' },
  dotButton: { width: 36, height: 30, alignItems: 'center', justifyContent: 'center' },
  dot: { width: 6, height: 6, borderRadius: 5, backgroundColor: '#E9D8C559' },
  dotActive: { width: 24, backgroundColor: '#D49A73' },
  grid: { flexDirection: 'row', gap: 7, paddingTop: 10 },
  gridStack: { flexDirection: 'column', gap: 16 },
  stackedCard: { flex: 0 },
  card: { flex: 1, minWidth: 0, alignItems: 'center', borderRadius: 18, borderWidth: 1.5, borderColor: '#E9D8C533', backgroundColor: '#443025', paddingHorizontal: 5, paddingTop: 19, paddingBottom: 12, gap: 3 },
  cardActive: { backgroundColor: '#D49A73', borderColor: '#F8F5EF' },
  popular: { position: 'absolute', top: -12, alignSelf: 'center', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 12, backgroundColor: colors.warmIvory },
  popularText: { color: colors.deepEarth, fontFamily: fonts.bodyBold, fontSize: 10 },
  check: { position: 'absolute', top: 7, right: 7, width: 18, height: 18, borderWidth: 1.5, borderColor: '#E9D8C566', borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  checked: { backgroundColor: colors.deepEarth, borderColor: colors.deepEarth },
  amount: { fontFamily: fonts.displayExtra, fontSize: 34, lineHeight: 39 },
  unit: { fontFamily: fonts.bodySemiBold, fontSize: 11 },
  price: { width: '100%', textAlign: 'center', fontFamily: fonts.bodyBold, fontSize: 12.5, marginTop: 5 },
  per: { width: '100%', textAlign: 'center', fontFamily: fonts.bodyMedium, fontSize: 10.5 },
  pill: { backgroundColor: '#E9D8C524', borderRadius: 12, paddingHorizontal: 7, paddingVertical: 3, marginTop: 5, maxWidth: '100%' },
  pillText: { fontFamily: fonts.bodySemiBold, fontSize: 10, color: colors.warmIvory },
  save: { backgroundColor: '#99BFB138' },
  saveActive: { backgroundColor: '#385E56' },
  neutralActive: { backgroundColor: '#35251D24' },
  perks: { borderRadius: 18, padding: 14, backgroundColor: '#443025', borderColor: '#E9D8C526', borderWidth: 1, gap: 10 },
  restore: { alignItems: 'center' },
  restoreButton: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 12 },
  restoreLabel: { fontFamily: fonts.bodySemiBold, fontSize: 12, color: colors.warmIvory, textDecorationLine: 'underline' },
  restoreSummary: { fontFamily: fonts.bodySemiBold, fontSize: 12, color: colors.sageGreen, textAlign: 'center' },
  perkHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  perkTitle: { flex: 1, fontFamily: fonts.bodySemiBold, color: colors.softSand, fontSize: 12 },
  compare: { fontFamily: fonts.bodySemiBold, color: '#D49A73', fontSize: 12, textDecorationLine: 'underline' },
  perkRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  perkText: { flex: 1, fontFamily: fonts.bodyRegular, fontSize: 13, color: colors.warmIvory },
});
