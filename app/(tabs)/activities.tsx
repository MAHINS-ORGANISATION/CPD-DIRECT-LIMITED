import { BundledImage } from '@/components/bundled-image';
import { router } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { SectionHeader } from '@/components/section-header';
import { activityItems } from '@/constants/content';
import { cardShadow, scrollBottomGap, screenPadding } from '@/constants/ui';
import { Colors, Fonts } from '@/constants/theme';
import { useAppContext } from '@/context/app-context';

export default function ActivitiesScreen() {
  const { isDarkMode } = useAppContext();
  const colors = Colors[isDarkMode ? 'dark' : 'light'];

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[styles.content, { paddingBottom: scrollBottomGap }]}>
      <SectionHeader
        colors={colors}
        eyebrow="Portfolio"
        title="Holding company activities"
        subtitle="Curated activities from representative entities—tap through for a luxurious detail view."
      />
      {activityItems.map((item, index) => (
        <Animated.View
          entering={FadeInDown.delay(index * 90).springify()}
          key={item.id}
          style={[
            styles.card,
            { backgroundColor: colors.card, borderColor: colors.border },
            cardShadow(isDarkMode),
          ]}>
          <View style={[styles.imageWrap, { backgroundColor: `${item.accent}15` }]}>
            <BundledImage source={item.image} style={styles.image} contentFit="cover" />
            <View style={[styles.imageAccent, { backgroundColor: item.accent }]} />
          </View>
          <Text style={[styles.company, { color: colors.text, fontFamily: Fonts.rounded }]}>{item.company}</Text>
          <Text style={[styles.activity, { color: colors.muted }]}>{item.activity}</Text>
          <Pressable
            style={({ pressed }) => [
              styles.detailsButton,
              { backgroundColor: item.accent, opacity: pressed ? 0.92 : 1, transform: pressed ? [{ scale: 0.99 }] : [] },
            ]}
            onPress={() => router.push(`/details/${item.id}`)}>
            <Text style={styles.detailsButtonLabel}>Open details</Text>
          </Pressable>
        </Animated.View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: screenPadding.horizontal, gap: 16 },
  card: { borderWidth: 1, borderRadius: 22, padding: 14, overflow: 'hidden' },
  imageWrap: { borderRadius: 16, padding: 2, position: 'relative' },
  image: { width: '100%', height: 176, borderRadius: 14 },
  imageAccent: { position: 'absolute', right: 10, top: 10, width: 4, height: 40, borderRadius: 2 },
  company: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: '700',
  },
  activity: {
    marginTop: 6,
    fontSize: 14,
    lineHeight: 20,
  },
  detailsButton: {
    marginTop: 12,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  detailsButtonLabel: {
    color: '#fff',
    fontWeight: '700',
  },
});
