import { BundledImage } from '@/components/bundled-image';
import { router } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { SectionHeader } from '@/components/section-header';
import { blogItems } from '@/constants/content';
import { cardShadow, scrollBottomGap, screenPadding } from '@/constants/ui';
import { Colors, Fonts } from '@/constants/theme';
import { useAppContext } from '@/context/app-context';

export default function BlogScreen() {
  const { isDarkMode } = useAppContext();
  const colors = Colors[isDarkMode ? 'dark' : 'light'];

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[styles.content, { paddingBottom: scrollBottomGap }]}>
      <SectionHeader
        colors={colors}
        eyebrow="Insights"
        title="Articles & perspective"
        subtitle="Deep dives on governance, ordering, and enterprise-grade experience."
      />
      {blogItems.map((post, index) => (
        <Animated.View key={post.id} entering={FadeInDown.delay(index * 80).springify()}>
          <Pressable
            style={({ pressed }) => [
              styles.card,
              { backgroundColor: colors.card, borderColor: colors.border },
              cardShadow(isDarkMode),
              { opacity: pressed ? 0.95 : 1, transform: pressed ? [{ scale: 0.99 }] : [] },
            ]}
            onPress={() => router.push(`/blog/${post.id}`)}>
            <View style={styles.imageWrap}>
              <BundledImage source={post.image} style={styles.image} contentFit="cover" />
              <View style={styles.imageFade} />
            </View>
            <Text style={[styles.title, { color: colors.text, fontFamily: Fonts.rounded }]}>{post.title}</Text>
            <Text style={[styles.excerpt, { color: colors.muted }]}>{post.excerpt}</Text>
            <Text style={[styles.readMore, { color: colors.tint }]}>Read full article →</Text>
          </Pressable>
        </Animated.View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: screenPadding.horizontal, gap: 16 },
  card: { borderWidth: 1, borderRadius: 22, padding: 0, overflow: 'hidden' },
  imageWrap: { position: 'relative' },
  image: { width: '100%', height: 168, borderTopLeftRadius: 21, borderTopRightRadius: 21 },
  imageFade: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.15)',
    borderTopLeftRadius: 21,
    borderTopRightRadius: 21,
  },
  title: {
    marginTop: 14,
    fontSize: 18,
    fontWeight: '800',
    lineHeight: 25,
    paddingHorizontal: 14,
  },
  excerpt: {
    marginTop: 6,
    fontSize: 14,
    lineHeight: 21,
    paddingHorizontal: 14,
  },
  readMore: { marginTop: 10, marginBottom: 14, paddingHorizontal: 14, fontSize: 13, fontWeight: '800' },
});
