import { useMemo, useState } from 'react';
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
import { SymbolView } from 'expo-symbols';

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
};

type Props = {
  initialValue?: VelaProfileDraft | null;
  onBack: () => void;
  onComplete: (profile: VelaProfileDraft) => void;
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

  const continueStep = () => {
    if (step === 0) {
      const age = Number(profile.age);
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
      onComplete(profile);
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
              <SymbolView
                name={{ ios: 'chevron.left', android: 'arrow_back', web: 'arrow-left' }}
                tintColor={VelaColors.text}
                size={18}
              />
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

              <View style={styles.photoNote}>
                <View style={styles.photoNoteIcon}>
                  <SymbolView name={{ ios: 'camera.fill', android: 'photo_camera', web: 'camera' }} tintColor={VelaColors.lavender} size={20} />
                </View>
                <View style={styles.photoNoteCopy}>
                  <Text style={styles.photoNoteTitle}>Фотографии добавим следующим шагом</Text>
                  <Text style={styles.photoNoteText}>Подключим выбор фото и безопасную загрузку в хранилище профиля.</Text>
                </View>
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
                multiple
                hint="Можно выбрать до двух вариантов."
              />

              <ChoiceGroup
                label="Что тебе интересно?"
                options={INTERESTS}
                selected={profile.interests}
                onSelect={toggleInterest}
                multiple
                hint={`Выбери до пяти интересов · ${profile.interests.length}/5`}
              />

              <View style={styles.privacyNote}>
                <SymbolView name={{ ios: 'lock.shield.fill', android: 'shield', web: 'shield-check' }} tintColor={VelaColors.lavender} size={18} />
                <Text style={styles.privacyText}>
                  Ты сможешь изменить анкету позже. Настройки поиска и приватность будут отдельно.
                </Text>
              </View>
            </View>
          )}

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <Pressable onPress={continueStep} style={({ pressed }) => [styles.primaryButton, pressed && styles.buttonPressed]}>
            <Text style={styles.primaryButtonText}>{step === 2 ? 'Посмотреть анкету' : 'Продолжить'}</Text>
            <SymbolView
              name={{ ios: 'arrow.right', android: 'arrow_forward', web: 'arrow-right' }}
              tintColor={VelaColors.background}
              size={17}
            />
          </Pressable>

          <Text style={styles.footer}>VELA · НАСТОЯЩИЕ ЛЮДИ. НАСТОЯЩИЕ СВЯЗИ.</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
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
  multiple = false,
  hint,
}: {
  label: string;
  options: string[];
  selected: string | string[];
  onSelect: (value: string) => void;
  multiple?: boolean;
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
                <SymbolView name={{ ios: 'checkmark', android: 'check', web: 'check' }} tintColor={VelaColors.background} size={12} />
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
