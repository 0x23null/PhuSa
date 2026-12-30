import React, { useCallback, useEffect, useRef } from 'react';
import { Canvas, LinearGradient, Path, Skia } from '@shopify/react-native-skia';
import {
  type FrameCallback,
  useDerivedValue,
  useFrameCallback,
  useReducedMotion,
  useSharedValue,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { advance, liquidShape, still, traceLiquid } from './liquidMotion';
import { colors } from '@/theme/tokens';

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
  const outline = useDerivedValue(() => {
    const path = Skia.PathBuilder.Make();
    traceLiquid(path, shape.value);
    return path.detach();
  });
  const start = useDerivedValue(() => shape.value.start);
  const end = useDerivedValue(() => shape.value.end);
  return (
    <Canvas pointerEvents="none" style={{ position: 'absolute', left: 0, top: 0, width, height: 48 }}>
      <Path path={outline}>
        <LinearGradient start={start} end={end} colors={[colors.copperGlow, colors.copperBright]} />
      </Path>
    </Canvas>
  );
}
