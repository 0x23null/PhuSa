import React, { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  cancelAnimation, Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, {
  Circle,
  ClipPath,
  Defs,
  Ellipse,
  G,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';
import { MascotMood } from '@/state/AppStateContext';

interface AssistantDotProps {
  size?: number;
  mood?: MascotMood;
  playful?: boolean;
  awake?: boolean;
  instanceId?: string;
}

const SMILE_PATHS: Record<MascotMood, string> = {
  idle: 'M112 150Q125 166 139 150',
  thinking: 'M115 154Q125 150 135 154',
  success: 'M109 149Q125 174 142 149',
  crowded: 'M113 152Q125 163 138 152',
};

const REACTION_SMILES = [
  'M108 148Q125 177 143 148',
  'M118 155a8 8 0 1 1 16 0a8 8 0 1 1 -16 0',
  'M111 148Q125 173 141 148Z',
];

const SPARK_GLYPHS = ['✦', '✧', '♥'];

/**
 * Exact Phù Sa companion mascot ported from src/assistant.svg & assistantDot.js.
 * Animates strictly transform and opacity via Reanimated.
 */
export const AssistantDot = React.memo(function AssistantDot({
  size = 56,
  mood = 'idle',
  playful = false,
  awake = true,
  instanceId = 'dot',
}: AssistantDotProps) {
  const reduced = useReducedMotion();
  const [reactionIdx, setReactionIdx] = useState<number | null>(null);
  const [tapCount, setTapCount] = useState(0);

  const bobY = useSharedValue(0);
  const reactY = useSharedValue(0);
  const reactRot = useSharedValue(0);
  const reactScaleX = useSharedValue(1);
  const reactScaleY = useSharedValue(1);
  const sparkP = useSharedValue(0);

  useEffect(() => {
    if (reduced || !awake) {
      bobY.value = 0;
      return;
    }
    bobY.value = withRepeat(
      withSequence(
        withTiming(-3, { duration: 1900, easing: Easing.inOut(Easing.sin) }),
        withTiming(2, { duration: 1900, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );
    return ()=>cancelAnimation(bobY);
  }, [awake, reduced, bobY]);

  const reactionTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
  useEffect(()=>()=>{if(reactionTimer.current)clearTimeout(reactionTimer.current)},[]);

  const handlePlay = () => {
    const nextMood = tapCount % 3;
    setTapCount((c) => c + 1);
    setReactionIdx(nextMood);
    if(reactionTimer.current)clearTimeout(reactionTimer.current);
    reactionTimer.current=setTimeout(() => setReactionIdx(null), 900);

    if (reduced) return;

    const ease = Easing.bezier(0.25, 0.75, 0.4, 1);
    if (nextMood === 0) {
      reactScaleX.value = withSequence(
        withTiming(1.09, { duration: 160, easing: ease }),
        withTiming(0.96, { duration: 180, easing: ease }),
        withTiming(1.03, { duration: 150, easing: ease }),
        withTiming(1, { duration: 160, easing: ease })
      );
      reactScaleY.value = withSequence(
        withTiming(0.88, { duration: 160, easing: ease }),
        withTiming(1.06, { duration: 180, easing: ease }),
        withTiming(0.96, { duration: 150, easing: ease }),
        withTiming(1, { duration: 160, easing: ease })
      );
      reactY.value = withSequence(
        withTiming(6, { duration: 160, easing: ease }),
        withTiming(-16, { duration: 180, easing: ease }),
        withTiming(2, { duration: 150, easing: ease }),
        withTiming(0, { duration: 160, easing: ease })
      );
      reactRot.value = withSequence(
        withTiming(0, { duration: 160 }),
        withTiming(-9, { duration: 180, easing: ease }),
        withTiming(0, { duration: 310, easing: ease })
      );
    } else if (nextMood === 1) {
      reactRot.value = withSequence(
        withTiming(9, { duration: 160, easing: ease }),
        withTiming(-14, { duration: 190, easing: ease }),
        withTiming(7, { duration: 160, easing: ease }),
        withTiming(0, { duration: 140, easing: ease })
      );
      reactScaleX.value = withSequence(
        withTiming(0.96, { duration: 160, easing: ease }),
        withTiming(1.1, { duration: 190, easing: ease }),
        withTiming(1, { duration: 300, easing: ease })
      );
      reactScaleY.value = reactScaleX.value;
    } else {
      reactY.value = withSequence(
        withTiming(5, { duration: 150, easing: ease }),
        withTiming(-18, { duration: 200, easing: ease }),
        withTiming(0, { duration: 300, easing: ease })
      );
      reactRot.value = withSequence(
        withTiming(0, { duration: 150 }),
        withTiming(15, { duration: 200, easing: ease }),
        withTiming(-7, { duration: 160, easing: ease }),
        withTiming(0, { duration: 140, easing: ease })
      );
    }

    sparkP.value = 0;
    sparkP.value = withSequence(
      withTiming(1, { duration: 740, easing: Easing.out(Easing.cubic) }),
      withDelay(0, withTiming(0, { duration: 0 }))
    );
  };

  const containerStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: bobY.value + reactY.value },
      { rotate: `${reactRot.value}deg` },
      { scaleX: reactScaleX.value },
      { scaleY: reactScaleY.value },
    ],
  }));

  const leftSparkStyle = useAnimatedStyle(() => {
    const p = sparkP.value;
    return {
      opacity: p === 0 ? 0 : p < 0.3 ? p / 0.3 : (1 - p) / 0.7,
      transform: [
        { translateX: -18 * p },
        { translateY: -42 * p },
        { rotate: `${-20 * p}deg` },
        { scale: 0.3 + 0.9 * p },
      ],
    };
  });

  const rightSparkStyle = useAnimatedStyle(() => {
    const p = sparkP.value;
    return {
      opacity: p === 0 ? 0 : p < 0.3 ? p / 0.3 : (1 - p) / 0.7,
      transform: [
        { translateX: 18 * p },
        { translateY: -42 * p },
        { rotate: `${20 * p}deg` },
        { scale: 0.3 + 0.9 * p },
      ],
    };
  });

  const id = (suffix: string) => `${instanceId}-${suffix}`;
  const smilePath = reactionIdx !== null ? REACTION_SMILES[reactionIdx] : SMILE_PATHS[mood];
  const sparkChar = reactionIdx !== null ? SPARK_GLYPHS[reactionIdx] : '✦';

  const svg = (
    <Animated.View style={[{ width: size, height: size }, containerStyle]}>
      <Svg width={size} height={size} viewBox="0 0 256 256">
        <Defs>
          <RadialGradient id={id('clay')} cx="31%" cy="22%" r="81%">
            <Stop offset="0" stopColor="#ffe7b7" />
            <Stop offset="0.37" stopColor="#ffb06d" />
            <Stop offset="0.68" stopColor="#f38347" />
            <Stop offset="0.91" stopColor="#c44a22" />
            <Stop offset="1" stopColor="#db6231" />
          </RadialGradient>
          <RadialGradient id={id('edge')}>
            <Stop offset="0.78" stopColor="#fff2cc" stopOpacity="0" />
            <Stop offset="0.96" stopColor="#fff2cc" stopOpacity="0.11" />
            <Stop offset="1" stopColor="#ffe1a0" stopOpacity="0.46" />
          </RadialGradient>
          <RadialGradient id={id('sun')} cx="34%" cy="14%" r="40%">
            <Stop offset="0" stopColor="#fff7db" stopOpacity="0.94" />
            <Stop offset="1" stopColor="#fff5e0" stopOpacity="0" />
          </RadialGradient>
          <LinearGradient id={id('linen')} x1="0" y1="0" x2="1" y2="0.1">
            <Stop offset="0" stopColor="#d8a575" />
            <Stop offset="0.09" stopColor="#ffebc4" />
            <Stop offset="0.28" stopColor="#fffdf1" />
            <Stop offset="0.53" stopColor="#fff2d7" />
            <Stop offset="0.83" stopColor="#ebbc8e" />
            <Stop offset="0.98" stopColor="#ba724a" />
            <Stop offset="1" stopColor="#f7c496" />
          </LinearGradient>
          <LinearGradient id={id('petal')} x1="0.25" y1="0" x2="0.65" y2="1">
            <Stop offset="0" stopColor="#d9e6ad" />
            <Stop offset="0.45" stopColor="#a2b678" />
            <Stop offset="1" stopColor="#4b6334" />
          </LinearGradient>
          <LinearGradient id={id('silt')} x1="0.1" y1="0" x2="1" y2="0.3">
            <Stop offset="0" stopColor="#ffca82" />
            <Stop offset="0.42" stopColor="#f59043" />
            <Stop offset="0.85" stopColor="#d85e28" />
            <Stop offset="1" stopColor="#ffab66" />
          </LinearGradient>
          <LinearGradient id={id('soil')} x1="0.2" y1="0" x2="0.9" y2="0.8">
            <Stop offset="0" stopColor="#ef7f43" />
            <Stop offset="0.6" stopColor="#be4722" />
            <Stop offset="1" stopColor="#8c361e" />
          </LinearGradient>
          <RadialGradient id={id('blush')}>
            <Stop offset="0" stopColor="#ec4b32" stopOpacity="0.68" />
            <Stop offset="1" stopColor="#f54626" stopOpacity="0" />
          </RadialGradient>
          <LinearGradient id={id('coffee')} x1="0.3" y1="0" x2="0.7" y2="1">
            <Stop offset="0" stopColor="#6a3721" />
            <Stop offset="0.36" stopColor="#31190f" />
            <Stop offset="1" stopColor="#512419" />
          </LinearGradient>
          <ClipPath id={id('globe')}>
            <Circle cx="127" cy="134" r="110" />
          </ClipPath>
        </Defs>
        <G transform="rotate(-6 127 134)">
          <Path
            d="M199 85Q191 34 232 24Q244 62 199 85"
            fill={`url(#${id('petal')})`}
            stroke="#e9edbc"
            strokeWidth="1.3"
          />
          <Path d="M200 85Q218 47 252 60Q243 92 200 85" fill={`url(#${id('petal')})`} />
          <Path
            d="M200 83Q212 53 226 39M210 79Q226 70 244 66"
            stroke="#eef0bc"
            strokeOpacity="0.46"
            strokeWidth="2"
            fill="none"
          />
          <Circle cx="127" cy="134" r="110" fill={`url(#${id('clay')})`} />
          <G clipPath={`url(#${id('globe')})`}>
            <Circle cx="127" cy="134" r="110" fill={`url(#${id('sun')})`} />
            <Path
              d="M10 159C80 142 121 246 242 146V251H10Z"
              fill={`url(#${id('silt')})`}
              stroke="#ffcd85"
              strokeWidth="1.3"
            />
            <Path
              d="M0 186C84 160 129 258 245 161V256H0Z"
              fill={`url(#${id('soil')})`}
              stroke="#ffae67"
              strokeWidth="1.4"
            />
            <Path
              d="M25 200C88 191 136 257 236 178M39 211C98 208 148 259 229 192"
              stroke="#ffc38a"
              strokeOpacity="0.5"
              strokeWidth="1.3"
              fill="none"
            />
            <Circle cx="127" cy="134" r="110" fill={`url(#${id('edge')})`} />
            <Path d="M13 90Q132 148 244 88L222 65H30Z" fill="#a94317" opacity="0.19" />
            <Path d="M13 84Q132 141 244 82L222 65H30Z" fill="#9b471c" opacity="0.23" />
          </G>
          <Path d="M17 90Q21 65 43 54Q121 28 209 55Q232 68 237 91Q134 133 17 90Z" fill="#aa6842" />
          <Path d="M17 88Q22 66 43 54Q122 27 209 55Q231 66 237 89Q135 125 17 88Z" fill={`url(#${id('linen')})`} />
          <Path
            d="M17 87Q22 66 43 54Q122 27 209 55Q231 66 237 88"
            fill="none"
            stroke="#fff9df"
            strokeWidth="3"
          />
          <Path
            d="M20 83Q126 115 233 84"
            fill="none"
            stroke="#b86d44"
            opacity="0.32"
            strokeWidth="1.6"
            strokeDasharray="3 3"
          />
          <Path d="M38 65Q97 41 204 59" stroke="#f0b483" strokeWidth="2" fill="none" opacity="0.56" />
          <G fill="#9d401e" transform="translate(89 57) scale(0.27)">
            <Path transform="translate(0 0)" d="M0 64V0H67L79 12V26L67 38H22V26H65V12H14V64Z" />
            <Path transform="translate(86 0)" d="M0 64V0H14V26H70L82 38V64H68V38H14V64Z" />
            <Path transform="translate(173 0)" d="M-58 0H28V10H-58ZM0 15H14V52H69V0H83V52L71 64H12L0 52Z" />
            <Path transform="translate(37 72)" d="M0 64V52H71V38H0V12L12 0H85V12H14V26H73L85 38V52L73 64Z" />
            <Path transform="translate(127 72)" d="M0 52L46 0H72L84 12V64H70V49H24L35 37H70V13H52L17 52Z" />
          </G>
          <G>
            <Ellipse cx="62" cy="155" rx="24" ry="14" fill={`url(#${id('blush')})`} />
            <Ellipse cx="190" cy="155" rx="24" ry="14" fill={`url(#${id('blush')})`} />
            <G fill={`url(#${id('coffee')})`} stroke="#ffb979" strokeWidth="1.2">
              <Rect x="73" y="118" width="21" height="32" rx="10.5" />
              <Rect x="157" y="118" width="21" height="32" rx="10.5" />
            </G>
            <G fill="#fff7df">
              <Circle cx="80.5" cy="126" r="3.2" />
              <Circle cx="164.5" cy="126" r="3.2" />
            </G>
            <Path
              d={smilePath}
              stroke="#4b2115"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
            />
          </G>
        </G>
      </Svg>
    </Animated.View>
  );

  if (!playful) return svg;

  return (
    <Pressable onPress={handlePlay} accessibilityRole="button" accessibilityLabel="Chơi cùng trợ lý" style={styles.wrap}>
      {svg}
      <Animated.View pointerEvents="none" style={[styles.spark, { left: '2%', top: '12%' }, leftSparkStyle]}>
        <Text style={styles.sparkText}>{sparkChar}</Text>
      </Animated.View>
      <Animated.View pointerEvents="none" style={[styles.spark, { right: '2%', top: '12%' }, rightSparkStyle]}>
        <Text style={styles.sparkText}>{sparkChar}</Text>
      </Animated.View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  wrap: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  spark: {
    position: 'absolute',
  },
  sparkText: {
    color: '#D49A73',
    fontSize: 18,
    fontWeight: '700',
  },
});
