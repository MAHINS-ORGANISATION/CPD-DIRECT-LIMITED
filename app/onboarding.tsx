import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import {
  Animated,
  FlatList,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  type ListRenderItemInfo,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BundledImage } from '@/components/bundled-image';
import { AppImages } from '@/constants/images';
import { useAppContext } from '@/context/app-context';
import { cardShadow } from '@/constants/ui';
import { Colors, Fonts } from '@/constants/theme';

const slides = [
  {
    title: 'Welcome to CPD Direct',
    description:
      'Review holding-company activities in a focused, presentation-style experience—built for clarity from the first screen.',
    image: AppImages.onboarding1,
  },
  {
    title: 'Structured professional orders',
    description:
      'Submit service requests through a clear, formal flow. No pricing noise—just scope, contact preference, and confirmation.',
    image: AppImages.onboarding2,
  },
  {
    title: 'PDFs generated on your device',
    description:
      'Produce a polished order summary as a PDF locally. Your profile details are included only where you expect them.',
    image: AppImages.onboarding3,
  },
] as const;

const FOOTER_HEIGHT = 148;

type Slide = (typeof slides)[number];

export default function OnboardingScreen() {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef<FlatList<Slide>>(null);
  const scrollX = useRef(new Animated.Value(0)).current;
  const indexRef = useRef(0);
  const { completeOnboarding, isDarkMode } = useAppContext();
  const colors = Colors[isDarkMode ? 'dark' : 'light'];

  const heroHeight = Math.min(Math.round(height * 0.34), 288);
  const topPad = insets.top + 8;
  const bottomPad = Math.max(insets.bottom, 16) + FOOTER_HEIGHT;
  const slideWidth = Math.max(width, 1);

  const leaveToApp = useCallback(
    (feedback: 'skip' | 'complete') => {
      try {
        if (feedback === 'complete') {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        } else {
          Haptics.selectionAsync();
        }
      } catch {
        /* haptics unavailable */
      }
      completeOnboarding();
      router.replace('/(tabs)');
    },
    [completeOnboarding]
  );

  const goNext = useCallback(() => {
    if (activeIndex < slides.length - 1) {
      try {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      } catch {
        /* noop */
      }
      listRef.current?.scrollToIndex({ index: activeIndex + 1, animated: true });
      return;
    }
    leaveToApp('complete');
  }, [activeIndex, leaveToApp]);

  const onMomentumScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (!slideWidth) return;
      const next = Math.round(event.nativeEvent.contentOffset.x / slideWidth);
      if (next !== indexRef.current) {
        indexRef.current = next;
        setActiveIndex(next);
        try {
          Haptics.selectionAsync();
        } catch {
          /* noop */
        }
      }
    },
    [slideWidth]
  );

  const renderSlide = useCallback(
    ({ item, index }: ListRenderItemInfo<Slide>) => (
      <View
        style={[styles.slide, { width: slideWidth, paddingTop: topPad, paddingBottom: bottomPad }]}
        accessible
        accessibilityLabel={`${item.title}. Step ${index + 1} of ${slides.length}.`}>
        <View
          style={[
            styles.heroFrame,
            {
              height: heroHeight,
              borderColor: colors.border,
              backgroundColor: isDarkMode ? '#0c1017' : '#e4ebf7',
            },
            cardShadow(isDarkMode),
          ]}>
          <BundledImage
            source={item.image}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            transition={280}
          />
        </View>

        <View
          style={[
            styles.copyBlock,
            { backgroundColor: colors.card, borderColor: colors.border },
            cardShadow(isDarkMode),
          ]}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            bounces={false}
            nestedScrollEnabled
            contentContainerStyle={styles.copyScrollContent}>
            <Text style={[styles.kicker, { color: colors.tint }]}>CPD Direct</Text>
            <Text style={[styles.title, { color: colors.text }]}>{item.title}</Text>
            <Text style={[styles.description, { color: colors.muted, fontFamily: Fonts.sans }]}>{item.description}</Text>
          </ScrollView>
        </View>
      </View>
    ),
    [bottomPad, colors, heroHeight, isDarkMode, slideWidth, topPad]
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Skip introduction"
        accessibilityHint="Go to the main app without viewing the remaining steps"
        style={({ pressed }) => [
          styles.skip,
          {
            top: insets.top + 4,
            right: Math.max(20, insets.right),
            opacity: pressed ? 0.65 : 1,
            minWidth: 44,
            minHeight: 44,
            justifyContent: 'center',
            alignItems: 'flex-end',
          },
        ]}
        onPress={() => leaveToApp('skip')}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
        <Text style={[styles.skipLabel, { color: colors.muted }]}>Skip</Text>
      </Pressable>

      <FlatList
        ref={listRef}
        data={[...slides]}
        horizontal
        pagingEnabled
        style={styles.list}
        showsHorizontalScrollIndicator={false}
        initialNumToRender={slides.length}
        maxToRenderPerBatch={slides.length}
        windowSize={3}
        removeClippedSubviews={false}
        {...(Platform.OS === 'ios' ? { decelerationRate: 'fast' as const } : {})}
        overScrollMode="never"
        getItemLayout={(_, index) => ({ length: slideWidth, offset: slideWidth * index, index })}
        onScrollToIndexFailed={({ index }) => {
          setTimeout(() => {
            listRef.current?.scrollToIndex({ index, animated: true, viewPosition: 0.5 });
          }, 100);
        }}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], { useNativeDriver: false })}
        scrollEventThrottle={16}
        onMomentumScrollEnd={onMomentumScrollEnd}
        keyExtractor={(item) => item.title}
        renderItem={renderSlide}
        accessibilityLabel="Onboarding steps"
      />

      <View
        pointerEvents="box-none"
        style={[
          styles.footer,
          {
            paddingBottom: Math.max(insets.bottom, 14) + 6,
            paddingHorizontal: Math.max(22, insets.left, insets.right),
            backgroundColor: colors.background,
            borderTopColor: colors.border,
          },
        ]}>
        <Text
          style={[styles.stepLabel, { color: colors.muted }]}
          accessibilityLiveRegion="polite"
          accessibilityRole="text">
          Step {activeIndex + 1} of {slides.length}
        </Text>

        <View style={styles.dots} importantForAccessibility="no-hide-descendants">
          {slides.map((_, index) => {
            const w = slideWidth;
            const inputRange = [(index - 1) * w, index * w, (index + 1) * w];
            const dotW = scrollX.interpolate({
              inputRange,
              outputRange: [6, 24, 6],
              extrapolate: 'clamp',
            });
            const opacity = scrollX.interpolate({
              inputRange,
              outputRange: [0.3, 1, 0.3],
              extrapolate: 'clamp',
            });
            return (
              <Animated.View
                key={String(index)}
                style={[styles.dot, { width: dotW, opacity, backgroundColor: colors.tint }]}
              />
            );
          })}
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityState={{ busy: false }}
          accessibilityLabel={activeIndex === slides.length - 1 ? 'Get started with CPD Direct' : 'Next onboarding step'}
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: colors.tint, opacity: pressed ? 0.92 : 1 },
            cardShadow(isDarkMode),
          ]}
          onPress={goNext}>
          <Text style={styles.buttonLabel}>{activeIndex === slides.length - 1 ? 'Get started' : 'Next'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { flex: 1 },
  skip: { position: 'absolute', zIndex: 2, paddingHorizontal: 4 },
  skipLabel: { fontSize: 16, fontWeight: '600', letterSpacing: 0.2 },
  slide: {
    flex: 1,
    paddingHorizontal: 22,
    gap: 18,
  },
  heroFrame: {
    width: '100%',
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
  },
  copyBlock: {
    flex: 1,
    minHeight: 0,
    maxHeight: 320,
    borderRadius: 18,
    borderWidth: StyleSheet.hairlineWidth,
  },
  copyScrollContent: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    flexGrow: 1,
  },
  kicker: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  title: {
    fontSize: 23,
    fontWeight: '800',
    fontFamily: Fonts.rounded,
    lineHeight: 29,
    letterSpacing: -0.3,
  },
  description: {
    marginTop: 12,
    fontSize: 16,
    lineHeight: 24,
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: 14,
  },
  stepLabel: {
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.4,
    marginBottom: 10,
  },
  dots: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 16,
  },
  dot: { height: 6, borderRadius: 999 },
  button: {
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 50,
    paddingVertical: 14,
    paddingHorizontal: 24,
  },
  buttonLabel: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
