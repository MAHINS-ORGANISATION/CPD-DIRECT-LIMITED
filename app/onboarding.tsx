import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Animated, FlatList, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppImages } from '@/constants/images';
import { useAppContext } from '@/context/app-context';
import { cardShadow } from '@/constants/ui';
import { Colors, Fonts } from '@/constants/theme';

const slides = [
  {
    icon: '✨',
    tint: '#2B6EF2',
    title: 'Welcome to CPD Direct',
    description:
      'Explore activities of holding companies with a beautiful, focused experience built for professional discovery.',
    image: AppImages.onboarding1,
  },
  {
    icon: '🛒',
    tint: '#7C3AED',
    title: 'Order Services Professionally',
    description:
      'Request products and services in a clean flow without pricing noise, designed for formal business handling.',
    image: AppImages.onboarding2,
  },
  {
    icon: '📄',
    tint: '#10B981',
    title: 'Generate Your PDF Instantly',
    description:
      'Confirm orders and instantly generate a polished PDF with welcome details, summary, and your profile footer.',
    image: AppImages.onboarding3,
  },
];

export default function OnboardingScreen() {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef<FlatList<(typeof slides)[number]>>(null);
  const scrollX = useRef(new Animated.Value(0)).current;
  const { completeOnboarding, isDarkMode } = useAppContext();
  const colors = Colors[isDarkMode ? 'dark' : 'light'];
  const slideTopPad = insets.top + 16;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Pressable
        style={[styles.skip, { top: insets.top + 8 }]}
        onPress={() => {
          completeOnboarding();
          router.replace('/(tabs)');
        }}>
        <Text style={[styles.skipLabel, { color: colors.tint }]}>Skip</Text>
      </Pressable>
      <FlatList
        ref={listRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        initialNumToRender={3}
        windowSize={3}
        removeClippedSubviews={false}
        getItemLayout={(_, index) => ({ length: width, offset: width * index, index })}
        onScrollToIndexFailed={({ index }) => {
          setTimeout(() => {
            listRef.current?.scrollToIndex({ index, animated: true, viewPosition: 0.5 });
          }, 100);
        }}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], { useNativeDriver: false })}
        scrollEventThrottle={16}
        onMomentumScrollEnd={(event) => {
          if (!width) return;
          const nextIndex = Math.round(event.nativeEvent.contentOffset.x / width);
          setActiveIndex(nextIndex);
        }}
        keyExtractor={(item) => item.title}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width, paddingTop: slideTopPad }]}>
            <Image source={item.image} style={styles.image} contentFit="cover" transition={0} cachePolicy="memory" />
            <View
              style={[
                styles.gradientCard,
                { backgroundColor: colors.card, borderColor: colors.border },
                cardShadow(isDarkMode),
              ]}>
              <View style={[styles.iconBubble, { backgroundColor: item.tint }]}>
                <Text style={styles.iconText}>{item.icon}</Text>
              </View>
              <Text style={[styles.title, { color: colors.text }]}>{item.title}</Text>
              <Text style={[styles.description, { color: colors.muted }]}>{item.description}</Text>
            </View>
          </View>
        )}
      />

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 16) + 8 }]}>
        <View style={styles.dots}>
          {slides.map((slide, index) => {
            const inputRange = [(index - 1) * width, index * width, (index + 1) * width];
            const dotWidth = scrollX.interpolate({
              inputRange,
              outputRange: [8, 26, 8],
              extrapolate: 'clamp',
            });
            const opacity = scrollX.interpolate({
              inputRange,
              outputRange: [0.35, 1, 0.35],
              extrapolate: 'clamp',
            });
            return (
              <Animated.View
                key={slide.title}
                style={[
                  styles.dot,
                  {
                    backgroundColor: activeIndex === index ? slide.tint : colors.border,
                    width: dotWidth,
                    opacity,
                  },
                ]}
              />
            );
          })}
        </View>
        <Pressable
          style={[styles.button, { backgroundColor: colors.tint }, cardShadow(isDarkMode)]}
          onPress={() => {
            if (activeIndex < slides.length - 1) {
              listRef.current?.scrollToIndex({ index: activeIndex + 1, animated: true });
              return;
            }
            completeOnboarding();
            router.replace('/(tabs)');
          }}>
          <Text style={styles.buttonLabel}>{activeIndex === slides.length - 1 ? 'Start Exploring' : 'Next'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  skip: { position: 'absolute', right: 20, zIndex: 10, paddingVertical: 8, paddingHorizontal: 4 },
  skipLabel: { fontSize: 15, fontWeight: '800' },
  slide: {
    flex: 1,
    paddingHorizontal: 18,
    paddingBottom: 16,
  },
  image: {
    flex: 1,
    borderRadius: 28,
  },
  gradientCard: {
    marginTop: -84,
    borderRadius: 22,
    paddingHorizontal: 18,
    paddingVertical: 16,
    borderWidth: 1,
    marginHorizontal: 8,
  },
  iconBubble: {
    width: 48,
    height: 48,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  iconText: {
    fontSize: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    fontFamily: Fonts.rounded,
  },
  description: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 21,
  },
  footer: { paddingHorizontal: 20 },
  dots: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 18,
  },
  dot: { height: 8, borderRadius: 999 },
  button: {
    borderRadius: 16,
    alignItems: 'center',
    paddingVertical: 14,
  },
  buttonLabel: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
