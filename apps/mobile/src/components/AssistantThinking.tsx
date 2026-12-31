import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { Canvas, LinearGradient, Text as SkiaText, useFont, vec } from '@shopify/react-native-skia';
import {
  cancelAnimation,
  Easing,
  useDerivedValue,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { fonts } from '@/theme/tokens';
import { Icon } from '@/components/Icon';
import { THINKING_DURATION_MS } from './assistantTiming';
import { SEARCH_STEPS, SEARCH_STEP_MS } from './assistantClasses';

function Highlight({ label, duration }: { label: string; duration: number }) {
  const font = useFont(require('@expo-google-fonts/inter/500Medium/Inter_500Medium.ttf'), 13.5);
  const clock = useSharedValue(0);
  const width = font ? Math.ceil(font.measureText(label).width) + 3 : 0;
  const start = useDerivedValue(() => vec(clock.value * (width + 80) - 80, 0));
  const end = useDerivedValue(() => vec(clock.value * (width + 80), 0));
  useEffect(() => {
    if (!font) return;
    clock.value = 0;
    clock.value = withTiming(1, { duration, easing: Easing.linear });
    return () => cancelAnimation(clock);
  }, [clock, font, label, duration]);
  if (!font) return <Text style={s.label}>{label}</Text>;
  return (
    <Canvas style={{ width, height: 22 }}>
      <SkiaText x={1} y={16} font={font} text={label}>
        <LinearGradient
          start={start}
          end={end}
          colors={['#795039', '#a64415', '#df9057', '#a64415', '#795039']}
        />
      </SkiaText>
    </Canvas>
  );
}

export function AssistantThinking({ steps }: { steps?: string[] }) {
  const [stage, setStage] = useState(0);
  const reduced = useReducedMotion();
  const { fontScale, width } = useWindowDimensions();
  useEffect(() => {
    if (!steps) return;
    const timers = SEARCH_STEPS.slice(1).map((_, i) =>
      setTimeout(() => setStage(i + 1), (i + 1) * SEARCH_STEP_MS)
    );
    return () => timers.forEach((id) => clearTimeout(id));
  }, [steps]);
  const label = steps ? SEARCH_STEPS[stage] : 'Đang suy nghĩ';
  return (
    <View
      accessible
      accessibilityRole="text"
      accessibilityLiveRegion="polite"
      accessibilityLabel={label}
    >
      {steps?.slice(0, stage).map((step) => (
        <View key={step}>
          <View style={s.row}>
            <Icon name="check" size={16} color="#386b55" />
            <Text style={s.done}>{step}</Text>
          </View>
          <View style={s.line} />
        </View>
      ))}
      <View style={s.row}>
        {steps && <View style={s.dot} />}
        {reduced || fontScale !== 1 || width < 320 ? (
          <Text style={s.label}>{label}</Text>
        ) : (
          <Highlight label={label} duration={steps ? SEARCH_STEP_MS : THINKING_DURATION_MS} />
        )}
      </View>
    </View>
  );
}
const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 30 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#b64f1f', marginHorizontal: 4 },
  line: { height: 7, width: 1, backgroundColor: '#e1cdbd', marginLeft: 7 },
  label: { fontFamily: fonts.bodyMedium, color: '#795039', fontSize: 13.5, flexShrink: 1 },
  done: { fontFamily: fonts.bodyRegular, fontSize: 12.5, color: '#785f50', flexShrink: 1 },
});
