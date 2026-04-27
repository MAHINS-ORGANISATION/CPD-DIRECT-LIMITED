import { ActivityIndicator, View } from 'react-native';
import { Redirect } from 'expo-router';

import { useAppContext } from '@/context/app-context';

export default function IndexGate() {
  const { isHydrated, hasCompletedOnboarding } = useAppContext();

  if (!isHydrated) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!hasCompletedOnboarding) {
    return <Redirect href="/onboarding" />;
  }

  return <Redirect href="/(tabs)" />;
}
