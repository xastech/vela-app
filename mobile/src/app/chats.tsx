import { SymbolView } from 'expo-symbols';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { VelaColors } from '@/constants/theme';

export default function ChatsScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>ТВОИ СВЯЗИ</Text>
            <Text style={styles.title}>Чаты</Text>
          </View>
          <View style={styles.headerIcon}>
            <SymbolView name={{ ios: 'bubble.left.and.bubble.right', android: 'chat_bubble', web: 'message-circle' }} tintColor={VelaColors.lavender} size={20} />
          </View>
        </View>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Новые совпадения</Text>
          <Text style={styles.sectionCaption}>Начало чего-то хорошего</Text>
        </View>

        <View style={styles.matchesCard}>
          <View style={styles.matchIcon}>
            <SymbolView name={{ ios: 'sparkles', android: 'auto_awesome', web: 'sparkles' }} tintColor={VelaColors.peach} size={22} />
          </View>
          <View style={styles.matchesCopy}>
            <Text style={styles.matchesTitle}>Здесь будут новые совпадения</Text>
            <Text style={styles.matchesText}>Когда симпатия станет взаимной, вы найдёте друг друга здесь.</Text>
          </View>
        </View>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Сообщения</Text>
          <Text style={styles.sectionCaption}>Разговоры после взаимной симпатии</Text>
        </View>

        <View style={styles.emptyState}>
          <View style={styles.emptyOrb}>
            <SymbolView name={{ ios: 'paperplane', android: 'send', web: 'send' }} tintColor={VelaColors.lavender} size={25} />
          </View>
          <Text style={styles.emptyTitle}>Пока тихо</Text>
          <Text style={styles.emptyText}>Когда появится первое совпадение и начнётся разговор, он будет ждать тебя здесь.</Text>
        </View>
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
    paddingBottom: 32,
    gap: 22,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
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
  sectionHeading: {
    gap: 4,
  },
  sectionTitle: {
    color: VelaColors.text,
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  sectionCaption: {
    color: VelaColors.textMuted,
    fontSize: 12,
  },
  matchesCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 17,
    borderRadius: 22,
    backgroundColor: VelaColors.surface,
    borderWidth: 1,
    borderColor: VelaColors.border,
  },
  matchIcon: {
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: VelaColors.surfaceRaised,
    alignItems: 'center',
    justifyContent: 'center',
  },
  matchesCopy: {
    flex: 1,
    gap: 5,
  },
  matchesTitle: {
    color: VelaColors.text,
    fontSize: 13,
    fontWeight: '600',
  },
  matchesText: {
    color: VelaColors.textSecondary,
    fontSize: 11,
    lineHeight: 16,
  },
  emptyState: {
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingVertical: 42,
    borderRadius: 26,
    backgroundColor: VelaColors.surface,
    borderWidth: 1,
    borderColor: VelaColors.border,
  },
  emptyOrb: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: VelaColors.surfaceRaised,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  emptyTitle: {
    color: VelaColors.text,
    fontSize: 19,
    fontWeight: '700',
    marginBottom: 8,
  },
  emptyText: {
    color: VelaColors.textSecondary,
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
  },
});
