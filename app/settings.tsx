import Constants from 'expo-constants';
import { StyleSheet, Switch, Text, View, ScrollView } from 'react-native';

import { SectionHeader } from '@/components/section-header';
import { Colors, Fonts } from '@/constants/theme';
import { cardShadow, scrollBottomGap, screenPadding } from '@/constants/ui';
import { useAppContext } from '@/context/app-context';

export default function SettingsScreen() {
  const { isDarkMode, setDarkMode } = useAppContext();
  const colors = Colors[isDarkMode ? 'dark' : 'light'];
  const version = Constants.expoConfig?.version ?? '1.0.0';

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[styles.container, { paddingBottom: scrollBottomGap }]}>
      <SectionHeader
        colors={colors}
        eyebrow="Preferences"
        title="Settings"
        subtitle="Tune appearance and see build information."
      />
      <View
        style={[
          styles.card,
          { backgroundColor: colors.card, borderColor: colors.border },
          cardShadow(isDarkMode),
        ]}>
        <Text style={[styles.title, { color: colors.text, fontFamily: Fonts.rounded }]}>Appearance</Text>
        <View style={[styles.row, { borderColor: colors.border, backgroundColor: isDarkMode ? '#ffffff08' : `${colors.tint}08` }]}>
          <View>
            <Text style={[styles.label, { color: colors.text }]}>Dark mode</Text>
            <Text style={[styles.caption, { color: colors.muted }]}>Switches instantly, saved on-device.</Text>
          </View>
          <Switch value={isDarkMode} onValueChange={setDarkMode} trackColor={{ false: colors.border, true: `${colors.tint}88` }} />
        </View>
        <View style={styles.rowPlain}>
          <Text style={[styles.label, { color: colors.muted }]}>App version</Text>
          <Text style={[styles.value, { color: colors.text }]}>{version}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: screenPadding.horizontal, gap: 16 },
  card: { borderWidth: 1, borderRadius: 22, padding: 16, gap: 4 },
  title: { fontSize: 18, fontWeight: '800' },
  row: {
    marginTop: 12,
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowPlain: { marginTop: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  label: { fontSize: 15, fontWeight: '800' },
  caption: { marginTop: 2, fontSize: 12, lineHeight: 16 },
  value: { fontSize: 15, fontWeight: '800' },
});
