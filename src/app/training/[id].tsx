import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { LevelBadge } from '@/components/level-badge';
import { SectionCard } from '@/components/section-card';
import { CategoryGradients, CategoryLabels, Colors, Radius, Spacing } from '@/constants/theme';
import { getTrainingById } from '@/data/trainings';

export default function TrainingDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const plan = getTrainingById(id);

  if (!plan) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.notFoundText}>Тренировка не найдена</Text>
        <Pressable style={styles.notFoundButton} onPress={() => router.back()}>
          <Text style={styles.notFoundButtonText}>Назад</Text>
        </Pressable>
      </View>
    );
  }

  const gradient = CategoryGradients[plan.category];

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.header, { paddingTop: insets.top + Spacing.sm }]}>
        <Pressable onPress={() => router.back()} style={styles.backButton} hitSlop={8}>
          <Ionicons name="chevron-back" size={22} color={Colors.white} />
        </Pressable>

        <Text style={styles.category}>{CategoryLabels[plan.category]}</Text>
        <Text style={styles.title}>{plan.title}</Text>

        <View style={styles.headerFooter}>
          <LevelBadge level={plan.level} />
          <View style={styles.statPill}>
            <Ionicons name="water-outline" size={14} color={Colors.white} />
            <Text style={styles.statPillText}>{plan.volume}</Text>
          </View>
          <View style={styles.statPill}>
            <Ionicons name="layers-outline" size={14} color={Colors.white} />
            <Text style={styles.statPillText}>{plan.sections.length} блока</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.description}>{plan.description}</Text>

        {plan.sections.map((section, idx) => (
          <SectionCard key={section.title} section={section} index={idx} />
        ))}

        <View style={{ height: insets.bottom + Spacing.xl }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.md,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
    borderBottomLeftRadius: Radius.xl,
    borderBottomRightRadius: Radius.xl,
    gap: 6,
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  category: {
    fontSize: 13,
    fontWeight: '800',
    color: 'rgba(255,255,255,0.75)',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.white,
  },
  headerFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: Spacing.sm,
    flexWrap: 'wrap',
  },
  statPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: Radius.pill,
    backgroundColor: 'rgba(255,255,255,0.16)',
  },
  statPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.white,
  },
  content: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  description: {
    fontSize: 14.5,
    lineHeight: 21,
    color: Colors.textMuted,
    marginBottom: Spacing.xs,
  },
  notFoundText: {
    fontSize: 16,
    color: Colors.text,
  },
  notFoundButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: Radius.pill,
  },
  notFoundButtonText: {
    color: Colors.background,
    fontWeight: '800',
  },
});
