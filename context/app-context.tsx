import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type UserProfile = {
  fullName: string;
  email: string;
  role: string;
  bio: string;
  avatar?: string;
};

type AppContextValue = {
  isHydrated: boolean;
  isDarkMode: boolean;
  setDarkMode: (value: boolean) => void;
  hasCompletedOnboarding: boolean;
  completeOnboarding: () => void;
  profile: UserProfile | null;
  saveProfile: (profile: UserProfile) => void;
  deleteProfile: () => void;
  isDrawerOpen: boolean;
  setDrawerOpen: (value: boolean) => void;
};

const STORAGE_KEYS = {
  theme: 'cpd-theme',
  onboarding: 'cpd-onboarding',
  profile: 'cpd-profile',
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isHydrated, setIsHydrated] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const hydrate = async () => {
      try {
        const [theme, onboarding, savedProfile] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.theme),
          AsyncStorage.getItem(STORAGE_KEYS.onboarding),
          AsyncStorage.getItem(STORAGE_KEYS.profile),
        ]);

        setIsDarkMode(theme === 'dark');
        setHasCompletedOnboarding(onboarding === 'true');
        if (savedProfile) {
          setProfile(JSON.parse(savedProfile) as UserProfile);
        }
      } finally {
        setIsHydrated(true);
      }
    };

    hydrate();
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      isHydrated,
      isDarkMode,
      setDarkMode: (value) => {
        setIsDarkMode(value);
        AsyncStorage.setItem(STORAGE_KEYS.theme, value ? 'dark' : 'light').catch(() => undefined);
      },
      hasCompletedOnboarding,
      completeOnboarding: () => {
        setHasCompletedOnboarding(true);
        AsyncStorage.setItem(STORAGE_KEYS.onboarding, 'true').catch(() => undefined);
      },
      profile,
      saveProfile: (nextProfile) => {
        setProfile(nextProfile);
        AsyncStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(nextProfile)).catch(() => undefined);
      },
      deleteProfile: () => {
        setProfile(null);
        AsyncStorage.removeItem(STORAGE_KEYS.profile).catch(() => undefined);
      },
      isDrawerOpen,
      setDrawerOpen,
    }),
    [hasCompletedOnboarding, isDarkMode, isDrawerOpen, isHydrated, profile]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}
