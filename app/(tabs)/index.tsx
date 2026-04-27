import { BundledImage } from '@/components/bundled-image';
import { router } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { SectionHeader } from '@/components/section-header';
import { activityItems, featuredBlogItems, featuredServices } from '@/constants/content';
import { AppImages } from '@/constants/images';
import { cardShadow, scrollBottomGap, screenPadding } from '@/constants/ui';
import { Colors, Fonts } from '@/constants/theme';
import { useAppContext } from '@/context/app-context';

export default function HomeScreen() {
  const { isDarkMode, profile } = useAppContext();
  const colors = Colors[isDarkMode ? 'dark' : 'light'];

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[styles.container, { paddingBottom: scrollBottomGap }]}>
      <Animated.View entering={FadeInDown.springify()} style={styles.heroWrap}>
        <BundledImage source={AppImages.homeHero} style={styles.heroImage} contentFit="cover" />
        <View style={styles.heroOverlay}>
          <Text style={styles.heroTag}>CPD DIRECT LIMITED</Text>
          <Text style={styles.heroTitle}>Ultra Premium Activity Platform</Text>
          <Text style={styles.heroSub}>Holding companies · professional orders · instant PDFs</Text>
        </View>
      </Animated.View>

      <SectionHeader
        colors={colors}
        eyebrow="Command center"
        title="At a glance"
        subtitle="One tap to move through the experience."
      />

      <Animated.View
        entering={FadeInDown.delay(50).springify()}
        style={[
          styles.card,
          { backgroundColor: colors.card, borderColor: colors.border },
          cardShadow(isDarkMode),
        ]}>
        <Text style={[styles.innerSection, { color: colors.text }]}>Quick actions</Text>
        <View style={styles.quickGrid}>
          {(
            [
              { bg: '#2B6EF2', icon: '🛒', label: 'New Order', to: '/(tabs)/order' as const },
              { bg: '#7C3AED', icon: profile?.avatar ?? '🧑', label: 'My Profile', to: '/profile' as const },
              { bg: '#0EA5E9', icon: '🏢', label: 'Activities', to: '/(tabs)/activities' as const },
              { bg: '#10B981', icon: '✉️', label: 'Contact', to: '/(tabs)/contacts' as const },
            ] as const
          ).map((item) => (
            <Pressable
              key={item.label}
              style={({ pressed }) => [
                styles.quickButton,
                { backgroundColor: item.bg, opacity: pressed ? 0.9 : 1, transform: pressed ? [{ scale: 0.98 }] : [] },
              ]}
              onPress={() => router.push(item.to)}>
              <Text style={styles.quickIcon}>{item.icon}</Text>
              <Text style={styles.quickLabel}>{item.label}</Text>
            </Pressable>
          ))}
        </View>
      </Animated.View>

      <Animated.View
        entering={FadeInDown.delay(100).springify()}
        style={[
          styles.card,
          { backgroundColor: colors.card, borderColor: colors.border },
          cardShadow(isDarkMode),
        ]}>
        <Text style={[styles.innerSection, { color: colors.text }]}>Featured services</Text>
        {featuredServices.map((service, idx) => (
          <View
            key={service}
            style={[
              styles.serviceRow,
              idx === 0 && styles.serviceRowFirst,
              { borderColor: colors.border },
            ]}>
            <View
              style={[
                styles.bulletPill,
                { backgroundColor: `${activityItems[idx % activityItems.length]?.accent ?? colors.tint}22` },
              ]}>
              <Text style={[styles.bulletNum, { color: activityItems[idx % activityItems.length]?.accent ?? colors.tint }]}>
                {idx + 1}
              </Text>
            </View>
            <Text style={[styles.serviceText, { color: colors.muted }]}>{service}</Text>
          </View>
        ))}
      </Animated.View>

      <Animated.View
        entering={FadeInDown.delay(150).springify()}
        style={[
          styles.card,
          { backgroundColor: colors.card, borderColor: colors.border },
          cardShadow(isDarkMode),
        ]}>
        <Text style={[styles.innerSection, { color: colors.text }]}>Feature blogs</Text>
        {featuredBlogItems.map((post, pIdx) => (
          <Pressable
            key={post.id}
            style={({ pressed }) => [
              styles.blogRow,
              pIdx === 0 && styles.blogRowFirst,
              { borderColor: colors.border, opacity: pressed ? 0.92 : 1 },
            ]}
            onPress={() => router.push(`/blog/${post.id}`)}>
            <BundledImage source={post.image} style={styles.blogImage} contentFit="cover" />
            <View style={styles.blogContent}>
              <Text style={[styles.blogTitle, { color: colors.text }]}>{post.title}</Text>
              <Text style={[styles.blogExcerpt, { color: colors.muted }]} numberOfLines={2}>
                {post.excerpt}
              </Text>
              <Text style={[styles.readMore, { color: colors.tint }]}>Read article →</Text>
            </View>
          </Pressable>
        ))}
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: screenPadding.horizontal, gap: 16 },
  heroWrap: {
    borderRadius: 28,
    overflow: 'hidden',
  },
  heroImage: { width: '100%', height: 280 },
  heroOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: 16,
    backgroundColor: '#00000066',
  },
  heroTag: {
    color: '#E2E8F0',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.1,
  },
  heroTitle: {
    marginTop: 8,
    color: '#fff',
    fontSize: 30,
    lineHeight: 35,
    fontWeight: '800',
    fontFamily: Fonts.rounded,
  },
  heroSub: {
    marginTop: 6,
    color: '#E2E8F0',
    fontSize: 13,
    lineHeight: 18,
  },
  card: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 16,
  },
  innerSection: { fontSize: 16, fontWeight: '800', marginBottom: 12, fontFamily: Fonts.rounded },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  quickButton: {
    width: '48.5%',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 12,
  },
  quickIcon: {
    fontSize: 20,
  },
  quickLabel: {
    marginTop: 6,
    color: '#fff',
    fontWeight: '700',
  },
  serviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    paddingVertical: 12,
    gap: 12,
  },
  serviceRowFirst: { borderTopWidth: 0, paddingTop: 0 },
  bulletPill: { width: 28, height: 28, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  bulletNum: { fontSize: 13, fontWeight: '800' },
  serviceText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
  },
  blogRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    paddingTop: 12,
    marginTop: 10,
    gap: 12,
  },
  blogRowFirst: { borderTopWidth: 0, marginTop: 0, paddingTop: 0 },
  blogImage: {
    width: 88,
    height: 88,
    borderRadius: 16,
  },
  blogContent: {
    flex: 1,
  },
  blogTitle: {
    fontWeight: '700',
    fontSize: 15,
    lineHeight: 21,
  },
  blogExcerpt: {
    marginTop: 4,
    fontSize: 13,
    lineHeight: 18,
  },
  readMore: { marginTop: 8, fontSize: 13, fontWeight: '700' },
});
