import { BundledImage } from '@/components/bundled-image';
import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { activityItems } from '@/constants/content';
import { cardShadow, scrollBottomGap, screenPadding } from '@/constants/ui';
import { Colors, Fonts } from '@/constants/theme';
import { useAppContext } from '@/context/app-context';

export default function DetailsScreen() {
  const params = useLocalSearchParams<{ id: string }>();
  const item = activityItems.find((entry) => entry.id === params.id) ?? activityItems[0];
  const { isDarkMode } = useAppContext();
  const colors = Colors[isDarkMode ? 'dark' : 'light'];

  return (
    <>
      <Stack.Screen options={{ title: 'Details' }} />
      <ScrollView
        style={{ backgroundColor: colors.background }}
        contentContainerStyle={[styles.content, { paddingBottom: scrollBottomGap }]}>
        <Animated.View
          entering={FadeInDown.springify()}
          style={[styles.heroCard, { borderColor: colors.border }, cardShadow(isDarkMode)]}>
          <BundledImage source={item.detailImage} style={styles.heroImage} contentFit="cover" />
          <View style={[styles.overlay, { backgroundColor: `${item.accent}D8` }]}>
            <Text style={styles.tag}>FEATURED ACTIVITY</Text>
            <Text style={styles.heroTitle}>{item.company}</Text>
          </View>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(80).springify()}
          style={[
            styles.infoCard,
            { backgroundColor: colors.card, borderColor: colors.border },
            cardShadow(isDarkMode),
          ]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Activity Overview</Text>
          <Text style={[styles.body, { color: colors.muted }]}>{item.activity}</Text>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Strategic Details</Text>
          <Text style={[styles.body, { color: colors.muted }]}>{item.details}</Text>
          <View style={[styles.badgeRow, { borderColor: colors.border }]}>
            <Text style={[styles.badge, { color: item.accent }]}>Professional</Text>
            <Text style={[styles.badge, { color: item.accent }]}>Premium Process</Text>
            <Text style={[styles.badge, { color: item.accent }]}>Enterprise Focus</Text>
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
  },
  tag: {
    color: '#fff',
    fontSize: 12,
    letterSpacing: 1.2,
    fontWeight: '700',
  },
  heroTitle: {
    marginTop: 6,
    color: '#fff',
    fontFamily: Fonts.rounded,
    fontSize: 28,
    fontWeight: '800',
  },
  infoCard: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 14,
  },
  sectionTitle: {
    marginTop: 10,
    fontSize: 17,
    fontWeight: '800',
  },
  body: {
    marginTop: 6,
    fontSize: 14,
    lineHeight: 21,
  },
  badgeRow: {
    marginTop: 14,
    borderTopWidth: 1,
    paddingTop: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  badge: {
    fontSize: 12,
    fontWeight: '700',
    backgroundColor: '#ffffff20',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
});
