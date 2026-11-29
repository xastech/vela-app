import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { VelaColors } from '@/constants/theme';

type ChatFilter = 'Все' | 'Совпадения' | 'Диалоги';

export default function ChatsScreen() {
  const [filter, setFilter] = useState<ChatFilter>('Все');
  const [search, setSearch] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

  const emptyCopy = useMemo(() => {
    if (filter === 'Совпадения') {
      return { title: 'Пока нет совпадений', text: 'Взаимная симпатия появится здесь. Не торопи события, всё начинается с одного лайка.' };
    }
    if (filter === 'Диалоги') {
      return { title: 'Время для первого диалога', text: 'Когда вы совпадёте и кто-то отправит первое сообщение, разговор появится здесь.' };
    }
    return { title: 'Пока тихо', text: 'Новые совпадения и разговоры появятся здесь. Начни знакомство в ленте Vela.' };
  }, [filter]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <View style={styles.brandHeader}>
          <View style={styles.brandMark}><Text style={styles.brandGlyph}>V</Text></View>
          <Text style={styles.wordmark}>Vela</Text>
          <Pressable onPress={() => setSearchOpen((value) => !value)} style={styles.searchButton}>
            <Text style={styles.searchGlyph}>⌕</Text>
          </Pressable>
        </View>

        <View style={styles.titleRow}>
          <View>
            <Text style={styles.eyebrow}>ТВОИ СВЯЗИ</Text>
            <Text style={styles.title}>Чаты</Text>
          </View>
          <Text style={styles.totalLabel}>0 диалогов</Text>
        </View>

        {searchOpen ? (
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Поиск по диалогам"
            placeholderTextColor={VelaColors.textMuted}
            style={styles.searchInput}
            autoFocus
          />
        ) : null}

        <View style={styles.matchesCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Новые совпадения ✨</Text>
            <Text style={styles.sectionAction}>Все (0) ›</Text>
          </View>
          <View style={styles.matchesEmpty}>
            <View style={styles.matchOrb}><Text style={styles.matchHeart}>♡</Text></View>
            <View style={styles.matchesCopy}>
              <Text style={styles.matchesTitle}>Здесь появятся ваши совпадения</Text>
              <Text style={styles.matchesText}>Когда симпатия станет взаимной, вы найдёте друг друга здесь.</Text>
            </View>
          </View>
        </View>

        <View style={styles.conversationsHeader}>
          <View>
            <Text style={styles.sectionTitle}>Сообщения</Text>
            <Text style={styles.sectionCaption}>Разговоры после взаимной симпатии</Text>
          </View>
        </View>

        <View style={styles.filters}>
          {(['Все', 'Совпадения', 'Диалоги'] as ChatFilter[]).map((item) => (
            <Pressable key={item} onPress={() => setFilter(item)} style={[styles.filterChip, filter === item && styles.filterChipActive]}>
              <Text style={[styles.filterText, filter === item && styles.filterTextActive]}>{item}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.emptyState}>
          <View style={styles.emptyArtwork}>
            <View style={styles.orbit} />
            <Text style={styles.emptyHeart}>♡</Text>
            <View style={styles.sparkle}><Text style={styles.sparkleText}>✦</Text></View>
          </View>
          <Text style={styles.emptyTitle}>{search.trim() ? 'Ничего не найдено' : emptyCopy.title}</Text>
          <Text style={styles.emptyText}>{search.trim() ? 'Попробуй изменить запрос.' : emptyCopy.text}</Text>
        </View>
        <Text style={styles.footer}>VELA · НАСТОЯЩИЕ ЛЮДИ. НАСТОЯЩИЕ СВЯЗИ.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: VelaColors.background },
  content: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 34, gap: 20 },
  brandHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', minHeight: 42 },
  brandMark: { width: 28, height: 28, borderRadius: 10, backgroundColor: VelaColors.surfaceRaised, alignItems: 'center', justifyContent: 'center', marginRight: 8 },
  brandGlyph: { color: VelaColors.peach, fontSize: 17, fontWeight: '800' },
  wordmark: { color: VelaColors.text, fontSize: 22, fontWeight: '700', letterSpacing: -0.6 },
  searchButton: { position: 'absolute', right: 0, width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  searchGlyph: { color: VelaColors.text, fontSize: 30, lineHeight: 34 },
  titleRow: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 4 },
  eyebrow: { color: VelaColors.peach, fontSize: 10, fontWeight: '700', letterSpacing: 2, marginBottom: 6 },
  title: { color: VelaColors.text, fontSize: 32, fontWeight: '700', letterSpacing: -0.8 },
  totalLabel: { color: VelaColors.textMuted, fontSize: 11, paddingBottom: 5 },
  searchInput: { minHeight: 48, borderRadius: 16, borderWidth: 1, borderColor: VelaColors.border, backgroundColor: VelaColors.surface, color: VelaColors.text, paddingHorizontal: 15, fontSize: 13 },
  matchesCard: { borderRadius: 24, padding: 17, backgroundColor: VelaColors.surface, borderWidth: 1, borderColor: VelaColors.border, gap: 16 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sectionTitle: { color: VelaColors.text, fontSize: 16, fontWeight: '700' },
  sectionAction: { color: VelaColors.textSecondary, fontSize: 11 },
  matchesEmpty: { flexDirection: 'row', alignItems: 'center', gap: 13 },
  matchOrb: { width: 58, height: 58, borderRadius: 29, backgroundColor: VelaColors.surfaceRaised, borderWidth: 1, borderColor: VelaColors.border, alignItems: 'center', justifyContent: 'center' },
  matchHeart: { color: VelaColors.peach, fontSize: 29 },
  matchesCopy: { flex: 1, gap: 4 },
  matchesTitle: { color: VelaColors.text, fontSize: 12, fontWeight: '700' },
  matchesText: { color: VelaColors.textMuted, fontSize: 11, lineHeight: 16 },
  conversationsHeader: { marginTop: 2 },
  sectionCaption: { color: VelaColors.textMuted, fontSize: 11, marginTop: 4 },
  filters: { flexDirection: 'row', gap: 8 },
  filterChip: { paddingHorizontal: 15, paddingVertical: 9, borderRadius: 20, backgroundColor: VelaColors.surfaceRaised, borderWidth: 1, borderColor: VelaColors.border },
  filterChipActive: { backgroundColor: VelaColors.peach, borderColor: VelaColors.peach },
  filterText: { color: VelaColors.textSecondary, fontSize: 11, fontWeight: '600' },
  filterTextActive: { color: VelaColors.background, fontWeight: '700' },
  emptyState: { minHeight: 280, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28, paddingVertical: 28, borderRadius: 26, backgroundColor: VelaColors.surface, borderWidth: 1, borderColor: VelaColors.border },
  emptyArtwork: { width: 130, height: 130, alignItems: 'center', justifyContent: 'center', marginBottom: 15 },
  orbit: { position: 'absolute', width: 118, height: 118, borderRadius: 59, borderWidth: 1, borderColor: 'rgba(200,164,255,0.38)', backgroundColor: 'rgba(200,164,255,0.06)' },
  emptyHeart: { color: VelaColors.peach, fontSize: 54, lineHeight: 62 },
  sparkle: { position: 'absolute', right: 5, top: 12 },
  sparkleText: { color: VelaColors.lavender, fontSize: 20 },
  emptyTitle: { color: VelaColors.text, fontSize: 19, fontWeight: '700', textAlign: 'center', marginBottom: 8 },
  emptyText: { color: VelaColors.textSecondary, fontSize: 12, lineHeight: 19, textAlign: 'center' },
  footer: { color: VelaColors.textMuted, fontSize: 9, fontWeight: '700', letterSpacing: 1.1, textAlign: 'center', marginTop: 5 },
});
