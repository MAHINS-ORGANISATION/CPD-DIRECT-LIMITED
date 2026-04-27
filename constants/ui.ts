import { Platform, ViewStyle } from 'react-native';

/** Soft elevation for cards (iOS shadow + Android elevation). */
export function cardShadow(isDark: boolean): ViewStyle {
  return Platform.select<ViewStyle>({
    ios: {
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: isDark ? 0.45 : 0.1,
      shadowRadius: 14,
    },
    android: { elevation: 5 },
    default: {},
  });
}

/** Horizontal inset for page content. */
export const screenPadding = { horizontal: 18 } as const;

/**
 * Small gap at the end of scroll content. Tab bar and safe areas are handled by the navigator;
 * avoid large extra padding that duplicates system insets.
 */
export const scrollBottomGap = 12;
