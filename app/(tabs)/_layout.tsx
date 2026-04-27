import { Tabs } from 'expo-router';
import React from 'react';
import { Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { HapticTab } from '@/components/haptic-tab';
import { AppDrawer } from '@/components/app-drawer';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useAppContext } from '@/context/app-context';
import { Colors, Fonts } from '@/constants/theme';

export default function TabLayout() {
  const { isDarkMode, setDrawerOpen } = useAppContext();
  const insets = useSafeAreaInsets();
  const palette = Colors[isDarkMode ? 'dark' : 'light'];
  /** Reserve space for system navigation / home indicator so tabs never sit underneath it. */
  const tabBarBottom = Math.max(insets.bottom, 8);

  return (
    <>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: palette.tint,
          tabBarInactiveTintColor: palette.tabIconDefault,
          headerShown: true,
          headerStyle: { backgroundColor: palette.background },
          headerTintColor: palette.text,
          headerTitleStyle: { fontFamily: Fonts.rounded, fontWeight: '800', fontSize: 20 },
          tabBarButton: HapticTab,
          tabBarStyle: {
            backgroundColor: palette.card,
            borderTopColor: palette.border,
            borderTopWidth: 1,
            paddingTop: 8,
            paddingBottom: tabBarBottom,
            minHeight: 52 + tabBarBottom,
          },
          headerRight: () => (
            <Pressable
              onPress={() => setDrawerOpen(true)}
              style={{ paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10, backgroundColor: palette.card }}>
              <IconSymbol size={22} name="line.3.horizontal" color={palette.text} />
            </Pressable>
          ),
        }}>
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            tabBarIcon: ({ color }) => <IconSymbol size={24} name="house.fill" color={color} />,
          }}
        />
        <Tabs.Screen
          name="activities"
          options={{
            title: 'Activities',
            tabBarIcon: ({ color }) => <IconSymbol size={24} name="building.2.fill" color={color} />,
          }}
        />
        <Tabs.Screen
          name="order"
          options={{
            title: 'Order',
            tabBarIcon: ({ color }) => <IconSymbol size={24} name="cart.fill" color={color} />,
          }}
        />
        <Tabs.Screen
          name="blog"
          options={{
            title: 'Blog',
            tabBarIcon: ({ color }) => <IconSymbol size={24} name="newspaper.fill" color={color} />,
          }}
        />
        <Tabs.Screen
          name="contacts"
          options={{
            title: 'Contacts',
            tabBarIcon: ({ color }) => <IconSymbol size={24} name="envelope.fill" color={color} />,
          }}
        />
      </Tabs>
      <AppDrawer colors={palette} />
    </>
  );
}
