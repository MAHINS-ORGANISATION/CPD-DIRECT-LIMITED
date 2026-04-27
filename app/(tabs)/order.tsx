import { useHeaderHeight } from '@react-navigation/elements';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import Animated, { FadeInDown } from 'react-native-reanimated';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { SectionHeader } from '@/components/section-header';
import { Colors, Fonts } from '@/constants/theme';
import { cardShadow, scrollBottomGap, screenPadding } from '@/constants/ui';
import { useAppContext } from '@/context/app-context';
import { generateOrderPdf } from '@/utils/pdf';

const serviceOptions = [
  'Corporate Activity Briefing',
  'Strategic Operations Support',
  'Subsidiary Process Mapping',
  'Compliance Review Support',
  'Executive Consultation Session',
];

export default function OrderScreen() {
  const headerHeight = useHeaderHeight();
  const { isDarkMode, profile } = useAppContext();
  const colors = Colors[isDarkMode ? 'dark' : 'light'];
  const [company, setCompany] = useState('Orion Capital Holdings');
  const [selectedServices, setSelectedServices] = useState<string[]>([serviceOptions[0]]);
  const [notes, setNotes] = useState('');
  const [contactMethod, setContactMethod] = useState<'Email' | 'In-app message'>('Email');
  const [deliveryTimeline, setDeliveryTimeline] = useState<'Standard' | 'Priority'>('Standard');
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  const isValidOrder = useMemo(() => selectedServices.length > 0, [selectedServices.length]);

  const toggleService = (service: string) => {
    setSelectedServices((current) =>
      current.includes(service) ? current.filter((item) => item !== service) : [...current, service]
    );
  };

  const handleConfirmOrder = async () => {
    if (!profile) {
      Alert.alert('Create profile first', 'Please create your profile before generating order PDF.', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Create Profile', onPress: () => router.push('/profile') },
      ]);
      return;
    }

    if (!isValidOrder) {
      Alert.alert('Select at least one service', 'Choose one or more services to continue.');
      return;
    }

    setIsGeneratingPdf(true);
    try {
      const pdf = await generateOrderPdf(
        {
          company,
          services: selectedServices,
          notes,
          contactMethod,
          deliveryTimeline,
        },
        profile
      );

      const detail = pdf.sharedViaSheet
        ? 'Use the system sheet to save the PDF to Files, attach it to email, or share it with your team.'
        : 'The PDF was written to app storage. Open your Files app or a file manager and look in this app’s documents or cache for the generated PDF.';

      Alert.alert('Order confirmed', `Your order confirmation PDF is ready.\n\n${detail}`, [
        {
          text: 'Go to Contacts',
          onPress: () => router.push('/(tabs)/contacts'),
        },
      ]);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      Alert.alert('PDF generation failed', `${message}\n\nPlease try again. Everything works fully offline—no network is required.`);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={headerHeight}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="interactive"
        style={{ backgroundColor: colors.background }}
        contentContainerStyle={[styles.content, { paddingBottom: scrollBottomGap }]}>
      <SectionHeader
        colors={colors}
        eyebrow="Order desk"
        title="Professional ordering"
        subtitle="Structured intake, clear selections, and a confirmation PDF. No pricing in-app."
      />

      <Animated.View
        entering={FadeInDown.springify()}
        style={[
          styles.card,
          { backgroundColor: colors.card, borderColor: colors.border },
          cardShadow(isDarkMode),
        ]}>
        <Text style={[styles.heading, { color: colors.text, fontFamily: Fonts.rounded }]}>1 · Company & contact</Text>
        <Text style={[styles.subtitle, { color: colors.muted }]}>
          Name the company track and how we should follow up.
        </Text>
        <Text style={[styles.sectionLabel, { color: colors.text }]}>Holding company</Text>
        <TextInput
          value={company}
          onChangeText={setCompany}
          style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]}
          placeholder="Company name"
          placeholderTextColor={colors.muted}
        />
        <Text style={[styles.sectionLabel, { color: colors.text }]}>Preferred contact</Text>
        <View style={styles.inlineGroup}>
          {(['Email', 'In-app message'] as const).map((item) => {
            const active = contactMethod === item;
            return (
              <Pressable
                key={item}
                style={({ pressed }) => [
                  styles.inlinePill,
                  {
                    borderColor: active ? colors.tint : colors.border,
                    backgroundColor: active ? `${colors.tint}22` : colors.background,
                    opacity: pressed ? 0.9 : 1,
                  },
                ]}
                onPress={() => setContactMethod(item)}>
                <Text style={{ color: active ? colors.tint : colors.text, fontWeight: '700' }}>{item}</Text>
              </Pressable>
            );
          })}
        </View>
      </Animated.View>

      <Animated.View
        entering={FadeInDown.delay(60).springify()}
        style={[
          styles.card,
          { backgroundColor: colors.card, borderColor: colors.border },
          cardShadow(isDarkMode),
        ]}>
        <Text style={[styles.heading, { color: colors.text, fontFamily: Fonts.rounded }]}>2 · Services & timeline</Text>
        <Text style={[styles.subtitle, { color: colors.muted }]}>Select one or more services, then your delivery mode.</Text>
        <Text style={[styles.sectionLabel, { color: colors.text }]}>Services</Text>
        <View style={styles.chips}>
          {serviceOptions.map((service) => {
            const selected = selectedServices.includes(service);
            return (
              <Pressable
                key={service}
                onPress={() => toggleService(service)}
                style={({ pressed }) => [
                  styles.chip,
                  {
                    borderColor: selected ? colors.tint : colors.border,
                    backgroundColor: selected ? `${colors.tint}22` : colors.background,
                    opacity: pressed ? 0.92 : 1,
                  },
                ]}>
                <Text style={{ color: selected ? colors.tint : colors.text, fontWeight: '600' }}>{service}</Text>
              </Pressable>
            );
          })}
        </View>
        <Text style={[styles.sectionLabel, { color: colors.text }]}>Delivery timeline</Text>
        <View style={styles.inlineGroup}>
          {(['Standard', 'Priority'] as const).map((item) => {
            const active = deliveryTimeline === item;
            return (
              <Pressable
                key={item}
                style={({ pressed }) => [
                  styles.inlinePill,
                  {
                    borderColor: active ? colors.tint : colors.border,
                    backgroundColor: active ? `${colors.tint}22` : colors.background,
                    opacity: pressed ? 0.9 : 1,
                  },
                ]}
                onPress={() => setDeliveryTimeline(item)}>
                <Text style={{ color: active ? colors.tint : colors.text, fontWeight: '700' }}>{item}</Text>
              </Pressable>
            );
          })}
        </View>
      </Animated.View>

      <Animated.View
        entering={FadeInDown.delay(100).springify()}
        style={[
          styles.card,
          { backgroundColor: colors.card, borderColor: colors.border },
          cardShadow(isDarkMode),
        ]}>
        <Text style={[styles.heading, { color: colors.text, fontFamily: Fonts.rounded }]}>3 · Notes & confirm</Text>
        <Text style={[styles.subtitle, { color: colors.muted }]}>Add context for a crisp PDF. You will be moved to Contacts after success.</Text>
        <Text style={[styles.sectionLabel, { color: colors.text }]}>Notes</Text>
        <TextInput
          value={notes}
          onChangeText={setNotes}
          multiline
          numberOfLines={4}
          style={[
            styles.input,
            styles.notesInput,
            { color: colors.text, borderColor: colors.border, backgroundColor: colors.background },
          ]}
          placeholder="Add your order context"
          placeholderTextColor={colors.muted}
        />
        <Pressable
          onPress={handleConfirmOrder}
          disabled={isGeneratingPdf}
          style={({ pressed }) => [
            styles.confirmButton,
            { backgroundColor: colors.tint, opacity: isGeneratingPdf ? 0.75 : pressed ? 0.9 : 1 },
            pressed && { transform: [{ scale: 0.98 }] },
            cardShadow(isDarkMode),
          ]}>
          <Text style={styles.confirmButtonText}>
            {isGeneratingPdf ? 'Generating PDF...' : 'Confirm & generate PDF'}
          </Text>
        </Pressable>
        <View style={[styles.orderMeta, { borderColor: colors.border }]}>
          <Text style={[styles.metaText, { color: colors.muted }]}>Contact: {contactMethod}</Text>
          <Text style={[styles.metaText, { color: colors.muted }]}>Timeline: {deliveryTimeline}</Text>
          <Text style={[styles.metaText, { color: colors.muted }]}>No pricing shown in the app or PDF by design</Text>
        </View>
      </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  content: { padding: screenPadding.horizontal, gap: 16 },
  card: { borderWidth: 1, borderRadius: 22, padding: 16 },
  heading: { fontSize: 18, fontWeight: '800' },
  subtitle: { marginTop: 6, fontSize: 14, lineHeight: 20 },
  sectionLabel: { marginTop: 14, marginBottom: 8, fontSize: 13, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.6 },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
  },
  notesInput: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  inlineGroup: {
    flexDirection: 'row',
    gap: 8,
  },
  inlinePill: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  confirmButton: {
    marginTop: 16,
    borderRadius: 14,
    alignItems: 'center',
    paddingVertical: 14,
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
  orderMeta: {
    marginTop: 14,
    borderTopWidth: 1,
    paddingTop: 10,
    gap: 4,
  },
  metaText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
