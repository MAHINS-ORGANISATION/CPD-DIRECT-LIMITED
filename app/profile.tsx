import { useHeaderHeight } from '@react-navigation/elements';
import { useState } from 'react';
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
import { Colors } from '@/constants/theme';
import { cardShadow, scrollBottomGap, screenPadding } from '@/constants/ui';
import { useAppContext } from '@/context/app-context';

export default function ProfileScreen() {
  const headerHeight = useHeaderHeight();
  const { isDarkMode, profile, saveProfile, deleteProfile } = useAppContext();
  const colors = Colors[isDarkMode ? 'dark' : 'light'];

  const [fullName, setFullName] = useState(profile?.fullName ?? '');
  const [email, setEmail] = useState(profile?.email ?? '');
  const [role, setRole] = useState(profile?.role ?? '');
  const [bio, setBio] = useState(profile?.bio ?? '');
  const [avatar, setAvatar] = useState(profile?.avatar ?? '🧑');

  const EMOJI_OPTIONS = ['🧑', '👨‍💼', '👩‍💼', '🧑‍💻', '👨‍💻', '👩‍💻', '👔', '💼', '🚀', '💡'];

  const handleSave = () => {
    if (!fullName.trim() || !email.trim()) {
      Alert.alert('Required fields', 'Name and email are required.');
      return;
    }
    saveProfile({
      fullName: fullName.trim(),
      email: email.trim(),
      role: role.trim(),
      bio: bio.trim(),
      avatar,
    });
    Alert.alert('Saved', 'Profile has been updated.');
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
        eyebrow="Identity"
        title="Your profile"
        subtitle="What you enter stays on this device only (no account, no cloud sync). Used for PDFs and the UI."
      />
      <View
        style={[
          styles.card,
          { backgroundColor: colors.card, borderColor: colors.border },
          cardShadow(isDarkMode),
        ]}>
        <View style={[styles.previewRing, { borderColor: colors.tint }]}>
          <Text style={styles.previewEmoji}>{avatar}</Text>
        </View>
        <View style={styles.avatarRow}>
          {EMOJI_OPTIONS.map((emoji) => (
            <Pressable
              key={emoji}
              onPress={() => setAvatar(emoji)}
              style={[
                styles.emojiBubble,
                avatar === emoji && { backgroundColor: `${colors.tint}33`, borderColor: colors.tint, borderWidth: 1 }
              ]}>
              <Text style={styles.emojiText}>{emoji}</Text>
            </Pressable>
          ))}
        </View>
        <Text style={[styles.avatarCaption, { color: colors.muted }]}>Tap an icon—no photos, no permissions.</Text>

        <Text style={[styles.label, { color: colors.text }]}>Full Name</Text>
        <TextInput
          value={fullName}
          onChangeText={setFullName}
          style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]}
          placeholder="Your full name"
          placeholderTextColor={colors.muted}
        />

        <Text style={[styles.label, { color: colors.text }]}>Email</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]}
          placeholder="you@company.com"
          placeholderTextColor={colors.muted}
        />

        <Text style={[styles.label, { color: colors.text }]}>Role</Text>
        <TextInput
          value={role}
          onChangeText={setRole}
          style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]}
          placeholder="Your role"
          placeholderTextColor={colors.muted}
        />

        <Text style={[styles.label, { color: colors.text }]}>Bio</Text>
        <TextInput
          value={bio}
          onChangeText={setBio}
          multiline
          numberOfLines={4}
          style={[
            styles.input,
            styles.bioInput,
            { color: colors.text, borderColor: colors.border, backgroundColor: colors.background },
          ]}
          placeholder="A short professional bio"
          placeholderTextColor={colors.muted}
        />

        <Pressable
          style={({ pressed }) => [
            styles.primaryButton,
            { backgroundColor: colors.tint, opacity: pressed ? 0.92 : 1 },
            cardShadow(isDarkMode),
          ]}
          onPress={handleSave}>
          <Text style={styles.primaryText}>Save profile</Text>
        </Pressable>

        <Pressable
          style={[styles.secondaryButton, { borderColor: colors.border }]}
          onPress={() => {
            deleteProfile();
            setFullName('');
            setEmail('');
            setRole('');
            setBio('');
            setAvatar('🧑');
          }}>
          <Text style={[styles.secondaryText, { color: colors.text }]}>Delete Profile</Text>
        </Pressable>
      </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  content: { padding: screenPadding.horizontal, gap: 16 },
  card: { borderWidth: 1, borderRadius: 22, padding: 16 },
  previewRing: {
    alignSelf: 'center',
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  previewEmoji: { fontSize: 44 },
  avatarRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginTop: 8,
    marginBottom: 4,
  },
  emojiBubble: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  emojiText: {
    fontSize: 24,
  },
  avatarCaption: {
    marginTop: 4,
    textAlign: 'center',
    fontSize: 13,
  },
  label: {
    marginTop: 12,
    marginBottom: 8,
    fontSize: 13,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
  },
  bioInput: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
  primaryButton: {
    marginTop: 14,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  primaryText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
  secondaryButton: {
    marginTop: 10,
    borderRadius: 12,
    borderWidth: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  secondaryText: {
    fontWeight: '700',
    fontSize: 15,
  },
});
