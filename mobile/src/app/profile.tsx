import { SymbolView } from 'expo-symbols';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { VelaColors } from '@/constants/theme';

const profileItems = [
  { icon: 'person.text.rectangle', title: 'Личные данные', subtitle: 'Фото, имя и информация о себе' },
  { icon: 'slider.horizontal.3', title: 'Настройки поиска', subtitle: 'Кого и где ты хочешь встретить' },
  { icon: 'lock.shield', title: 'Безопасность и приватность', subtitle: 'Защита аккаунта и твои данные' },
] as const;

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>ТВОЁ ПРОСТРАНСТВО</Text>
            <Text style={styles.title}>Профиль</Text>
          </View>
          <View style={styles.headerIcon}>
            <SymbolView name={{ ios: 'gearshape', android: 'settings', web: 'settings' }} tintColor={VelaColors.lavender} size={20} />
          </View>
        </View>

        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarLetter}>V</Text>
            <View style={styles.avatarSparkle}>
              <SymbolView name={{ ios: 'sparkle', android: 'auto_awesome', web: 'sparkles' }} tintColor={VelaColors.background} size={11} />
            </View>
          </View>
          <Text style={styles.profileTitle}>Твоя история начинается здесь</Text>
          <Text style={styles.profileDescription}>
            Добавь фото и расскажи немного о себе. Заполнение профиля станет первым шагом к знакомствам.
          </Text>
          <View style={styles.progressTrack}>
            <View style={styles.progressFill} />
          </View>
          <Text style={styles.progressLabel}>Профиль ещё не создан</Text>
        </View>

        <Text style={styles.sectionTitle}>Настройки</Text>
        <View style={styles.settingsCard}>
          {profileItems.map((item, index) => (
            <View key={item.title}>
              <View style={styles.settingRow}>
                <View style={styles.settingIcon}>
                  <SymbolView
                    name={{ ios: item.icon, android: 'settings', web: 'settings' }}
                    tintColor={VelaColors.lavender}
                    size={18}
                  />
                </View>
                <View style={styles.settingCopy}>
                  <Text style={styles.settingTitle}>{item.title}</Text>
                  <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
                </View>
                <SymbolView name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron-right' }} tintColor={VelaColors.textMuted} size={13} />
              </View>
              {index < profileItems.length - 1 && <View style={styles.separator} />}
            </View>
          ))}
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
    marginBottom: 18,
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
  profileTitle: {
    color: VelaColors.text,
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
  },
  profileDescription: {
    color: VelaColors.textSecondary,
    fontSize: 12,
    lineHeight: 19,
    textAlign: 'center',
    maxWidth: 290,
  },
  progressTrack: {
    width: '100%',
    height: 5,
    borderRadius: 3,
    backgroundColor: VelaColors.surfaceSoft,
    marginTop: 22,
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
    marginTop: 8,
  },
  sectionTitle: {
    color: VelaColors.text,
    fontSize: 18,
    fontWeight: '700',
    marginTop: 2,
  },
  settingsCard: {
    paddingHorizontal: 15,
    borderRadius: 22,
    backgroundColor: VelaColors.surface,
    borderWidth: 1,
    borderColor: VelaColors.border,
  },
  settingRow: {
    minHeight: 74,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  settingIcon: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: VelaColors.surfaceRaised,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingCopy: {
    flex: 1,
    gap: 4,
  },
  settingTitle: {
    color: VelaColors.text,
    fontSize: 13,
    fontWeight: '600',
  },
  settingSubtitle: {
    color: VelaColors.textMuted,
    fontSize: 10,
  },
  separator: {
    height: 1,
    backgroundColor: VelaColors.border,
    marginLeft: 50,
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
