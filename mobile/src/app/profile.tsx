import { useEffect, useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { Directory, File, Paths } from 'expo-file-system';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProfileOnboarding, { type VelaProfileDraft } from '@/components/profile-onboarding';
import { VelaColors } from '@/constants/theme';
import { loadProfile, saveProfile } from '@/lib/profile-storage';

type ProfileSection = 'photos' | 'about' | 'personal' | 'interests' | 'preview' | 'settings';

const INTERESTS = [
  'Путешествия', 'Музыка', 'Кино', 'Спорт', 'Искусство', 'Книги',
  'Природа', 'Кофе', 'Гастрономия', 'Технологии', 'Прогулки', 'Животные',
];
const INTENTIONS = ['Серьёзные отношения', 'Новые знакомства', 'Лёгкие свидания'];
const BODY_TYPES = ['Стройное', 'Спортивное', 'Среднее', 'Крупное'];
const RELIGIONS = ['Ислам', 'Христианство', 'Иудаизм', 'Буддизм', 'Индуизм', 'Другая религия', 'Не религиозен', 'Не хочу указывать'];

export default function ProfileScreen() {
  const [isCreating, setIsCreating] = useState(false);
  const [profile, setProfile] = useState<VelaProfileDraft | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [section, setSection] = useState<ProfileSection | null>(null);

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

  const completeProfile = async (draft: VelaProfileDraft) => {
    await saveProfile(draft);
    setProfile(draft);
    setIsCreating(false);
  };

  if (isCreating) {
    return (
      <ProfileOnboarding
        initialValue={profile}
        onBack={() => setIsCreating(false)}
        onComplete={completeProfile}
      />
    );
  }

  if (section && profile) {
    return (
      <ProfileSectionEditor
        section={section}
        profile={profile}
        onBack={() => setSection(null)}
        onSave={async (draft) => {
          await saveProfile(draft);
          setProfile(draft);
          setSection(null);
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
          <Pressable onPress={() => profile && setSection('settings')} style={styles.headerIcon}>
            <Text style={styles.headerIconText}>⚙</Text>
          </Pressable>
        </View>

        {isLoading ? (
          <View style={styles.loadingCard}><Text style={styles.muted}>Загружаем твою анкету…</Text></View>
        ) : profile ? (
          <>
            <View style={styles.profileHero}>
              <Pressable onPress={() => setSection('photos')} style={styles.avatarWrap}>
                {profile.photos[0] ? (
                  <Image source={{ uri: profile.photos[0] }} style={styles.avatarImage} />
                ) : (
                  <View style={styles.avatarFallback}>
                    <Text style={styles.avatarLetter}>{profile.name.trim().charAt(0).toUpperCase()}</Text>
                  </View>
                )}
                <View style={styles.editBadge}><Text style={styles.editBadgeText}>✎</Text></View>
              </Pressable>
              <Text style={styles.profileName}>{profile.name}, {profile.age}</Text>
              <Text style={styles.profileCity}>{profile.city}</Text>
              <Text style={styles.profileMeta}>
                {[profile.height ? `${profile.height} см` : '', profile.bodyType].filter(Boolean).join(' · ')}
              </Text>
            </View>

            <View style={styles.menuGroup}>
              <ProfileMenuRow icon="▧" title="Фотографии" detail={`${profile.photos.length} фото`} onPress={() => setSection('photos')} />
              <ProfileMenuRow icon="♙" title="О себе" detail={profile.about ? 'Заполнено' : 'Добавить'} onPress={() => setSection('about')} />
              <ProfileMenuRow icon="▱" title="Личная информация" detail={profile.height ? `${profile.height} см` : 'Заполнить'} onPress={() => setSection('personal')} />
              <ProfileMenuRow icon="♡" title="Интересы" detail={profile.interests.length ? `${profile.interests.length} выбрано` : 'Выбрать'} onPress={() => setSection('interests')} />
              <ProfileMenuRow icon="◎" title="Как видят другие" detail="Предпросмотр анкеты" onPress={() => setSection('preview')} />
              <ProfileMenuRow icon="⚙" title="Настройки" onPress={() => setSection('settings')} last />
            </View>

            <View style={styles.trustCard}>
              <Text style={styles.trustIcon}>◇</Text>
              <View style={styles.trustCopy}>
                <Text style={styles.trustTitle}>Сначала доверие</Text>
                <Text style={styles.trustText}>В ленте Vela будут только пользователи, прошедшие обязательную проверку.</Text>
              </View>
            </View>
            <Text style={styles.localNotice}>Анкета пока хранится на этом устройстве.</Text>
          </>
        ) : (
          <View style={styles.emptyCard}>
            <View style={styles.emptyAvatar}><Text style={styles.emptyAvatarText}>V</Text></View>
            <Text style={styles.emptyTitle}>Твоя история начинается здесь</Text>
            <Text style={styles.emptyDescription}>Добавь фотографии, расскажи о себе и выбери, какие знакомства ищешь.</Text>
            <Pressable onPress={() => setIsCreating(true)} style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>Создать анкету</Text>
              <Text style={styles.primaryButtonText}>→</Text>
            </Pressable>
          </View>
        )}
        {loadError ? <Text style={styles.error}>{loadError}</Text> : null}
        <Text style={styles.footer}>VELA · НАСТОЯЩИЕ ЛЮДИ. НАСТОЯЩИЕ СВЯЗИ.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function ProfileMenuRow({
  icon,
  title,
  detail,
  onPress,
  last = false,
}: {
  icon: string;
  title: string;
  detail?: string;
  onPress: () => void;
  last?: boolean;
}) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.menuRow, last && styles.menuRowLast, pressed && styles.rowPressed]}>
      <Text style={styles.menuIcon}>{icon}</Text>
      <Text style={styles.menuTitle}>{title}</Text>
      {detail ? <Text style={styles.menuDetail}>{detail}</Text> : null}
      <Text style={styles.chevron}>›</Text>
    </Pressable>
  );
}

function ProfileSectionEditor({
  section,
  profile,
  onBack,
  onSave,
}: {
  section: ProfileSection;
  profile: VelaProfileDraft;
  onBack: () => void;
  onSave: (profile: VelaProfileDraft) => Promise<void>;
}) {
  const [draft, setDraft] = useState<VelaProfileDraft>(profile);
  const [isPicking, setIsPicking] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  const update = <K extends keyof VelaProfileDraft>(key: K, value: VelaProfileDraft[K]) => {
    setDraft((current) => ({ ...current, [key]: value }));
  };

  const toggle = (key: 'interests' | 'intentions', value: string, max: number) => {
    const current = draft[key];
    const next = current.includes(value)
      ? current.filter((item) => item !== value)
      : current.length < max ? [...current, value] : current;
    update(key, next);
  };

  const pickPhotos = async () => {
    if (draft.photos.length >= 6 || isPicking) return;
    setIsPicking(true);
    setError('');
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        setError('Разреши доступ к фотографиям в настройках iPhone.');
        return;
      }
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsMultipleSelection: true,
        selectionLimit: 6 - draft.photos.length,
        quality: 0.85,
        exif: false,
      });
      if (result.canceled || !result.assets?.length) return;
      const directory = new Directory(Paths.document, 'vela-profile-photos');
      directory.create({ idempotent: true, intermediates: true });
      const added: string[] = [];
      for (const [index, asset] of result.assets.entries()) {
        const source = new File(asset.uri);
        const extension = (asset.mimeType?.split('/')[1] || 'jpg').replace(/[^a-zA-Z0-9]/g, '') || 'jpg';
        const destination = new File(directory, `photo-${Date.now()}-${index}.${extension}`);
        await source.copy(destination);
        added.push(destination.uri);
      }
      update('photos', [...draft.photos, ...added].slice(0, 6));
    } catch {
      setError('Не удалось добавить фотографии. Попробуй ещё раз.');
    } finally {
      setIsPicking(false);
    }
  };

  const save = async () => {
    if (section === 'photos' && draft.photos.length === 0) {
      setError('Добавь хотя бы одну фотографию.');
      return;
    }
    if (section === 'personal') {
      const age = Number(draft.age);
      if (!draft.name.trim() || !draft.city.trim() || !Number.isInteger(age) || age < 18 || age > 99) {
        setError('Проверь имя, город и возраст. Vela доступна с 18 лет.');
        return;
      }
    }
    setIsSaving(true);
    setError('');
    try {
      await onSave(draft);
    } catch {
      setError('Не удалось сохранить изменения. Попробуй ещё раз.');
    } finally {
      setIsSaving(false);
    }
  };

  const titles: Record<ProfileSection, string> = {
    photos: 'Фотографии',
    about: 'О себе',
    personal: 'Личная информация',
    interests: 'Интересы',
    preview: 'Как видят другие',
    settings: 'Настройки',
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={styles.editorRoot}>
        <View style={styles.editorHeader}>
          <Pressable onPress={onBack} style={styles.backButton}><Text style={styles.backText}>‹</Text></Pressable>
          <Text style={styles.editorTitle}>{titles[section]}</Text>
          <View style={styles.headerSpacer} />
        </View>

        {section === 'photos' ? (
          <ScrollView contentContainerStyle={styles.editorContent} showsVerticalScrollIndicator={false}>
            <Text style={styles.editorHint}>Добавь от 1 до 6 фотографий. Первое фото будет главным.</Text>
            <View style={styles.photoGrid}>
              {Array.from({ length: 6 }, (_, index) => {
                const uri = draft.photos[index];
                return (
                  <View key={uri ?? `photo-slot-${index}`} style={styles.photoSlot}>
                    {uri ? (
                      <>
                        <Image source={{ uri }} style={styles.photoImage} />
                        {index === 0 ? <View style={styles.mainPhotoLabel}><Text style={styles.mainPhotoLabelText}>ГЛАВНОЕ</Text></View> : (
                          <Pressable onPress={() => update('photos', [uri, ...draft.photos.filter((photo) => photo !== uri)])} style={styles.makeMain}>
                            <Text style={styles.photoAction}>Главное</Text>
                          </Pressable>
                        )}
                        <Pressable onPress={() => update('photos', draft.photos.filter((photo) => photo !== uri))} style={styles.removePhoto}>
                          <Text style={styles.removePhotoText}>×</Text>
                        </Pressable>
                      </>
                    ) : (
                      <Pressable onPress={pickPhotos} disabled={isPicking || draft.photos.length >= 6} style={styles.addPhoto}>
                        <Text style={styles.addPhotoPlus}>{isPicking ? '…' : '+'}</Text>
                        <Text style={styles.addPhotoText}>Добавить фото</Text>
                      </Pressable>
                    )}
                  </View>
                );
              })}
            </View>
            <Text style={styles.editorHint}>Используй реальные фотографии, на которых хорошо видно тебя.</Text>
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <PrimaryButton title="Сохранить" onPress={save} loading={isSaving} />
          </ScrollView>
        ) : section === 'about' ? (
          <ScrollView contentContainerStyle={styles.editorContent} keyboardShouldPersistTaps="handled">
            <Text style={styles.editorHint}>Пара искренних предложений поможет начать разговор.</Text>
            <TextInput
              value={draft.about}
              onChangeText={(value) => update('about', value.slice(0, 300))}
              placeholder="Расскажи о себе..."
              placeholderTextColor={VelaColors.textMuted}
              multiline
              maxLength={300}
              textAlignVertical="top"
              style={styles.aboutInput}
            />
            <Text style={styles.counter}>{draft.about.length}/300</Text>
            <Text style={styles.fieldLabel}>Твои интересы</Text>
            <ChipGroup values={INTERESTS} selected={draft.interests} onToggle={(value) => toggle('interests', value, 5)} />
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <PrimaryButton title="Сохранить" onPress={save} loading={isSaving} />
          </ScrollView>
        ) : section === 'personal' ? (
          <ScrollView contentContainerStyle={styles.editorContent} keyboardShouldPersistTaps="handled">
            <EditorField label="Имя" value={draft.name} onChangeText={(value) => update('name', value)} />
            <EditorField label="Возраст" value={draft.age} onChangeText={(value) => update('age', value.replace(/[^0-9]/g, '').slice(0, 2))} keyboardType="number-pad" />
            <EditorField label="Город" value={draft.city} onChangeText={(value) => update('city', value)} />
            <EditorField label="Рост, см" value={draft.height} onChangeText={(value) => update('height', value.replace(/[^0-9]/g, '').slice(0, 3))} keyboardType="number-pad" />
            <Text style={styles.fieldLabel}>Телосложение</Text>
            <ChipGroup values={BODY_TYPES} selected={draft.bodyType ? [draft.bodyType] : []} onToggle={(value) => update('bodyType', value)} />
            <Text style={styles.fieldLabel}>Религия</Text>
            <Text style={styles.editorHint}>По желанию. Можно не указывать.</Text>
            <ChipGroup values={RELIGIONS} selected={draft.religion ? [draft.religion] : []} onToggle={(value) => update('religion', value)} />
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <PrimaryButton title="Сохранить" onPress={save} loading={isSaving} />
          </ScrollView>
        ) : section === 'interests' ? (
          <ScrollView contentContainerStyle={styles.editorContent}>
            <Text style={styles.fieldLabel}>Что тебе интересно?</Text>
            <Text style={styles.editorHint}>Выбери до пяти интересов.</Text>
            <ChipGroup values={INTERESTS} selected={draft.interests} onToggle={(value) => toggle('interests', value, 5)} />
            <Text style={styles.fieldLabel}>Цель знакомства</Text>
            <Text style={styles.editorHint}>Можно выбрать до двух вариантов.</Text>
            <ChipGroup values={INTENTIONS} selected={draft.intentions} onToggle={(value) => toggle('intentions', value, 2)} />
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <PrimaryButton title="Сохранить" onPress={save} loading={isSaving} />
          </ScrollView>
        ) : section === 'preview' ? (
          <ScrollView contentContainerStyle={styles.editorContent}>
            {draft.photos[0] ? <Image source={{ uri: draft.photos[0] }} style={styles.previewPhoto} /> : <View style={styles.previewPlaceholder}><Text style={styles.avatarLetter}>V</Text></View>}
            <Text style={styles.previewName}>{draft.name}, {draft.age}</Text>
            <Text style={styles.profileCity}>{draft.city}{draft.height ? ` · ${draft.height} см` : ''}</Text>
            {draft.about ? <Text style={styles.previewAbout}>{draft.about}</Text> : null}
            <ChipGroup values={draft.intentions} selected={draft.intentions} onToggle={() => undefined} readOnly />
            <ChipGroup values={draft.interests} selected={draft.interests} onToggle={() => undefined} readOnly />
            <Text style={styles.editorHint}>Так твой профиль будет выглядеть для других пользователей после проверки.</Text>
          </ScrollView>
        ) : (
          <ScrollView contentContainerStyle={styles.editorContent}>
            <Text style={styles.settingsTitle}>Твои настройки Vela</Text>
            <View style={styles.settingsCard}>
              <Text style={styles.settingsRow}>Приватность и видимость</Text>
              <Text style={styles.settingsRow}>Уведомления</Text>
              <Text style={styles.settingsRow}>Безопасность и поддержка</Text>
            </View>
            <Text style={styles.editorHint}>Управление аккаунтом и уведомлениями подключим вместе с авторизацией.</Text>
          </ScrollView>
        )}
      </View>
    </SafeAreaView>
  );
}

function EditorField({
  label,
  value,
  onChangeText,
  keyboardType,
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  keyboardType?: 'default' | 'number-pad';
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        placeholder={label}
        placeholderTextColor={VelaColors.textMuted}
        style={styles.input}
      />
    </View>
  );
}

function ChipGroup({
  values,
  selected,
  onToggle,
  readOnly = false,
}: {
  values: string[];
  selected: string[];
  onToggle: (value: string) => void;
  readOnly?: boolean;
}) {
  return (
    <View style={styles.chips}>
      {values.map((value) => {
        const active = selected.includes(value);
        return (
          <Pressable
            key={value}
            disabled={readOnly}
            onPress={() => onToggle(value)}
            style={[styles.chip, active && styles.chipActive]}>
            <Text style={[styles.chipText, active && styles.chipTextActive]}>{value}</Text>
            {active && !readOnly ? <Text style={styles.chipCheck}>✓</Text> : null}
          </Pressable>
        );
      })}
    </View>
  );
}

function PrimaryButton({ title, onPress, loading }: { title: string; onPress: () => void; loading: boolean }) {
  return (
    <Pressable onPress={onPress} disabled={loading} style={({ pressed }) => [styles.primaryButton, pressed && styles.rowPressed, loading && styles.disabled]}>
      <Text style={styles.primaryButtonText}>{loading ? 'Сохраняем…' : title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: VelaColors.background },
  content: { paddingHorizontal: 22, paddingTop: 18, paddingBottom: 34, gap: 22 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  eyebrow: { color: VelaColors.peach, fontSize: 10, fontWeight: '700', letterSpacing: 2, marginBottom: 7 },
  title: { color: VelaColors.text, fontSize: 34, fontWeight: '700', letterSpacing: -1 },
  headerIcon: { width: 44, height: 44, borderRadius: 15, backgroundColor: VelaColors.surfaceRaised, borderWidth: 1, borderColor: VelaColors.border, alignItems: 'center', justifyContent: 'center' },
  headerIconText: { color: VelaColors.lavender, fontSize: 20, fontWeight: '700' },
  profileHero: { alignItems: 'center', paddingTop: 8, paddingBottom: 12, gap: 7 },
  avatarWrap: { width: 142, height: 142, borderRadius: 71, borderWidth: 2, borderColor: VelaColors.peach, padding: 4, marginBottom: 10 },
  avatarImage: { width: '100%', height: '100%', borderRadius: 66 },
  avatarFallback: { flex: 1, borderRadius: 66, backgroundColor: VelaColors.surfaceRaised, alignItems: 'center', justifyContent: 'center' },
  avatarLetter: { color: VelaColors.text, fontSize: 42, fontWeight: '700' },
  editBadge: { position: 'absolute', right: -2, bottom: 2, width: 34, height: 34, borderRadius: 17, backgroundColor: VelaColors.surfaceRaised, borderWidth: 1, borderColor: VelaColors.peach, alignItems: 'center', justifyContent: 'center' },
  editBadgeText: { color: VelaColors.peach, fontSize: 17 },
  profileName: { color: VelaColors.text, fontSize: 24, fontWeight: '700' },
  profileCity: { color: VelaColors.textSecondary, fontSize: 14 },
  profileMeta: { color: VelaColors.textMuted, fontSize: 12 },
  menuGroup: { borderRadius: 23, paddingHorizontal: 15, backgroundColor: VelaColors.surface, borderWidth: 1, borderColor: VelaColors.border, overflow: 'hidden' },
  menuRow: { minHeight: 59, flexDirection: 'row', alignItems: 'center', gap: 13, borderBottomWidth: 1, borderBottomColor: VelaColors.border },
  menuRowLast: { borderBottomWidth: 0 },
  menuIcon: { color: VelaColors.lavender, fontSize: 21, width: 25, textAlign: 'center' },
  menuTitle: { color: VelaColors.text, fontSize: 13, fontWeight: '600', flex: 1 },
  menuDetail: { color: VelaColors.textMuted, fontSize: 11 },
  chevron: { color: VelaColors.textMuted, fontSize: 23, marginLeft: 3 },
  rowPressed: { opacity: 0.75 },
  trustCard: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: 20, backgroundColor: VelaColors.surface, borderWidth: 1, borderColor: VelaColors.border },
  trustIcon: { color: VelaColors.lavender, fontSize: 23 },
  trustCopy: { flex: 1, gap: 4 },
  trustTitle: { color: VelaColors.text, fontSize: 13, fontWeight: '700' },
  trustText: { color: VelaColors.textMuted, fontSize: 11, lineHeight: 16 },
  localNotice: { color: VelaColors.textMuted, fontSize: 10, textAlign: 'center' },
  emptyCard: { alignItems: 'center', padding: 25, gap: 14, borderRadius: 25, backgroundColor: VelaColors.surface, borderWidth: 1, borderColor: VelaColors.border },
  emptyAvatar: { width: 92, height: 92, borderRadius: 28, backgroundColor: VelaColors.surfaceRaised, alignItems: 'center', justifyContent: 'center' },
  emptyAvatarText: { color: VelaColors.lavender, fontSize: 44, fontWeight: '700' },
  emptyTitle: { color: VelaColors.text, fontSize: 20, fontWeight: '700', textAlign: 'center' },
  emptyDescription: { color: VelaColors.textSecondary, fontSize: 13, lineHeight: 20, textAlign: 'center' },
  primaryButton: { minHeight: 55, borderRadius: 18, backgroundColor: VelaColors.peach, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9, marginTop: 8 },
  primaryButtonText: { color: VelaColors.background, fontSize: 14, fontWeight: '700' },
  footer: { color: VelaColors.textMuted, fontSize: 9, fontWeight: '700', letterSpacing: 1.2, textAlign: 'center' },
  muted: { color: VelaColors.textSecondary, fontSize: 13 },
  loadingCard: { padding: 30, alignItems: 'center', borderRadius: 22, backgroundColor: VelaColors.surface },
  editorRoot: { flex: 1 },
  editorHeader: { minHeight: 58, paddingHorizontal: 22, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  backButton: { width: 42, height: 42, borderRadius: 14, backgroundColor: VelaColors.surfaceRaised, alignItems: 'center', justifyContent: 'center' },
  backText: { color: VelaColors.text, fontSize: 28, lineHeight: 30 },
  editorTitle: { color: VelaColors.text, fontSize: 19, fontWeight: '700' },
  headerSpacer: { width: 42 },
  editorContent: { paddingHorizontal: 22, paddingTop: 18, paddingBottom: 36, gap: 18 },
  editorHint: { color: VelaColors.textSecondary, fontSize: 13, lineHeight: 20 },
  photoGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  photoSlot: { width: '48%', aspectRatio: 0.8, borderRadius: 17, overflow: 'hidden', backgroundColor: VelaColors.surfaceRaised, borderWidth: 1, borderColor: VelaColors.border, position: 'relative' },
  photoImage: { width: '100%', height: '100%' },
  mainPhotoLabel: { position: 'absolute', left: 8, bottom: 8, backgroundColor: VelaColors.peach, borderRadius: 7, paddingHorizontal: 7, paddingVertical: 5 },
  mainPhotoLabelText: { color: VelaColors.background, fontSize: 8, fontWeight: '800' },
  makeMain: { position: 'absolute', left: 7, bottom: 7, backgroundColor: 'rgba(23,19,33,0.82)', borderRadius: 7, paddingHorizontal: 7, paddingVertical: 5 },
  photoAction: { color: '#FFFFFF', fontSize: 9, fontWeight: '700' },
  removePhoto: { position: 'absolute', right: 7, top: 7, width: 27, height: 27, borderRadius: 14, backgroundColor: 'rgba(23,19,33,0.86)', alignItems: 'center', justifyContent: 'center' },
  removePhotoText: { color: '#FFFFFF', fontSize: 20, lineHeight: 22 },
  addPhoto: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 6, borderStyle: 'dashed', borderColor: VelaColors.lavenderStrong },
  addPhotoPlus: { color: VelaColors.lavender, fontSize: 42, fontWeight: '300' },
  addPhotoText: { color: VelaColors.textSecondary, fontSize: 12 },
  aboutInput: { minHeight: 180, borderRadius: 19, backgroundColor: VelaColors.surface, borderWidth: 1, borderColor: VelaColors.border, padding: 17, color: VelaColors.text, fontSize: 15, lineHeight: 24 },
  counter: { color: VelaColors.textMuted, fontSize: 11, textAlign: 'right', marginTop: -12 },
  field: { gap: 8 },
  fieldLabel: { color: VelaColors.text, fontSize: 14, fontWeight: '700' },
  input: { minHeight: 54, borderRadius: 16, backgroundColor: VelaColors.surface, borderWidth: 1, borderColor: VelaColors.border, paddingHorizontal: 16, color: VelaColors.text, fontSize: 15 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  chip: { minHeight: 41, paddingHorizontal: 15, borderRadius: 22, backgroundColor: VelaColors.surface, borderWidth: 1, borderColor: VelaColors.border, flexDirection: 'row', alignItems: 'center', gap: 7 },
  chipActive: { backgroundColor: VelaColors.peach, borderColor: VelaColors.peach },
  chipText: { color: VelaColors.textSecondary, fontSize: 12, fontWeight: '600' },
  chipTextActive: { color: VelaColors.background },
  chipCheck: { color: VelaColors.background, fontSize: 11, fontWeight: '800' },
  previewPhoto: { width: '100%', height: 420, borderRadius: 23 },
  previewPlaceholder: { height: 220, borderRadius: 23, backgroundColor: VelaColors.surfaceRaised, alignItems: 'center', justifyContent: 'center' },
  previewName: { color: VelaColors.text, fontSize: 25, fontWeight: '700' },
  previewAbout: { color: VelaColors.text, fontSize: 15, lineHeight: 24 },
  settingsTitle: { color: VelaColors.text, fontSize: 21, fontWeight: '700' },
  settingsCard: { borderRadius: 20, backgroundColor: VelaColors.surface, paddingHorizontal: 16, borderWidth: 1, borderColor: VelaColors.border },
  settingsRow: { color: VelaColors.text, fontSize: 14, paddingVertical: 18, borderBottomWidth: 1, borderBottomColor: VelaColors.border },
  disabled: { opacity: 0.6 },
  error: { color: '#F2A69A', fontSize: 12, lineHeight: 18 },
});
