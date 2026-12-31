import { Image, ImageContentFit, ImageSource } from 'expo-image';
import React, { createContext, useContext, useState } from 'react';
import { LayoutChangeEvent, StyleProp, View, ViewStyle } from 'react-native';
import { preparedImage } from './launchAssets';
import { colors } from '@/theme/tokens';

interface ScrollMetrics {
  scrollY: number;
  viewportHeight: number;
}

const LazyScrollContext = createContext<ScrollMetrics | null>(null);

/**
 * Provides scroll position and viewport height so below-fold LazyMedia items
 * defer mounting/decoding until within a 220px buffer of the visible fold.
 */
export function LazyScrollProvider({
  scrollY,
  viewportHeight,
  children,
}: {
  scrollY: number;
  viewportHeight: number;
  children: React.ReactNode;
}) {
  return (
    <LazyScrollContext.Provider value={{ scrollY, viewportHeight }}>
      {children}
    </LazyScrollContext.Provider>
  );
}

interface LazyMediaProps {
  source: ImageSource | number;
  style?: StyleProp<ViewStyle>;
  contentFit?: ImageContentFit;
  eager?: boolean;
  onSettled?: () => void;
  accessibilityLabel?: string;
}

export function LazyMedia({
  source,
  style,
  contentFit = 'cover',
  eager = false,
  onSettled,
  accessibilityLabel,
}: LazyMediaProps) {
  const scrollCtx = useContext(LazyScrollContext);
  const [layoutY, setLayoutY] = useState<number | null>(null);

  const handleLayout = (e: LayoutChangeEvent) => {
    setLayoutY(e.nativeEvent.layout.y);
  };

  const resolved = typeof source === 'number' ? preparedImage(source) : source;
  const shouldRender =
    eager ||
    !scrollCtx ||
    (layoutY !== null && layoutY <= scrollCtx.scrollY + scrollCtx.viewportHeight + 220);

  return (
    <View
      onLayout={!eager && scrollCtx ? handleLayout : undefined}
      style={[{ backgroundColor: colors.softSand, overflow: 'hidden' }, style]}
    >
      {shouldRender ? (
        <Image
          source={resolved}
          onLayout={resolved !== source ? onSettled : undefined}
          onLoad={onSettled}
          onError={onSettled}
          style={{ width: '100%', height: '100%' }}
          contentFit={contentFit}
          cachePolicy="memory-disk"
          transition={eager ? 0 : 180}
          accessibilityLabel={accessibilityLabel}
        />
      ) : null}
    </View>
  );
}
