import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppHeader } from '@/components/app-header';
import { CategoryHeader } from '@/components/category-header';
import { TrainingCard } from '@/components/training-card';
import { Colors, Spacing } from '@/constants/theme';
import { getTrainingsByCategory } from '@/data/trainings';

export default function CatalogScreen() {
  const insets = useSafeAreaInsets();
  const sprintPlans = getTrainingsByCategory('sprint');
  const endurancePlans = getTrainingsByCategory('endurance');

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={{ paddingTop: insets.top, paddingBottom: Spacing.xxl }}
        showsVerticalScrollIndicator={false}>
        <AppHeader title="SwimmLove" subtitle="Тренировочные планы для пловцов" />

        <View style={styles.section}>
          <CategoryHeader category="sprint" />
          <View style={styles.cards}>
            {sprintPlans.map((plan) => (
              <TrainingCard
                key={plan.id}
                plan={plan}
                onPress={() => router.push({ pathname: '/training/[id]', params: { id: plan.id } })}
              />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <CategoryHeader category="endurance" />
          <View style={styles.cards}>
            {endurancePlans.map((plan) => (
              <TrainingCard
                key={plan.id}
                plan={plan}
                onPress={() => router.push({ pathname: '/training/[id]', params: { id: plan.id } })}
              />
            ))}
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
  section: {
    marginBottom: Spacing.xl,
  },
  cards: {
    gap: Spacing.md,
    paddingHorizontal: Spacing.lg,
  },
});
