import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface PhusaLogoProps {
  color?: string;
  width?: number;
  stacked?: boolean;
}

/**
 * Exact vector wordmark ported from src/brand/phusa.svg and phusa-stacked.svg.
 */
export function PhusaLogo({ color = '#F8F5EF', width = 112, stacked = false }: PhusaLogoProps) {
  if (stacked) {
    const height = Math.round((width * 136) / 256);
    return (
      <Svg width={width} height={height} viewBox="0 0 256 136" fill={color} accessibilityLabel="Phù Sa">
        <Path transform="translate(0 0)" d="M0 64V0H67L79 12V26L67 38H22V26H65V12H14V64Z" />
        <Path transform="translate(86 0)" d="M0 64V0H14V26H70L82 38V64H68V38H14V64Z" />
        <Path transform="translate(173 0)" d="M-58 0H28V10H-58ZM0 15H14V52H69V0H83V52L71 64H12L0 52Z" />
        <Path transform="translate(37 72)" d="M0 64V52H71V38H0V12L12 0H85V12H14V26H73L85 38V52L73 64Z" />
        <Path transform="translate(127 72)" d="M0 52L46 0H72L84 12V64H70V49H24L35 37H70V13H52L17 52Z" />
      </Svg>
    );
  }
  const height = Math.round((width * 64) / 463);
  return (
    <Svg width={width} height={height} viewBox="0 0 463 64" fill={color} accessibilityLabel="Phù Sa">
      <Path transform="translate(0 0)" d="M0 64V0H67L79 12V26L67 38H22V26H65V12H14V64Z" />
      <Path transform="translate(92 0)" d="M0 64V0H14V26H70L82 38V64H68V38H14V64Z" />
      <Path transform="translate(184 0)" d="M-58 0H28V10H-58ZM0 15H14V52H69V0H83V52L71 64H12L0 52Z" />
      <Path transform="translate(285 0)" d="M0 64V52H71V38H0V12L12 0H85V12H14V26H73L85 38V52L73 64Z" />
      <Path transform="translate(379 0)" d="M0 52L46 0H72L84 12V64H70V49H24L35 37H70V13H52L17 52Z" />
    </Svg>
  );
}
