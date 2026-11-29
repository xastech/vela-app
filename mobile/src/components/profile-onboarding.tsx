import { useMemo, useState, type ReactNode } from 'react';
import { Alert, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Directory, File, Paths } from 'expo-file-system';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { VelaColors } from '@/constants/theme';

export type VelaProfileDraft = {
  name: string;
  age: string;
  city: string;
  height: string;
  bodyType: string;
  worldview: string;
  about: string;
  interests: string[];
  intentions: string[];
  photos: string[];
};

type Props = {
  initialValue?: VelaProfileDraft | null;
  onBack: () => void;
  onComplete: (profile: VelaProfileDraft) => Promise<void> | void;
};

const EMPTY_PROFILE: VelaProfileDraft = {
  name: '',
  age: '',
  city: '',
  height: '',
  bodyType: '',
  worldview: '',
  about: '',
  interests: [],
  intentions: [],
  photos: [],
};

const INTERESTS = [
  'Путешествия',
  'Музыка',
  'Кино',
  'Спорт',
  'Искусство',
  'Книги',
  'Природа',
  'Кофе',
  'Гастрономия',
  'Технологии',
  'Прогулки',
  'Животные',
];

const INTENTIONS = [
  'Серьёзные отношения',
  'Новые знакомства',
  'Свободное общение',
];

const BODY_TYPES = ['Стройное', 'Спортивное', 'Среднее', 'Крупное'];
const WORLDVIEWS = ['Неважно', 'Традиционные', 'Умеренные', 'Современные'];

const STEP_TITLES = ['Знакомство начинается', 'Расскажи о себе', 'Что тебе близко?'];

export default function ProfileOnboarding({ initialValue, onBack, onComplete }: Props) {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<VelaProfileDraft>(initialValue ?? EMPTY_PROFILE);
  const [error, setError] = useState('');
  const [isPickingPhotos, setIsPickingPhotos] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const progress = useMemo(() => ((step + 1) / 3) * 100, [step]);

  const update = <K extends keyof VelaProfileDraft>(key: K, value: VelaProfileDraft[K]) => {
    setProfile((current) => ({ ...current, [key]: value }));
    setError('');
  };

  const toggleInterest = (interest: string) => {
    setProfile((current) => {
      const exists = current.interests.includes(interest);
      if (!exists && current.interests.length >= 5) return current;
      return {
        ...current,
        interests: exists
          ? current.interests.filter((item) => item !== interest)
          : [...current.interests, interest],
      };
    });
  };

  const toggleIntention = (intention: string) => {
    setProfile((current) => {
      const exists = current.intentions.includes(intention);
      if (!exists && current.intentions.length >= 2) return current;
      return {
        ...current,
        intentions: exists
          ? current.intentions.filter((item) => item !== intention)
          : [...current.intentions, intention],
      };
    });
  };

  const pickPhotos = async () => {
    if (profile.photos.length >= 6 || isPickingPhotos) return;
    setIsPickingPhotos(true);
    setError('');

    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        setError('Разреши Vela доступ к выбранным фотографиям в настройках iPhone.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsMultipleSelection: true,
        selectionLimit: 6 - profile.photos.length,
        quality: 0.85,
        exif: false,
      });

      if (result.canceled || !result.assets?.length) return;

      const photoDirectory = new Directory(Paths.document, 'vela-profile-photos');
      photoDirectory.create({ idempotent: true, intermediates: true });

      const savedUris: string[] = [];
      for (const [index, asset] of result.assets.entries()) {
        const source = new File(asset.uri);
        const rawExtension = asset.mimeType?.split('/')[1] || 'jpg';
        const extension = rawExtension.replace(/[^a-zA-Z0-9]/g, '') || 'jpg';
        const destination = new File(
          photoDirectory,
          `photo-${Date.now()}-${index}.${extension}`,
        );
        await source.copy(destination);
        savedUris.push(destination.uri);
      }

      setProfile((current) => ({
        ...current,
        photos: [...current.photos, ...savedUris].slice(0, 6),
      }));
    } catch {
      setError('Не получилось добавить фото. Попробуй выбрать другое изображение.');
    } finally {
      setIsPickingPhotos(false);
    }
  };

  const removePhoto = (uri: string) => {
    setProfile((current) => ({
      ...current,
      photos: current.photos.filter((photo) => photo !== uri),
    }));

    try {
      const file = new File(uri);
      if (file.exists && uri.startsWith(Paths.document.uri)) file.delete();
    } catch {
      // The profile can still be updated if an old local photo is already unavailable.
    }
  };

  const makeMainPhoto = (uri: string) => {
    setProfile((current) => ({
      ...current,
      photos: [uri, ...current.photos.filter((photo) => photo !== uri)],
    }));
  };

  const continueStep = async () => {
    if (step === 0) {
      const age = Number(profile.age);
      if (!profile.photos.length) {
        setError('Добавь хотя бы одно фото. Главное фото обязательно для анкеты.');
        return;
      }
      if (!profile.name.trim() || !profile.city.trim() || !profile.age.trim()) {
        setError('Заполни имя, возраст и город, чтобы продолжить.');
        return;
      }
      if (!Number.isInteger(age) || age < 18 || age > 99) {
        setError('Vela доступна пользователям от 18 лет. Проверь возраст.');
        return;
      }
    }

    if (step === 2) {
      if (profile.intentions.length === 0) {
        setError('Выбери хотя бы одно намерение знакомства.');
        return;
      }
      setIsSaving(true);
      try {
        await onComplete(profile);
      } catch {
        setError('Не удалось сохранить анкету. Попробуй ещё раз.');
      } finally {
        setIsSaving(false);
      }
      return;
    }

    setStep((current) => current + 1);
    setError('');
  };

  const goBack = () => {
    if (step === 0) {
      onBack();
      return;
    }
    setStep((current) => current - 1);
    setError('');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={styles.topBar}>
            <Pressable onPress={goBack} hitSlop={12} style={styles.backButton}>
              <Text style={{ color: VelaColors.text, fontSize: 18, fontWeight: '700' }}>‹</Text>
            </Pressable>
            <Text style={styles.stepLabel}>ШАГ {step + 1} ИЗ 3</Text>
            <View style={styles.topSpacer} />
          </View>

          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>

          <View style={styles.heading}>
            <Text style={styles.eyebrow}>ТВОЯ АНКЕТА VELA</Text>
            <Text style={styles.title}>{STEP_TITLES[step]}</Text>
            <Text style={styles.subtitle}>
              {step === 0
                ? 'Начнём с самого важного. Эти данные помогут людям узнать тебя.'
                : step === 1
                  ? 'Покажи свой характер. Не нужно пытаться кому-то понравиться.'
                  : 'Поможем находить людей, которым близко то же, что и тебе.'}
            </Text>
          </View>

          {step === 0 && (
            <View style={styles.formSection}>
              <Field label="Как тебя зовут?">
                <TextInput
                  value={profile.name}
                  onChangeText={(value) => update('name', value)}
                  placeholder="Имя"
                  placeholderTextColor={VelaColors.textMuted}
                  style={styles.input}
                  maxLength={30}
                  autoCapitalize="words"
                  returnKeyType="next"
                />
              </Field>

              <View style={styles.twoColumns}>
                <View style={styles.halfField}>
                  <Field label="Сколько лет?">
                    <TextInput
                      value={profile.age}
                      onChangeText={(value) => update('age', value.replace(/[^0-9]/g, '').slice(0, 2))}
                      placeholder="25"
                      placeholderTextColor={VelaColors.textMuted}
                      style={styles.input}
                      keyboardType="number-pad"
                      maxLength={2}
                    />
                  </Field>
                </View>
                <View style={styles.halfField}>
                  <Field label="Город">
                    <TextInput
                      value={profile.city}
                      onChangeText={(value) => update('city', value)}
                      placeholder="Москва"
                      placeholderTextColor={VelaColors.textMuted}
                      style={styles.input}
                      maxLength={40}
                      autoCapitalize="words"
                    />
                  </Field>
                </View>
              </View>

              <View style={styles.field}>
                <View style={styles.photoHeading}>
                  <Text style={styles.fieldLabel}>Твои фотографии</Text>
                  <Text style={styles.photoCount}>{profile.photos.length}/6</Text>
                </View>
                <Text style={styles.choiceHint}>Первое фото будет главным. Добавь до шести фотографий, на которых хорошо видно тебя.</Text>
                <View style={styles.photoGrid}>
                  {Array.from({ length: 6 }, (_, index) => {
                    const uri = profile.photos[index];
                    return (
                      <View key={uri ?? `empty-${index}`} style={styles.photoSlot}>
                        {uri ? (
                          <>
                            <Image source={{ uri }} style={styles.photoImage} />
                            {index === 0 ? (
                              <View style={styles.mainPhotoBadge}>
                                <Text style={styles.mainPhotoBadgeText}>ГЛАВНОЕ</Text>
                              </View>
                            ) : (
                              <Pressable onPress={() => makeMainPhoto(uri)} style={styles.makeMainButton}>
                                <Text style={styles.photoActionText}>Главное</Text>
                              </Pressable>
                            )}
                            <Pressable onPress={() => removePhoto(uri)} hitSlop={8} style={styles.removePhotoButton}>
                              <Text style={styles.removePhotoText}>×</Text>
                            </Pressable>
                          </>
                        ) : (
                          <Pressable
                            onPress={pickPhotos}
                            disabled={isPickingPhotos || profile.photos.length >= 6}
                            style={styles.addPhotoButton}>
                            <Text style={styles.addPhotoPlus}>{isPickingPhotos ? '…' : '+'}</Text>
                            <Text style={styles.addPhotoText}>{index === 0 ? 'Главное фото' : 'Добавить'}</Text>
                          </Pressable>
                        )}
                      </View>
                    );
                  })}
                </View>
                <Text style={styles.photoPrivacy}>Фотографии пока хранятся только на этом устройстве. Перед публикацией анкеты подключим защищённую загрузку.</Text>
              </View>
            </View>
          )}

          {step === 1 && (
            <View style={styles.formSection}>
              <Field label="Рост, см">
                <TextInput
                  value={profile.height}
                  onChangeText={(value) => update('height', value.replace(/[^0-9]/g, '').slice(0, 3))}
                  placeholder="Например, 175"
                  placeholderTextColor={VelaColors.textMuted}
                  style={styles.input}
                  keyboardType="number-pad"
                  maxLength={3}
                />
              </Field>

              <ChoiceGroup
                label="Телосложение"
                options={BODY_TYPES}
                selected={profile.bodyType}
                onSelect={(value) => update('bodyType', value)}
              />

              <ChoiceGroup
                label="Мировоззрение"
                options={WORLDVIEWS}
                selected={profile.worldview}
                onSelect={(value) => update('worldview', value)}
              />

              <Field label="Немного о себе">
                <TextInput
                  value={profile.about}
                  onChangeText={(value) => update('about', value)}
                  placeholder="Что тебя вдохновляет? Чем любишь заниматься? Что важно в людях?"
                  placeholderTextColor={VelaColors.textMuted}
                  style={[styles.input, styles.textArea]}
                  multiline
                  textAlignVertical="top"
                  maxLength={300}
                />
                <Text style={styles.counter}>{profile.about.length}/300</Text>
              </Field>
            </View>
          )}

          {step === 2 && (
            <View style={styles.formSection}>
              <ChoiceGroup
                label="Какого знакомства ты ищешь?"
                options={INTENTIONS}
                selected={profile.intentions}
                onSelect={toggleIntention}
                hint="Можно выбрать до двух вариантов."
              />

              <ChoiceGroup
                label="Что тебе интересно?"
                options={INTERESTS}
                selected={profile.interests}
                onSelect={toggleInterest}
                hint={`Выбери до пяти интересов · ${profile.interests.length}/5`}
              />

              <View style={styles.privacyNote}>
                <Text style={{ color: VelaColors.lavender, fontSize: 18, fontWeight: '700' }}>◇</Text>
                <Text style={styles.privacyText}>
                  Ты сможешь изменить анкету позже. Настройки поиска и приватность будут отдельно.
                </Text>
              </View>
            </View>
          )}

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <Pressable onPress={continueStep} disabled={isSaving || isPickingPhotos} style={({ pressed }) => [styles.primaryButton, pressed && styles.buttonPressed, (isSaving || isPickingPhotos) && styles.buttonDisabled]}>
            <Text style={styles.primaryButtonText}>{isSaving ? 'Сохраняем…' : step === 2 ? 'Посмотреть анкету' : 'Продолжить'}</Text>
            <Text style={{ color: VelaColors.background, fontSize: 17, fontWeight: '700' }}>→</Text>
          </Pressable>

          <Text style={styles.footer}>VELA · НАСТОЯЩИЕ ЛЮДИ. НАСТОЯЩИЕ СВЯЗИ.</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      {children}
    </View>
  );
}

function ChoiceGroup({
  label,
  options,
  selected,
  onSelect,
  hint,
}: {
  label: string;
  options: string[];
  selected: string | string[];
  onSelect: (value: string) => void;
  hint?: string;
}) {
  const selectedValues = Array.isArray(selected) ? selected : [selected];

  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      {hint ? <Text style={styles.choiceHint}>{hint}</Text> : null}
      <View style={styles.chips}>
        {options.map((option) => {
          const active = selectedValues.includes(option);
          return (
            <Pressable
              key={option}
              onPress={() => onSelect(option)}
              style={[styles.chip, active && styles.chipActive]}>
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{option}</Text>
              {active ? (
                <Text style={{ color: VelaColors.background, fontSize: 12, fontWeight: '700' }}>✓</Text>
              ) : null}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: VelaColors.background,
  },
  keyboard: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 10,
    paddingBottom: 36,
    gap: 22,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 15,
    backgroundColor: VelaColors.surfaceRaised,
    borderWidth: 1,
    borderColor: VelaColors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepLabel: {
    color: VelaColors.textMuted,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.8,
  },
  topSpacer: {
    width: 42,
  },
  progressTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: VelaColors.surfaceSoft,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
    backgroundColor: VelaColors.peach,
  },
  heading: {
    gap: 9,
    marginTop: 6,
  },
  eyebrow: {
    color: VelaColors.peach,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
  },
  title: {
    color: VelaColors.text,
    fontSize: 31,
    lineHeight: 37,
    fontWeight: '700',
    letterSpacing: -0.8,
  },
  subtitle: {
    color: VelaColors.textSecondary,
    fontSize: 13,
    lineHeight: 20,
  },
  formSection: {
    gap: 21,
  },
  field: {
    gap: 9,
  },
  fieldLabel: {
    color: VelaColors.text,
    fontSize: 13,
    fontWeight: '600',
  },
  input: {
    minHeight: 54,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: VelaColors.border,
    backgroundColor: VelaColors.surface,
    paddingHorizontal: 16,
    color: VelaColors.text,
    fontSize: 14,
  },
  textArea: {
    minHeight: 120,
    paddingTop: 14,
  },
  counter: {
    color: VelaColors.textMuted,
    fontSize: 10,
    textAlign: 'right',
    marginTop: -3,
  },
  twoColumns: {
    flexDirection: 'row',
    gap: 12,
  },
  halfField: {
    flex: 1,
  },
  photoHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  photoCount: {
    color: VelaColors.textMuted,
    fontSize: 11,
    fontWeight: '600',
  },
  photoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },
  photoSlot: {
    width: '31.5%',
    aspectRatio: 0.78,
    borderRadius: 15,
    overflow: 'hidden',
    backgroundColor: VelaColors.surfaceRaised,
    borderWidth: 1,
    borderColor: VelaColors.border,
    position: 'relative',
  },
  photoImage: {
    width: '100%',
    height: '100%',
  },
  addPhotoButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    padding: 5,
  },
  addPhotoPlus: {
    color: VelaColors.lavender,
    fontSize: 28,
    fontWeight: '300',
  },
  addPhotoText: {
    color: VelaColors.textMuted,
    fontSize: 9,
    textAlign: 'center',
  },
  mainPhotoBadge: {
    position: 'absolute',
    left: 5,
    bottom: 6,
    backgroundColor: VelaColors.peach,
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: 7,
  },
  mainPhotoBadgeText: {
    color: VelaColors.background,
    fontSize: 7,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  makeMainButton: {
    position: 'absolute',
    left: 4,
    bottom: 5,
    backgroundColor: 'rgba(23, 19, 33, 0.82)',
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: 7,
  },
  photoActionText: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: '700',
  },
  removePhotoButton: {
    position: 'absolute',
    right: 5,
    top: 5,
    width: 23,
    height: 23,
    borderRadius: 12,
    backgroundColor: 'rgba(23, 19, 33, 0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  removePhotoText: {
    color: '#FFFFFF',
    fontSize: 17,
    lineHeight: 19,
  },
  photoPrivacy: {
    color: VelaColors.textMuted,
    fontSize: 10,
    lineHeight: 15,
  },
  photoNote: {
    flexDirection: 'row',
    gap: 12,
    padding: 15,
    borderRadius: 18,
    backgroundColor: VelaColors.surface,
    borderWidth: 1,
    borderColor: VelaColors.border,
  },
  photoNoteIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: VelaColors.surfaceRaised,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoNoteCopy: {
    flex: 1,
    gap: 4,
  },
  photoNoteTitle: {
    color: VelaColors.text,
    fontSize: 12,
    fontWeight: '600',
  },
  photoNoteText: {
    color: VelaColors.textMuted,
    fontSize: 11,
    lineHeight: 16,
  },
  choiceHint: {
    color: VelaColors.textMuted,
    fontSize: 11,
    marginTop: -3,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },
  chip: {
    minHeight: 39,
    paddingHorizontal: 13,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: VelaColors.border,
    backgroundColor: VelaColors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  chipActive: {
    backgroundColor: VelaColors.peach,
    borderColor: VelaColors.peach,
  },
  chipText: {
    color: VelaColors.textSecondary,
    fontSize: 11,
    fontWeight: '600',
  },
  chipTextActive: {
    color: VelaColors.background,
  },
  privacyNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 14,
    borderRadius: 16,
    backgroundColor: VelaColors.surfaceRaised,
  },
  privacyText: {
    flex: 1,
    color: VelaColors.textSecondary,
    fontSize: 11,
    lineHeight: 16,
  },
  error: {
    color: '#F2A69A',
    fontSize: 12,
    lineHeight: 18,
  },
  primaryButton: {
    minHeight: 56,
    borderRadius: 18,
    backgroundColor: VelaColors.peach,
    paddingHorizontal: 19,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  primaryButtonText: {
    color: VelaColors.background,
    fontSize: 14,
    fontWeight: '700',
  },
  buttonDisabled: {
    opacity: 0.55,
  },
  buttonPressed: {
    opacity: 0.82,
    transform: [{ scale: 0.99 }],
  },
  footer: {
    color: VelaColors.textMuted,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.2,
    textAlign: 'center',
    marginTop: 2,
  },
});
