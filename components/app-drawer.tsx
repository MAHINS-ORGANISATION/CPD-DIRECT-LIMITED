import { BundledImage } from '@/components/bundled-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppImages } from '@/constants/images';
import { Colors, Fonts } from '@/constants/theme';
import { cardShadow } from '@/constants/ui';
import { useAppContext } from '@/context/app-context';

type Props = {
  colors: (typeof Colors)['light'] | (typeof Colors)['dark'];
};

const drawerItems = [
  { label: 'Settings', route: '/settings' as const, icon: '⚙️' },
  { label: 'Privacy Policy', route: '/privacy-policy' as const, icon: '🔐' },
  { label: 'App Info', route: '/app-info' as const, icon: 'ℹ️' },
  { label: 'Contacts', route: '/(tabs)/contacts' as const, icon: '✉️' },
];

export function AppDrawer({ colors }: Props) {
  const { isDrawerOpen, setDrawerOpen, profile, isDarkMode } = useAppContext();
  const insets = useSafeAreaInsets();

  if (!isDrawerOpen) {
    return null;
  }

  return (
    <Pressable style={[styles.overlay, { paddingTop: insets.top + 8 }]} onPress={() => setDrawerOpen(false)}>
      <View style={[styles.panel, { backgroundColor: colors.card, borderColor: colors.border }, cardShadow(isDarkMode)]}>
        <BundledImage source={AppImages.drawerHeader} style={styles.headerImage} contentFit="cover" />
        <View style={styles.headerContent}>
          <Text style={[styles.title, { color: colors.text }]}>CPD Direct</Text>
          <Text style={[styles.subtitle, { color: colors.muted }]}>CPD DIRECT LIMITED</Text>
        </View>
        <Pressable
          onPress={() => {
            setDrawerOpen(false);
            router.push('/profile');
          }}
          style={[styles.item, { borderColor: colors.border }]}>
          <Text style={styles.itemEmoji}>{profile?.avatar ?? '🧑'}</Text>
          <Text style={[styles.itemLabel, { color: colors.text }]}>Profile</Text>
        </Pressable>
        {drawerItems.map((item) => (
          <Pressable
            key={item.label}
            onPress={() => {
              setDrawerOpen(false);
              router.push(item.route);
            }}
            style={[styles.item, { borderColor: colors.border }]}>
            <Text style={styles.itemEmoji}>{item.icon}</Text>
            <Text style={[styles.itemLabel, { color: colors.text }]}>{item.label}</Text>
          </Pressable>
        ))}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    paddingRight: 16,
    zIndex: 1000,
  },
  panel: {
    width: 280,
    borderRadius: 18,
    borderWidth: 1,
    overflow: 'hidden',
  },
  headerImage: {
    width: '100%',
    height: 120,
  },
  headerContent: {
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 8,
  },
  title: {
    fontSize: 20,
    fontFamily: Fonts.rounded,
    fontWeight: '700',
  },
  subtitle: {
    marginTop: 2,
    fontSize: 12,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderTopWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  itemEmoji: {
    fontSize: 18,
  },
  itemLabel: {
    fontSize: 15,
    fontWeight: '600',
  },
});
