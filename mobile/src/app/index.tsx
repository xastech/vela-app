import { SymbolView } from 'expo-symbols';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { VelaColors } from '@/constants/theme';

export default function DiscoveryScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.wordmark}>vela</Text>
            <Text style={styles.kicker}>ЗНАКОМСТВА С НАСТОЯЩИМ</Text>
          </View>
          <View style={styles.headerMark}>
            <SymbolView name={{ ios: 'sparkles', android: 'auto_awesome', web: 'sparkles' }} tintColor={VelaColors.peach} size={19} />
          </View>
        </View>

        <View style={styles.intro}>
          <Text style={styles.eyebrow}>ТВОЯ ЛЕНТА</Text>
          <Text style={styles.title}>Ближе к тем,{"\n"}с кем совпадаешь.</Text>
          <Text style={styles.subtitle}>
            Меньше случайности. Больше настоящих встреч.
          </Text>
        </View>

        <View style={styles.discoveryCard}>
          <View style={styles.glowOne} />
          <View style={styles.glowTwo} />
          <View style={styles.cardTopRow}>
            <View style={styles.liveDot} />
            <Text style={styles.cardTopText}>ПРОСТРАНСТВО ДЛЯ ЗНАКОМСТВ</Text>
          </View>

          <View style={styles.centerArtwork}>
            <View style={styles.artRingOuter}>
              <View style={styles.artRingInner}>
                <SymbolView name={{ ios: 'heart.fill', android: 'favorite', web: 'heart' }} tintColor={VelaColors.peach} size={42} />
              </View>
            </View>
            <View style={styles.sparkleTop}>
              <SymbolView name={{ ios: 'sparkle', android: 'auto_awesome', web: 'sparkles' }} tintColor={VelaColors.lavender} size={18} />
            </View>
            <View style={styles.sparkleSide}>
              <SymbolView name={{ ios: 'sparkle', android: 'auto_awesome', web: 'sparkles' }} tintColor={VelaColors.peach} size={13} />
            </View>
          </View>

          <View style={styles.cardCopy}>
            <Text style={styles.cardTitle}>Здесь начнётся{"\n"}твоя история</Text>
            <Text style={styles.cardDescription}>
              Когда профиль будет готов и пройдёт проверку, здесь появятся анкеты реальных людей.
            </Text>
          </View>

          <View style={styles.cardFooter}>
            <Text style={styles.cardFooterText}>VELA · НАСТОЯЩИЕ ЛЮДИ</Text>
            <SymbolView name={{ ios: 'arrow.up.right', android: 'north_east', web: 'arrow-up-right' }} tintColor={VelaColors.textSecondary} size={15} />
          </View>
        </View>

        <View style={styles.promiseRow}>
          <View style={styles.promiseIcon}>
            <SymbolView name={{ ios: 'shield.lefthalf.filled', android: 'verified_user', web: 'shield-check' }} tintColor={VelaColors.lavender} size={17} />
          </View>
          <View style={styles.promiseCopy}>
            <Text style={styles.promiseTitle}>Сначала доверие</Text>
            <Text style={styles.promiseText}>В ленте будут только проверенные пользователи.</Text>
          </View>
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
    paddingTop: 10,
    paddingBottom: 28,
    gap: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  wordmark: {
    color: VelaColors.text,
    fontSize: 34,
    lineHeight: 38,
    fontWeight: '700',
    letterSpacing: -1.8,
  },
  kicker: {
    color: VelaColors.textMuted,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2,
    marginTop: 2,
  },
  headerMark: {
    width: 42,
    height: 42,
    borderRadius: 15,
    backgroundColor: VelaColors.surfaceRaised,
    borderWidth: 1,
    borderColor: VelaColors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  intro: {
    gap: 9,
    paddingTop: 8,
  },
  eyebrow: {
    color: VelaColors.peach,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
  },
  title: {
    color: VelaColors.text,
    fontSize: 34,
    lineHeight: 39,
    fontWeight: '700',
    letterSpacing: -1.2,
  },
  subtitle: {
    color: VelaColors.textSecondary,
    fontSize: 14,
    lineHeight: 21,
  },
  discoveryCard: {
    minHeight: 390,
    overflow: 'hidden',
    borderRadius: 30,
    padding: 22,
    backgroundColor: VelaColors.surface,
    borderWidth: 1,
    borderColor: VelaColors.border,
    justifyContent: 'space-between',
  },
  glowOne: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
    top: 55,
    alignSelf: 'center',
    backgroundColor: 'rgba(169, 133, 232, 0.13)',
  },
  glowTwo: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    top: 105,
    alignSelf: 'center',
    backgroundColor: 'rgba(242, 182, 162, 0.08)',
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: VelaColors.peach,
  },
  cardTopText: {
    color: VelaColors.textSecondary,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  centerArtwork: {
    height: 145,
    alignItems: 'center',
    justifyContent: 'center',
  },
  artRingOuter: {
    width: 124,
    height: 124,
    borderRadius: 62,
    borderWidth: 1,
    borderColor: 'rgba(196, 168, 240, 0.32)',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(196, 168, 240, 0.06)',
  },
  artRingInner: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(242, 182, 162, 0.12)',
  },
  sparkleTop: {
    position: 'absolute',
    top: 0,
    right: '28%',
  },
  sparkleSide: {
    position: 'absolute',
    bottom: 18,
    left: '27%',
  },
  cardCopy: {
    gap: 9,
  },
  cardTitle: {
    color: VelaColors.text,
    fontSize: 26,
    lineHeight: 30,
    fontWeight: '700',
    letterSpacing: -0.6,
  },
  cardDescription: {
    color: VelaColors.textSecondary,
    fontSize: 13,
    lineHeight: 20,
    maxWidth: 290,
  },
  cardFooter: {
    borderTopWidth: 1,
    borderTopColor: VelaColors.border,
    paddingTop: 14,
    marginTop: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardFooterText: {
    color: VelaColors.textMuted,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  promiseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    paddingHorizontal: 4,
  },
  promiseIcon: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: VelaColors.surfaceRaised,
    alignItems: 'center',
    justifyContent: 'center',
  },
  promiseCopy: {
    flex: 1,
    gap: 3,
  },
  promiseTitle: {
    color: VelaColors.text,
    fontSize: 13,
    fontWeight: '600',
  },
  promiseText: {
    color: VelaColors.textMuted,
    fontSize: 11,
    lineHeight: 16,
  },
});
