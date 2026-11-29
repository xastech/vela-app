import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { VelaColors } from '@/constants/theme';
import { loadProfile } from '@/lib/profile-storage';
import type { VelaProfileDraft } from '@/components/profile-onboarding';

export default function DiscoveryScreen() {
  const [profile, setProfile] = useState<VelaProfileDraft | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [minAge, setMinAge] = useState(20);
  const [maxAge, setMaxAge] = useState(35);
  const [distance, setDistance] = useState(25);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  useEffect(() => {
    let active = true;
    loadProfile().then((saved) => {
      if (active) setProfile(saved);
    }).catch(() => {
      if (active) setProfile(null);
    });
    return () => { active = false; };
  }, []);

  const toggleInterest = (value: string) => {
    setSelectedInterests((current) => current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value]);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <View style={styles.brandMark}><Text style={styles.brandGlyph}>V</Text></View>
            <Text style={styles.wordmark}>Vela</Text>
          </View>
          <Pressable onPress={() => setFiltersOpen((open) => !open)} style={[styles.filterButton, filtersOpen && styles.filterButtonActive]}>
            <Text style={styles.filterGlyph}>☷</Text>
          </Pressable>
        </View>

        <View style={styles.intro}>
          <Text style={styles.eyebrow}>ТВОЙ ПОДБОР</Text>
          <Text style={styles.title}>Ближе к тем,{"\n"}с кем совпадаешь.</Text>
          <Text style={styles.subtitle}>Меньше случайности. Больше настоящих встреч.</Text>
        </View>

        {filtersOpen ? (
          <View style={styles.filterPanel}>
            <View style={styles.filterTitleRow}>
              <Text style={styles.panelTitle}>Фильтры</Text>
              <Pressable onPress={() => { setMinAge(20); setMaxAge(35); setDistance(25); setSelectedInterests([]); }}>
                <Text style={styles.resetText}>Сбросить</Text>
              </Pressable>
            </View>
            <Text style={styles.filterLabel}>Возраст · {minAge}–{maxAge}</Text>
            <View style={styles.stepperRow}>
              <Stepper label="От" value={minAge} onMinus={() => setMinAge((v) => Math.max(18, Math.min(v, maxAge - 1)))} onPlus={() => setMinAge((v) => Math.min(v + 1, maxAge - 1))} />
              <Stepper label="До" value={maxAge} onMinus={() => setMaxAge((v) => Math.max(v - 1, minAge + 1))} onPlus={() => setMaxAge((v) => Math.min(99, Math.max(v, minAge + 1) + 1))} />
            </View>
            <View style={styles.filterTitleRow}>
              <Text style={styles.filterLabel}>Расстояние</Text>
              <Text style={styles.filterValue}>до {distance} км</Text>
            </View>
            <View style={styles.distanceRow}>
              {[5, 10, 25, 50, 100].map((value) => (
                <Pressable key={value} onPress={() => setDistance(value)} style={[styles.distanceChip, distance === value && styles.distanceChipActive]}>
                  <Text style={[styles.distanceText, distance === value && styles.distanceTextActive]}>{value}</Text>
                </Pressable>
              ))}
            </View>
            <Text style={styles.filterLabel}>Интересы</Text>
            <View style={styles.chips}>
              {['Путешествия', 'Кино', 'Спорт', 'Музыка', 'Искусство'].map((value) => (
                <Pressable key={value} onPress={() => toggleInterest(value)} style={[styles.interestChip, selectedInterests.includes(value) && styles.interestChipActive]}>
                  <Text style={[styles.interestText, selectedInterests.includes(value) && styles.interestTextActive]}>{value}</Text>
                </Pressable>
              ))}
            </View>
            <Text style={styles.filterFootnote}>Фильтры пока сохраняются в этом сеансе. Подключим их к серверному подбору после запуска ленты.</Text>
          </View>
        ) : null}

        <View style={styles.discoveryCard}>
          <View style={styles.glowLarge} />
          <View style={styles.glowSmall} />
          <View style={styles.cardTop}>
            <View style={styles.liveDot} />
            <Text style={styles.cardEyebrow}>VELA · НАСТОЯЩИЕ ЛЮДИ</Text>
          </View>
          <View style={styles.artwork}>
            <View style={styles.outerRing}>
              <View style={styles.innerRing}>
                <Text style={styles.heart}>♡</Text>
              </View>
            </View>
            <Text style={styles.sparkleTop}>✦</Text>
            <Text style={styles.sparkleBottom}>✧</Text>
          </View>
          <Text style={styles.cardTitle}>{profile ? 'Твоя история начинается' : 'Сначала расскажи о себе'}</Text>
          <Text style={styles.cardDescription}>
            {profile
              ? 'Анкета сохранена на устройстве. Мы подключим реальные анкеты после запуска проверки пользователей и серверной ленты.'
              : 'Создай профиль, добавь фотографии и расскажи, кого хочешь встретить. После этого можно будет подготовить твою ленту.'}
          </Text>
          <View style={styles.cardDivider} />
          <View style={styles.trustRow}>
            <Text style={styles.shield}>◇</Text>
            <View style={styles.trustCopy}>
              <Text style={styles.trustTitle}>Сначала доверие</Text>
              <Text style={styles.trustText}>В подбор попадут только пользователи, прошедшие обязательную проверку.</Text>
            </View>
          </View>
        </View>

        <View style={styles.footerCard}>
          <Text style={styles.footerTitle}>Твои фильтры</Text>
          <Text style={styles.footerText}>{minAge}–{maxAge} лет · до {distance} км{selectedInterests.length ? ` · ${selectedInterests.length} интереса` : ''}</Text>
          <Pressable onPress={() => setFiltersOpen(true)} style={styles.footerButton}>
            <Text style={styles.footerButtonText}>Настроить подбор</Text>
            <Text style={styles.footerButtonText}>→</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Stepper({ label, value, onMinus, onPlus }: { label: string; value: number; onMinus: () => void; onPlus: () => void }) {
  return (
    <View style={styles.stepper}>
      <Text style={styles.stepperLabel}>{label}</Text>
      <Pressable onPress={onMinus} style={styles.stepperButton}><Text style={styles.stepperButtonText}>−</Text></Pressable>
      <Text style={styles.stepperValue}>{value}</Text>
      <Pressable onPress={onPlus} style={styles.stepperButton}><Text style={styles.stepperButtonText}>+</Text></Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: VelaColors.background },
  content: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 34, gap: 20 },
  header: { minHeight: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  brandMark: { width: 31, height: 31, borderRadius: 11, backgroundColor: VelaColors.surfaceRaised, alignItems: 'center', justifyContent: 'center' },
  brandGlyph: { color: VelaColors.peach, fontSize: 18, fontWeight: '800' },
  wordmark: { color: VelaColors.text, fontSize: 23, fontWeight: '700', letterSpacing: -0.7 },
  filterButton: { width: 42, height: 42, borderRadius: 15, backgroundColor: VelaColors.surfaceRaised, borderWidth: 1, borderColor: VelaColors.border, alignItems: 'center', justifyContent: 'center' },
  filterButtonActive: { backgroundColor: VelaColors.peach },
  filterGlyph: { color: VelaColors.text, fontSize: 23 },
  intro: { gap: 9, paddingTop: 6 },
  eyebrow: { color: VelaColors.peach, fontSize: 10, fontWeight: '800', letterSpacing: 2 },
  title: { color: VelaColors.text, fontSize: 33, lineHeight: 39, fontWeight: '800', letterSpacing: -1 },
  subtitle: { color: VelaColors.textSecondary, fontSize: 13, lineHeight: 20 },
  discoveryCard: { minHeight: 420, borderRadius: 29, padding: 21, backgroundColor: VelaColors.surface, borderWidth: 1, borderColor: VelaColors.border, overflow: 'hidden', justifyContent: 'space-between' },
  glowLarge: { position: 'absolute', width: 300, height: 300, borderRadius: 150, top: 50, alignSelf: 'center', backgroundColor: 'rgba(200,164,255,0.12)' },
  glowSmall: { position: 'absolute', width: 190, height: 190, borderRadius: 95, top: 110, alignSelf: 'center', backgroundColor: 'rgba(255,177,153,0.09)' },
  cardTop: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  liveDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: VelaColors.peach },
  cardEyebrow: { color: VelaColors.textSecondary, fontSize: 9, fontWeight: '800', letterSpacing: 1.5 },
  artwork: { height: 170, alignItems: 'center', justifyContent: 'center' },
  outerRing: { width: 155, height: 155, borderRadius: 78, borderWidth: 1.5, borderColor: 'rgba(200,164,255,0.45)', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(200,164,255,0.07)' },
  innerRing: { width: 112, height: 112, borderRadius: 56, backgroundColor: 'rgba(255,177,153,0.13)', alignItems: 'center', justifyContent: 'center' },
  heart: { color: VelaColors.peach, fontSize: 58, lineHeight: 66 },
  sparkleTop: { position: 'absolute', right: '25%', top: 5, color: VelaColors.lavender, fontSize: 25 },
  sparkleBottom: { position: 'absolute', left: '24%', bottom: 10, color: VelaColors.peach, fontSize: 20 },
  cardTitle: { color: VelaColors.text, fontSize: 24, lineHeight: 29, fontWeight: '800', marginBottom: 7 },
  cardDescription: { color: VelaColors.textSecondary, fontSize: 12, lineHeight: 19 },
  cardDivider: { height: 1, backgroundColor: VelaColors.border, marginTop: 16, marginBottom: 13 },
  trustRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  shield: { color: VelaColors.lavender, fontSize: 25 },
  trustCopy: { flex: 1, gap: 4 },
  trustTitle: { color: VelaColors.text, fontSize: 12, fontWeight: '700' },
  trustText: { color: VelaColors.textMuted, fontSize: 10, lineHeight: 15 },
  footerCard: { borderRadius: 22, padding: 17, backgroundColor: VelaColors.surfaceRaised, borderWidth: 1, borderColor: VelaColors.border, gap: 8 },
  footerTitle: { color: VelaColors.text, fontSize: 14, fontWeight: '700' },
  footerText: { color: VelaColors.textSecondary, fontSize: 11 },
  footerButton: { minHeight: 45, borderRadius: 15, backgroundColor: VelaColors.peach, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9, marginTop: 5 },
  footerButtonText: { color: VelaColors.background, fontSize: 12, fontWeight: '800' },
  filterPanel: { borderRadius: 23, padding: 17, backgroundColor: VelaColors.surface, borderWidth: 1, borderColor: VelaColors.border, gap: 14 },
  filterTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  panelTitle: { color: VelaColors.text, fontSize: 18, fontWeight: '800' },
  resetText: { color: VelaColors.peach, fontSize: 11, fontWeight: '700' },
  filterLabel: { color: VelaColors.text, fontSize: 12, fontWeight: '700' },
  filterValue: { color: VelaColors.peach, fontSize: 11, fontWeight: '700' },
  stepperRow: { flexDirection: 'row', gap: 10 },
  stepper: { flex: 1, minHeight: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 9, borderRadius: 14, backgroundColor: VelaColors.surfaceRaised },
  stepperLabel: { color: VelaColors.textMuted, fontSize: 10 },
  stepperButton: { width: 28, height: 28, borderRadius: 14, backgroundColor: VelaColors.surfaceSoft, alignItems: 'center', justifyContent: 'center' },
  stepperButtonText: { color: VelaColors.text, fontSize: 17, fontWeight: '700' },
  stepperValue: { color: VelaColors.text, fontSize: 14, fontWeight: '700' },
  distanceRow: { flexDirection: 'row', gap: 7 },
  distanceChip: { flex: 1, minHeight: 35, borderRadius: 13, backgroundColor: VelaColors.surfaceRaised, alignItems: 'center', justifyContent: 'center' },
  distanceChipActive: { backgroundColor: VelaColors.peach },
  distanceText: { color: VelaColors.textSecondary, fontSize: 11, fontWeight: '700' },
  distanceTextActive: { color: VelaColors.background },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  interestChip: { paddingHorizontal: 11, paddingVertical: 8, borderRadius: 17, backgroundColor: VelaColors.surfaceRaised, borderWidth: 1, borderColor: VelaColors.border },
  interestChipActive: { backgroundColor: VelaColors.peach, borderColor: VelaColors.peach },
  interestText: { color: VelaColors.textSecondary, fontSize: 10, fontWeight: '600' },
  interestTextActive: { color: VelaColors.background },
  filterFootnote: { color: VelaColors.textMuted, fontSize: 10, lineHeight: 15 },
});
