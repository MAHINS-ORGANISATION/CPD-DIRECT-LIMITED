import { useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { SectionHeader } from '@/components/section-header';
import { Colors, Fonts } from '@/constants/theme';
import { cardShadow, scrollBottomGap, screenPadding } from '@/constants/ui';
import { useAppContext } from '@/context/app-context';

const faqs = [
  {
    q: 'How do I place an order?',
    a: 'Go to the Order tab, choose services, provide notes, and confirm your request to generate your PDF.',
  },
  {
    q: 'Why can I not generate PDF yet?',
    a: 'You must create your profile first. The app needs your profile info to include it at the bottom of the order PDF.',
  },
  {
    q: 'Do you collect user data?',
    a: 'No. This app does not request permissions and does not collect or store personal data on external servers.',
  },
];

export default function ContactsScreen() {
  const { isDarkMode } = useAppContext();
  const colors = Colors[isDarkMode ? 'dark' : 'light'];
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[styles.content, { paddingBottom: scrollBottomGap }]}>
      <SectionHeader
        colors={colors}
        eyebrow="Reach us"
        title="Contact & support"
        subtitle="Email-first, with clear hours and quick answers."
      />
      <View
        style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }, cardShadow(isDarkMode)]}>
        <View style={[styles.iconCircle, { backgroundColor: `${colors.tint}22` }]}>
          <Text style={styles.iconEmoji}>✉️</Text>
        </View>
        <Text style={[styles.heading, { color: colors.text, fontFamily: Fonts.rounded }]}>Email</Text>
        <Pressable
          onPress={() => Linking.openURL('mailto:hello@cpddirect.com')}
          style={({ pressed }) => [styles.emailPill, { borderColor: colors.tint, opacity: pressed ? 0.9 : 1 }]}>
          <Text style={[styles.email, { color: colors.tint }]}>hello@cpddirect.com</Text>
        </Pressable>
        <Text style={[styles.hoursTitle, { color: colors.text }]}>Working hours</Text>
        <View style={styles.hoursList}>
          <View style={[styles.hoursRow, { borderColor: colors.border }]}>
            <Text style={[styles.hoursDay, { color: colors.text }]}>Mon – Fri</Text>
            <Text style={[styles.hours, { color: colors.muted }]}>9:00 AM – 6:00 PM</Text>
          </View>
          <View style={[styles.hoursRow, { borderColor: colors.border }]}>
            <Text style={[styles.hoursDay, { color: colors.text }]}>Saturday</Text>
            <Text style={[styles.hours, { color: colors.muted }]}>10:00 AM – 2:00 PM</Text>
          </View>
          <View style={[styles.hoursRow, { borderColor: colors.border }]}>
            <Text style={[styles.hoursDay, { color: colors.text }]}>Sunday</Text>
            <Text style={[styles.hours, { color: colors.muted }]}>Closed</Text>
          </View>
        </View>
      </View>

      <View
        style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }, cardShadow(isDarkMode)]}>
        <Text style={[styles.heading, { color: colors.text, fontFamily: Fonts.rounded }]}>FAQ</Text>
        {faqs.map((faq) => {
          const isOpen = openFaq === faq.q;
          return (
            <Pressable
              key={faq.q}
              onPress={() => setOpenFaq(isOpen ? null : faq.q)}
              style={({ pressed }) => [
                styles.faqItem,
                { borderColor: colors.border, backgroundColor: isOpen ? `${colors.tint}0D` : 'transparent' },
                pressed && { opacity: 0.95 },
              ]}>
              <View style={styles.faqRow}>
                <Text style={[styles.faqQuestion, { color: colors.text }]}>{faq.q}</Text>
                <Text style={[styles.chevron, { color: colors.tint }]}>{isOpen ? '▾' : '▸'}</Text>
              </View>
              {isOpen ? <Text style={[styles.faqAnswer, { color: colors.muted }]}>{faq.a}</Text> : null}
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: screenPadding.horizontal, gap: 16 },
  card: { borderWidth: 1, borderRadius: 22, padding: 16 },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  iconEmoji: { fontSize: 26 },
  heading: { fontSize: 20, fontWeight: '800' },
  emailPill: { marginTop: 10, alignSelf: 'flex-start', borderWidth: 1.5, borderRadius: 999, paddingVertical: 10, paddingHorizontal: 16 },
  email: { fontSize: 16, fontWeight: '800' },
  hoursTitle: { marginTop: 16, fontSize: 14, fontWeight: '800', letterSpacing: 0.5, textTransform: 'uppercase' },
  hoursList: { marginTop: 8, gap: 0 },
  hoursRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  hoursDay: { fontSize: 14, fontWeight: '700' },
  hours: { fontSize: 14 },
  faqItem: { marginTop: 10, borderWidth: 1, borderRadius: 16, padding: 12 },
  faqRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 },
  faqQuestion: { flex: 1, fontSize: 15, fontWeight: '800', lineHeight: 21 },
  chevron: { fontSize: 16, fontWeight: '800', marginTop: 2 },
  faqAnswer: { marginTop: 8, lineHeight: 20, fontSize: 14 },
});
