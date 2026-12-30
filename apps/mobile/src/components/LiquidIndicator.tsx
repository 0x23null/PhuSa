import React, { useCallback, useEffect, useRef } from 'react';
import { StyleSheet } from 'react-native';
import {
  Blur,
  Canvas,
  Circle,
  ColorMatrix,
  Group,
  LinearGradient,
  Paint,
  RoundedRect,
  Shadow,
  vec,
} from '@shopify/react-native-skia';
import {
  type FrameCallback,
  useDerivedValue,
  useFrameCallback,
  useReducedMotion,
  useSharedValue,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { advance, liquidShape, still } from './liquidMotion';
import { colors } from '@/theme/tokens';

const threshold = [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 20, -8.6];

export function useLiquidIndicator(index: number, width: number) {
  const reduced = useReducedMotion();
  const state = useSharedValue(still(index));
  const goal = useSharedValue(index);
  const frameRef = useRef<FrameCallback | null>(null);
  const last = useRef(index);
  // A completion queued by an earlier tap must never stop a newer flight.
  const stop = useCallback((at: number) => {
    if (last.current === at) frameRef.current?.setActive(false);
  }, []);
  const frame = useFrameCallback(
    useCallback(
      ({ timeSincePreviousFrame }: { timeSincePreviousFrame: number | null }) => {
        'worklet';
        const next = advance(state.value, goal.value, timeSincePreviousFrame ?? 1000 / 60);
        state.value = next;
        if (next.asleep) scheduleOnRN(stop, goal.value);
      },
      [state, goal, stop]
    ),
    false
  );
  useEffect(() => {
    frameRef.current = frame;
    const changed = last.current !== index;
    last.current = index;
    goal.value = index;
    if (reduced || !width || !changed) {
      frame.setActive(false);
      state.value = still(index);
    } else if (!frame.isActive) frame.setActive(true);
  }, [index, frame, width, reduced, state, goal]);
  return useDerivedValue(() => liquidShape(state.value, width, 48));
}
export type LiquidShape = ReturnType<typeof useLiquidIndicator>;

export function LiquidIndicator({ width, shape }: { width: number; shape: LiquidShape }) {
  const ax = useDerivedValue(() => shape.value.ax);
  const bx = useDerivedValue(() => shape.value.bx);
  const x = useDerivedValue(() => shape.value.left);
  const y = useDerivedValue(() => shape.value.top);
  const w = useDerivedValue(() => shape.value.w);
  const h = useDerivedValue(() => shape.value.h);
  const radius = useDerivedValue(() => shape.value.h / 2);
  const rimX = useDerivedValue(() => shape.value.left + 1.25);
  const rimY = useDerivedValue(() => shape.value.top + 1.25);
  const rimW = useDerivedValue(() => shape.value.w - 2.5);
  const rimH = useDerivedValue(() => shape.value.h - 2.5);
  return (
    <Canvas pointerEvents="none" style={[styles.canvas, { width: width + 24 }]}>
      <Group transform={[{ translateX: 12 }, { translateY: 12 }]}>
        {/* Composite once, then shadow the union, never the separate circles. */}
        <Group
          layer={
            <Paint>
              <Shadow dx={0} dy={3} blur={3.5} color="#50240932" />
            </Paint>
          }
        >
          <Group
            layer={
              <Paint>
                <Shadow dx={0} dy={1} blur={1} color="#2d170c36" />
              </Paint>
            }
          >
            <Group
              layer={
                <Paint>
                  <ColorMatrix matrix={threshold} />
                </Paint>
              }
            >
              <Group
                layer={
                  <Paint>
                    <Blur blur={3.7} />
                  </Paint>
                }
              >
                <Circle cx={ax} cy={27.36} r={13} color={colors.deepEarth} />
                <Circle cx={bx} cy={19.68} r={9} color={colors.deepEarth} />
                <RoundedRect x={x} y={y} width={w} height={h} r={radius} color={colors.deepEarth} />
              </Group>
            </Group>
          </Group>
        </Group>
        <RoundedRect
          x={rimX}
          y={rimY}
          width={rimW}
          height={rimH}
          r={radius}
          style="stroke"
          strokeWidth={1.3}
        >
          <LinearGradient start={vec(0, 0)} end={vec(0, 24)} colors={['#ffdab05c', '#ffdab000']} />
        </RoundedRect>
      </Group>
    </Canvas>
  );
}
const styles = StyleSheet.create({
  canvas: { position: 'absolute', left: -12, top: -12, height: 72 },
});
