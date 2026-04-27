import { BundledImage } from '@/components/bundled-image';
import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { blogItems, featuredBlogItems } from '@/constants/content';
import { cardShadow, scrollBottomGap, screenPadding } from '@/constants/ui';
import { Colors, Fonts } from '@/constants/theme';
import { useAppContext } from '@/context/app-context';

export default function BlogDetailsScreen() {
  const params = useLocalSearchParams<{ id: string }>();
  const item =
    blogItems.find((entry) => entry.id === params.id) ??
    featuredBlogItems.find((entry) => entry.id === params.id) ??
    blogItems[0];
  const paragraphs = item.content?.length ? item.content : [item.excerpt];
  const { isDarkMode } = useAppContext();
  const colors = Colors[isDarkMode ? 'dark' : 'light'];

  return (
    <>
      <Stack.Screen options={{ title: 'Article' }} />
      <ScrollView
        style={{ backgroundColor: colors.background }}
        contentContainerStyle={[styles.content, { paddingBottom: scrollBottomGap }]}>
        <Animated.View
          entering={FadeInDown.springify()}
          style={[styles.heroCard, { borderColor: colors.border }, cardShadow(isDarkMode)]}>
          <BundledImage source={item.image} style={styles.heroImage} contentFit="cover" />
          <View style={styles.overlay}>
            <Text style={styles.tag}>FEATURED INSIGHT</Text>
            <Text style={styles.heroTitle}>{item.title}</Text>
          </View>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(80).springify()}
          style={[
            styles.infoCard,
            { backgroundColor: colors.card, borderColor: colors.border },
            cardShadow(isDarkMode),
          ]}>
          {paragraphs.map((paragraph, idx) => (
            <Text key={idx} style={[styles.paragraph, { color: colors.text }]}>
              {paragraph}
            </Text>
          ))}
          <View style={[styles.badgeRow, { borderColor: colors.border }]}>
            <Text style={[styles.badge, { color: colors.tint, backgroundColor: `${colors.tint}22` }]}>Thought Leadership</Text>
            <Text style={[styles.badge, { color: colors.tint, backgroundColor: `${colors.tint}22` }]}>5 Min Read</Text>
          </View>
        </Animated.View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  content: { padding: screenPadding.horizontal, gap: 16 },
  heroCard: {
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
  },
  heroImage: {
    width: '100%',
    height: 300,
  },
  overlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: 16,
    backgroundColor: '#00000088',
  },
  tag: {
    color: '#E2E8F0',
    fontSize: 12,
    letterSpacing: 1.2,
    fontWeight: '700',
  },
  heroTitle: {
    marginTop: 6,
    color: '#fff',
    fontFamily: Fonts.rounded,
    fontSize: 26,
    lineHeight: 32,
    fontWeight: '800',
  },
  infoCard: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 18,
  },
  paragraph: {
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 16,
  },
  badgeRow: {
    marginTop: 10,
    borderTopWidth: 1,
    paddingTop: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  badge: {
    fontSize: 13,
    fontWeight: '700',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
});
