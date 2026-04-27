import { BundledImage } from '@/components/bundled-image';
import Constants from 'expo-constants';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { SectionHeader } from '@/components/section-header';
import { AppImages } from '@/constants/images';
import { Colors, Fonts } from '@/constants/theme';
import { cardShadow, scrollBottomGap, screenPadding } from '@/constants/ui';
import { useAppContext } from '@/context/app-context';

const highlights = [
  'Holding-company activity gallery with rich detail pages',
  'Professional multi-step ordering with PDF confirmation',
  'Local-only profile & theme—no cloud sync',
];

export default function AppInfoScreen() {
  const { isDarkMode } = useAppContext();
  const colors = Colors[isDarkMode ? 'dark' : 'light'];
  const version = Constants.expoConfig?.version ?? '1.0.0';

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[styles.container, { paddingBottom: scrollBottomGap }]}>
      <SectionHeader
        colors={colors}
        eyebrow="Product"
        title="About CPD Direct"
        subtitle="Enterprise polish, consumer-grade presentation."
      />
      <View
        style={[
          styles.card,
          { backgroundColor: colors.card, borderColor: colors.border },
          cardShadow(isDarkMode),
        ]}>
        <View style={styles.brandRow}>
          <BundledImage source={AppImages.logo} style={styles.logo} contentFit="contain" />
          <View style={styles.brandText}>
            <Text style={[styles.title, { color: colors.text, fontFamily: Fonts.rounded }]}>CPD Direct</Text>
            <Text style={[styles.subtitle, { color: colors.muted }]}>CPD DIRECT LIMITED</Text>
            <Text style={[styles.version, { color: colors.tint }]}>v{version}</Text>
          </View>
        </View>
        <Text style={[styles.body, { color: colors.muted }]}>
          Explore portfolio activities, place structured service requests, and receive an elegant order PDF with your
          profile and company story—no pricing surface anywhere in the app.
        </Text>
        {highlights.map((line) => (
          <View key={line} style={styles.bulletRow}>
            <View style={[styles.bullet, { backgroundColor: `${colors.tint}33` }]} />
            <Text style={[styles.bulletText, { color: colors.text }]}>{line}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: screenPadding.horizontal, gap: 16 },
  card: { borderWidth: 1, borderRadius: 22, padding: 18 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  logo: { width: 72, height: 72, borderRadius: 18 },
  brandText: { flex: 1 },
  title: { fontSize: 24, fontWeight: '800' },
  subtitle: { marginTop: 2, fontSize: 12, fontWeight: '800', letterSpacing: 0.8, textTransform: 'uppercase' },
  version: { marginTop: 6, fontSize: 13, fontWeight: '800' },
  body: { marginTop: 12, fontSize: 15, lineHeight: 24 },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginTop: 12 },
  bullet: { width: 6, height: 6, borderRadius: 3, marginTop: 6 },
  bulletText: { flex: 1, fontSize: 14, lineHeight: 21, fontWeight: '600' },
});
