import { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProfileOnboarding, { type VelaProfileDraft } from '@/components/profile-onboarding';
import { VelaColors } from '@/constants/theme';
import { loadProfile, saveProfile } from '@/lib/profile-storage';

export default function ProfileScreen() {
  const [isCreating, setIsCreating] = useState(false);
  const [profile, setProfile] = useState<VelaProfileDraft | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let isMounted = true;
    loadProfile()
      .then((savedProfile) => {
        if (isMounted) setProfile(savedProfile);
      })
      .catch(() => {
        if (isMounted) setLoadError('Не удалось загрузить сохранённую анкету.');
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  if (isCreating) {
    return (
      <ProfileOnboarding
        initialValue={profile}
        onBack={() => setIsCreating(false)}
        onComplete={async (draft) => {
          await saveProfile(draft);
          setProfile(draft);
          setIsCreating(false);
        }}
      />
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>ТВОЁ ПРОСТРАНСТВО</Text>
            <Text style={styles.title}>Профиль</Text>
          </View>
          <View style={styles.headerIcon}>
            <Text style={{ color: VelaColors.lavender, fontSize: 20, fontWeight: '700' }}>⚙</Text>
          </View>
        </View>

        {isLoading ? (
          <View style={styles.profileCard}>
            <Text style={styles.profileDescription}>Загружаем твою анкету…</Text>
          </View>
        ) : profile ? (
          <View style={styles.profileCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarLetter}>{profile.name.trim().charAt(0).toUpperCase()}</Text>
              <View style={styles.avatarSparkle}>
                <Text style={{ color: VelaColors.background, fontSize: 11, fontWeight: '700' }}>✦</Text>
              </View>
            </View>
            {profile.photos?.[0] ? <Image source={{ uri: profile.photos[0] }} style={styles.profileHeroPhoto} /> : null}
            {profile.photos && profile.photos.length > 1 ? (
              <View style={styles.profilePhotoStrip}>
                {profile.photos.slice(1).map((uri) => <Image key={uri} source={{ uri }} style={styles.profilePhotoThumb} />)}
              </View>
            ) : null}
            <Text style={styles.profileTitle}>{profile.name}, {profile.age}</Text>
            <Text style={styles.profileMeta}>{profile.city}{profile.height ? ` · ${profile.height} см` : ''}</Text>
            {profile.about ? <Text style={styles.aboutText}>{profile.about}</Text> : null}
            {profile.intentions.length > 0 ? (
              <View style={styles.chips}>
                {profile.intentions.map((item) => <Text key={item} style={styles.profileChip}>{item}</Text>)}
              </View>
            ) : null}
            {profile.interests.length > 0 ? (
              <View style={styles.chips}>
                {profile.interests.map((item) => <Text key={item} style={styles.profileChipMuted}>{item}</Text>)}
              </View>
            ) : null}
            <View style={styles.localNotice}>
              <Text style={{ color: VelaColors.lavender, fontSize: 15, fontWeight: '700' }}>ⓘ</Text>
              <Text style={styles.localNoticeText}>Анкета и фотографии сохранены на этом устройстве. Облачную синхронизацию подключим после настройки аккаунтов Vela.</Text>
            </View>
            <Pressable onPress={() => setIsCreating(true)} style={({ pressed }) => [styles.primaryButton, pressed && styles.buttonPressed]}>
              <Text style={styles.primaryButtonText}>Редактировать анкету</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.profileCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarLetter}>V</Text>
              <View style={styles.avatarSparkle}>
                <Text style={{ color: VelaColors.background, fontSize: 11, fontWeight: '700' }}>✦</Text>
              </View>
            </View>
            <Text style={styles.profileTitle}>Твоя история начинается здесь</Text>
            <Text style={styles.profileDescription}>
              Расскажи о себе, добавь интересы и укажи, какие знакомства ищешь. Хорошая анкета помогает начать настоящий разговор.
            </Text>
            <View style={styles.progressTrack}>
              <View style={styles.progressFill} />
            </View>
            <Text style={styles.progressLabel}>Анкета ещё не создана</Text>
            <Pressable onPress={() => setIsCreating(true)} style={({ pressed }) => [styles.primaryButton, pressed && styles.buttonPressed]}>
              <Text style={styles.primaryButtonText}>Создать анкету</Text>
              <Text style={{ color: VelaColors.background, fontSize: 16, fontWeight: '700' }}>↗</Text>
            </Pressable>
          </View>
        )}

        {loadError ? <Text style={styles.loadError}>{loadError}</Text> : null}

        <View style={styles.trustCard}>
          <View style={styles.trustIcon}>
            <Text style={{ color: VelaColors.lavender, fontSize: 19, fontWeight: '700' }}>◇</Text>
          </View>
          <View style={styles.trustCopy}>
            <Text style={styles.trustTitle}>Сначала доверие</Text>
            <Text style={styles.trustText}>В ленте Vela будут только пользователи, прошедшие обязательную проверку.</Text>
          </View>
        </View>

        <Text style={styles.footer}>VELA · НАСТОЯЩИЕ ЛЮДИ. НАСТОЯЩИЕ СВЯЗИ.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: VelaColors.background,
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 34,
    gap: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  eyebrow: {
    color: VelaColors.peach,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 7,
  },
  title: {
    color: VelaColors.text,
    fontSize: 34,
    fontWeight: '700',
    letterSpacing: -1,
  },
  headerIcon: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: VelaColors.surfaceRaised,
    borderWidth: 1,
    borderColor: VelaColors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileCard: {
    alignItems: 'center',
    padding: 23,
    borderRadius: 26,
    backgroundColor: VelaColors.surface,
    borderWidth: 1,
    borderColor: VelaColors.border,
    gap: 10,
  },
  avatar: {
    width: 82,
    height: 82,
    borderRadius: 28,
    backgroundColor: '#49385D',
    borderWidth: 1,
    borderColor: 'rgba(196, 168, 240, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  avatarLetter: {
    color: VelaColors.text,
    fontSize: 36,
    fontWeight: '700',
  },
  avatarSparkle: {
    position: 'absolute',
    right: -5,
    bottom: -4,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: VelaColors.peach,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileHeroPhoto: {
    width: '100%',
    height: 300,
    borderRadius: 20,
    backgroundColor: VelaColors.surfaceRaised,
    marginTop: 8,
  },
  profilePhotoStrip: {
    width: '100%',
    flexDirection: 'row',
    gap: 7,
  },
  profilePhotoThumb: {
    flex: 1,
    height: 82,
    borderRadius: 12,
    backgroundColor: VelaColors.surfaceRaised,
  },
  loadError: {
    color: '#F2A69A',
    fontSize: 12,
    lineHeight: 18,
  },
  profileTitle: {
    color: VelaColors.text,
    fontSize: 19,
    lineHeight: 25,
    fontWeight: '700',
    textAlign: 'center',
  },
  loadError: {
    color: '#F2A69A',
    fontSize: 12,
    lineHeight: 18,
  },
  profileDescription: {
    color: VelaColors.textSecondary,
    fontSize: 12,
    lineHeight: 19,
    textAlign: 'center',
    maxWidth: 290,
  },
  profileMeta: {
    color: VelaColors.textSecondary,
    fontSize: 12,
  },
  aboutText: {
    color: VelaColors.text,
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 5,
  },
  progressTrack: {
    width: '100%',
    height: 5,
    borderRadius: 3,
    backgroundColor: VelaColors.surfaceSoft,
    marginTop: 12,
    overflow: 'hidden',
  },
  progressFill: {
    width: '8%',
    height: '100%',
    borderRadius: 3,
    backgroundColor: VelaColors.lavender,
  },
  progressLabel: {
    color: VelaColors.textMuted,
    fontSize: 10,
  },
  primaryButton: {
    width: '100%',
    minHeight: 54,
    borderRadius: 17,
    backgroundColor: VelaColors.peach,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    marginTop: 8,
  },
  primaryButtonText: {
    color: VelaColors.background,
    fontSize: 13,
    fontWeight: '700',
  },
  buttonPressed: {
    opacity: 0.82,
    transform: [{ scale: 0.99 }],
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 7,
    marginTop: 4,
  },
  profileChip: {
    color: VelaColors.background,
    backgroundColor: VelaColors.peach,
    borderRadius: 14,
    overflow: 'hidden',
    paddingHorizontal: 10,
    paddingVertical: 6,
    fontSize: 10,
    fontWeight: '600',
  },
  profileChipMuted: {
    color: VelaColors.textSecondary,
    backgroundColor: VelaColors.surfaceRaised,
    borderRadius: 14,
    overflow: 'hidden',
    paddingHorizontal: 10,
    paddingVertical: 6,
    fontSize: 10,
  },
  localNotice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    backgroundColor: VelaColors.surfaceRaised,
    borderRadius: 14,
    padding: 12,
    marginTop: 8,
  },
  localNoticeText: {
    flex: 1,
    color: VelaColors.textMuted,
    fontSize: 10,
    lineHeight: 15,
  },
  trustCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    padding: 16,
    borderRadius: 20,
    backgroundColor: VelaColors.surface,
    borderWidth: 1,
    borderColor: VelaColors.border,
  },
  trustIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: VelaColors.surfaceRaised,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trustCopy: {
    flex: 1,
    gap: 4,
  },
  trustTitle: {
    color: VelaColors.text,
    fontSize: 13,
    fontWeight: '600',
  },
  trustText: {
    color: VelaColors.textMuted,
    fontSize: 11,
    lineHeight: 16,
  },
  footer: {
    color: VelaColors.textMuted,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.2,
    textAlign: 'center',
    marginTop: 4,
  },
});
