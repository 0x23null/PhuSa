import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

// Match the off-centre rings on the web pass. A single static path avoids
// mounting or animating dozens of individual ellipses during launch.
const rings = Array.from({ length: 50 }, (_, i) => {
  const rx = 7 + i * 9;
  const ry = rx * 1.08;
  return `M${399 - rx} 304a${rx} ${ry} 0 0 1 ${rx * 2} 0`;
}).join(' ');

export const MemberBackdrop = memo(function MemberBackdrop() {
  return (
    // The card has padding. SVG percentage dimensions on an absolute child
    // resolve against the content box on Android, leaving a dark strip by the
    // right and bottom edges. Stretch a padding-free native View to all four
    // edges first, then size the SVG within that View.
    <View style={StyleSheet.absoluteFill} pointerEvents="none" accessible={false}>
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 330 210"
        preserveAspectRatio="none"
      >
        <Defs>
          <LinearGradient id="soil" x1="0" y1="0" x2="1" y2=".3">
            <Stop offset=".17" stopColor="#342219" />
            <Stop offset=".78" stopColor="#4C2E1E" />
            <Stop offset="1" stopColor="#754229" />
          </LinearGradient>
          <LinearGradient id="line" x1="0" x2="1" y1="0" y2=".1">
            <Stop offset="0" stopColor="#FFC888" stopOpacity={0.04} />
            <Stop offset=".9" stopColor="#FFC888" stopOpacity={0.15} />
          </LinearGradient>
        </Defs>
        <Rect width={330} height={210} fill="url(#soil)" />
        <Path d={rings} fill="none" stroke="url(#line)" strokeWidth={0.9} />
      </Svg>
    </View>
  );
});
