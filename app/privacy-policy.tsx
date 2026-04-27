import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { SectionHeader } from '@/components/section-header';
import { Colors, Fonts } from '@/constants/theme';
import { cardShadow, scrollBottomGap, screenPadding } from '@/constants/ui';
import { useAppContext } from '@/context/app-context';

export default function PrivacyPolicyScreen() {
  const { isDarkMode } = useAppContext();
  const colors = Colors[isDarkMode ? 'dark' : 'light'];

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[styles.content, { paddingBottom: scrollBottomGap }]}>
      <SectionHeader
        colors={colors}
        eyebrow="Trust"
        title="In-app privacy"
        subtitle="Plain language, no hidden data flows."
      />
      <View
        style={[
          styles.card,
          { backgroundColor: colors.card, borderColor: colors.border },
          cardShadow(isDarkMode),
        ]}>
        <Text style={[styles.heading, { color: colors.text, fontFamily: Fonts.rounded }]}>1 · Permissions</Text>
        <Text style={[styles.body, { color: colors.muted }]}>
          CPD Direct avoids unnecessary runtime permissions. The app is designed so day-to-day use does not require
          camera, location, contacts, or broad storage access.
        </Text>
      </View>
      <View
        style={[
          styles.card,
          { backgroundColor: colors.card, borderColor: colors.border },
          cardShadow(isDarkMode),
        ]}>
        <Text style={[styles.heading, { color: colors.text, fontFamily: Fonts.rounded }]}>2 · Data</Text>
        <Text style={[styles.body, { color: colors.muted }]}>
          We do not run analytics or send your form fields to our servers. Optional profile and settings are stored
          locally on your device with AsyncStorage so the app can work offline; clearing app data removes them.
        </Text>
      </View>
      <View
        style={[
          styles.card,
          { backgroundColor: colors.card, borderColor: colors.border },
          cardShadow(isDarkMode),
        ]}>
        <Text style={[styles.heading, { color: colors.text, fontFamily: Fonts.rounded }]}>3 · Your control</Text>
        <Text style={[styles.body, { color: colors.muted }]}>
          You can edit or delete your profile at any time. Deleting it removes the stored profile from this device
          immediately.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: screenPadding.horizontal, gap: 14 },
  card: { borderWidth: 1, borderRadius: 22, padding: 16 },
  heading: { fontSize: 17, fontWeight: '800' },
  body: { marginTop: 8, fontSize: 15, lineHeight: 24 },
});
