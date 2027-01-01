import { normalVisits } from '@/data/visitDensity';
import { Canvas, RoundedRect } from '@shopify/react-native-skia';
import React, { useEffect, useState } from 'react';
import { LayoutChangeEvent, Pressable, StyleSheet, Text, View } from 'react-native';
import { Easing, useDerivedValue, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import { colors, fonts, tabularNums } from '@/theme/tokens';

export interface BarDatum {
  label: string;
  value: number; // 0..maxValue
  topText?: string;
  color: string;
  labelColor?: string;
  labelBold?: boolean;
}

interface SkiaBarChartProps {
  data: BarDatum[];
  maxValue?: number;
  height?: number;
  gap?: number;
  topRadius?: number;
  showTopText?: boolean;
  showBottomAxis?: boolean;
  selectedIndex?: number;
  animateWhen?: boolean;
  onSelectBar?: (index: number) => void;
}

function AnimatedBar({
  x,
  width,
  chartHeight,
  targetRatio,
  color,
  topRadius,
}: {
  x: number;
  width: number;
  chartHeight: number;
  targetRatio: number;
  color: string;
  topRadius: number;
}) {
  const reduced = useReducedMotion();
  const ratio = useSharedValue(reduced ? targetRatio : 0);

  useEffect(() => {
    ratio.value = reduced
      ? targetRatio
      : withTiming(targetRatio, {
          duration: 380,
          easing: Easing.bezier(0.22, 1, 0.36, 1),
        });
  }, [targetRatio, reduced, ratio]);

  const y = useDerivedValue(() => {
    const h = Math.max(4, ratio.value * chartHeight);
    return chartHeight - h;
  });

  const barH = useDerivedValue(() => Math.max(4, ratio.value * chartHeight));

  return (
    <RoundedRect
      x={x}
      y={y}
      width={width}
      height={barH}
      r={Math.min(topRadius, width / 2)}
      color={color}
    />
  );
}

/**
 * Interactive @shopify/react-native-skia bar chart for occupancy, weekly volume,
 * and strength trends. All bar animations execute smoothly on the UI thread.
 */
export function SkiaBarChart({
  data,
  maxValue,
  height = 88,
  gap = 8,
  topRadius = 5,
  showTopText = false,
  showBottomAxis = false,
  selectedIndex,
  animateWhen = true,
  onSelectBar,
}: SkiaBarChartProps) {
  const [width, setWidth] = useState(0);
  const peak = maxValue ?? Math.max(...data.map((d) => d.value), 1);

  const onLayout = (e: LayoutChangeEvent) => {
    setWidth(e.nativeEvent.layout.width);
  };

  const count = data.length;
  const barWidth = width > 0 ? Math.max(8, (width - gap * (count - 1)) / count) : 0;

  return (
    <View onLayout={onLayout} style={styles.root}>
      {showTopText ? (
        <View style={[styles.labelRow, { gap }]}>
          {data.map((d, i) => (
            <View key={`top-${d.label}-${i}`} style={styles.labelCell}>
              <Text
                style={[
                  styles.topText,
                  tabularNums,
                  {
                    color: d.labelColor ?? colors.mutedText,
                    fontFamily: d.labelBold ? fonts.bodySemiBold : fonts.bodyMedium,
                  },
                ]}
              >
                {d.topText ?? ''}
              </Text>
            </View>
          ))}
        </View>
      ) : null}

      <View style={{ height, position: 'relative' }}>
        {width > 0 && animateWhen ? (
          <Canvas style={{ width, height }}>
            {data.map((d, i) => {
              const x = i * (barWidth + gap);
              const targetRatio = Math.max(0.06, Math.min(1, d.value / peak));
              return (
                <AnimatedBar
                  key={`bar-${i}`}
                  x={x}
                  width={barWidth}
                  chartHeight={height}
                  targetRatio={targetRatio}
                  color={d.color}
                  topRadius={topRadius}
                />
              );
            })}
          </Canvas>
        ) : null}

        {onSelectBar ? (
          <View style={[StyleSheet.absoluteFill, styles.touchOverlay, { gap }]}>
            {data.map((d, i) => (
              <Pressable
                key={`hit-${d.label}-${i}`}
                style={styles.touchCol}
                onPress={() => onSelectBar(i)}
                accessibilityRole="button"
                accessibilityState={{ selected: selectedIndex === i }}
                accessibilityLabel={d.label}
              />
            ))}
          </View>
        ) : null}
      </View>

      {showBottomAxis ? <View style={styles.axis} /> : null}

      <View style={[styles.labelRow, { gap, marginTop: 6 }]}>
        {data.map((d, i) => (
          <Pressable
            key={`lbl-${d.label}-${i}`}
            disabled={!onSelectBar}
            onPress={() => onSelectBar?.(i)}
            style={styles.labelCell}
          >
            <Text
              numberOfLines={1}
              style={[
                styles.bottomText,
                tabularNums,
                {
                  color: d.labelColor ?? colors.mutedText,
                  fontFamily: d.labelBold ? fonts.bodySemiBold : fonts.bodyMedium,
                },
              ]}
            >
              {d.label}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

/**
 * Use the available inner card width even on 320 px screens.
 */
export function SkiaMiniCrowdChart({ height = 38 }: { height?: number }) {
  const [width, setWidth] = useState(0);
  const gap = 6;
  const barW = (width - gap * (normalVisits.length - 1)) / normalVisits.length;
  return (
    <View style={{ height }} onLayout={event => setWidth(event.nativeEvent.layout.width)}>
      {width > 0 && (
        <Canvas style={{ width, height }}>
          {normalVisits.map((item, i) => {
            const h = item.ratio * height;
            return (
              <RoundedRect
                key={item.hour}
                x={i * (barW + gap)}
                y={height - h}
                width={barW}
                height={h}
                r={4}
                color={item.isQuiet ? '#506442' : '#AFBD95'}
              />
            );
          })}
        </Canvas>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    width: '100%',
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  labelCell: {
    flex: 1,
    alignItems: 'center',
  },
  topText: {
    fontSize: 12,
    marginBottom: 4,
  },
  bottomText: {
    fontSize: 11,
  },
  axis: {
    height: 1,
    backgroundColor: colors.outline,
  },
  touchOverlay: {
    flexDirection: 'row',
  },
  touchCol: {
    flex: 1,
    height: '100%',
  },
});
