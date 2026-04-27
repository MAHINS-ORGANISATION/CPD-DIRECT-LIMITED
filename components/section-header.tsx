import { StyleSheet, Text, View } from 'react-native';

import { Colors, Fonts } from '@/constants/theme';

type Props = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  colors: (typeof Colors)['light'] | (typeof Colors)['dark'];
};

export function SectionHeader({ eyebrow, title, subtitle, colors }: Props) {
  return (
    <View style={styles.wrap}>
      <View style={styles.eyebrowRow}>
        <View style={[styles.eyebrowDot, { backgroundColor: colors.tint }]} />
        <Text style={[styles.eyebrow, { color: colors.tint }]}>{eyebrow}</Text>
      </View>
      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      {subtitle ? <Text style={[styles.sub, { color: colors.muted }]}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 14, gap: 4 },
  eyebrowRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  eyebrowDot: { width: 6, height: 6, borderRadius: 3 },
  eyebrow: { fontSize: 11, fontWeight: '800', letterSpacing: 1.4, textTransform: 'uppercase' },
  title: { fontSize: 22, fontWeight: '800', fontFamily: Fonts.rounded, marginTop: 2 },
  sub: { fontSize: 14, lineHeight: 21, marginTop: 2 },
});
