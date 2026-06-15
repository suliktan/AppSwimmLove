import { Image } from 'expo-image';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppHeader } from '@/components/app-header';
import { TipCard } from '@/components/tip-card';
import { Colors, LevelColors, Radius, Spacing } from '@/constants/theme';

export default function AboutScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={{ paddingTop: insets.top, paddingBottom: insets.bottom + Spacing.xxl }}
        showsVerticalScrollIndicator={false}>
        <AppHeader title="Обо мне" subtitle="Обращение тренера к ученикам" />

        <View style={styles.content}>
          <View style={styles.heroCard}>
            <Text style={styles.heroGreeting}>Привет, Ихтиандры! 👋</Text>
            <Text style={styles.heroSignature}>Это Сулик Белый (те, кто знают — поймут :)</Text>
            <Text style={styles.paragraph}>
              Раз уж вы читаете это послание, значит, пути назад нет. Перед вами тренировочные
              планы, которые я составил для вас. И нет, это не список пыток из средневековья, хотя
              серия «Мясорубка на выносливость» может натолкнуть вас именно на эту мысль.
            </Text>
          </View>

          <Text style={styles.sectionLabel}>Давайте сразу начистоту</Text>

          <TipCard icon="trophy-outline" color={LevelColors.advanced.main} label="Профессионалы">
            Если во время 400 метров комплексным плаванием вам покажется, что на дельфине ваши
            плечи решили покинуть чат — вам не кажется. Но помните: лактат — наш друг, просто у
            него специфическое чувство юмора.
          </TipCard>

          <TipCard icon="happy-outline" color={LevelColors.amateur.main} label="Любители">
            Я вас пощадил и временно убрал баттерфляй из длинных дистанций, так что ваши поясницы в
            безопасности. Но расслабляться не советую — «пирамида» в середине плана сама себя не
            проплывёт, а калабашка и лопатки уже ждут не дождутся встречи с вами.
          </TipCard>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Минутку серьёзности</Text>
            <Text style={styles.paragraph}>
              Я искренне верю в каждого из вас. Плавание — это спорт, который проверяет тебя на
              прочность каждую секунду, когда лицо находится под водой. Здесь нельзя схалтурить или
              спрятаться за чужую спину — есть только вы, дорожка и секундомер. Каждый ваш метр,
              каждый правильный поворот и каждый вдох через силу приближают вас к той форме, о
              которой другие только мечтают.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Благодарности</Text>
            <Text style={styles.paragraph}>
              Отдельная благодарность моей команде! Моему тренеру, который с моих малых лет взяла
              меня под ответственность. Моим пацанам (команда «Фиг догонишь») — без них было бы
              очень трудно, весь план был изучен благодаря им. Ну и моим ученикам, которые
              заставили написать планы тренировок.
            </Text>
          </View>

          <Text style={styles.paragraph}>
            Вы будете работать тяжело, мы будем работать честно, но мы обязательно будем кайфовать
            от результата. Наденьте шапочки, поправьте очки и помните: вода мягкая, но характер у
            нас должен быть железным.
          </Text>

          <Text style={styles.paragraph}>
            Встретимся когда-нибудь на бортике. И пусть выживут сильнейшие!
          </Text>

          <View style={styles.signatureRow}>
            <Image
              source={require('@/assets/images/logo.png')}
              style={styles.signatureLogo}
              contentFit="cover"
            />
            <Text style={styles.signatureText}>Ваш тренер 🔱</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  heroCard: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.lg,
    gap: Spacing.sm,
  },
  heroGreeting: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.text,
  },
  heroSignature: {
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: -4,
    marginBottom: 4,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginTop: Spacing.xs,
    marginBottom: -Spacing.xs,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.lg,
    gap: Spacing.sm,
  },
  cardTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    color: Colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  paragraph: {
    fontSize: 14.5,
    lineHeight: 22,
    color: Colors.text,
  },
  signatureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginTop: Spacing.sm,
    alignSelf: 'flex-end',
  },
  signatureLogo: {
    width: 36,
    height: 36,
    borderRadius: 12,
  },
  signatureText: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.text,
    fontStyle: 'italic',
  },
});
