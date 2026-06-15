import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { LevelBadge } from '@/components/level-badge';
import { Colors, LevelColors, Radius, Spacing } from '@/constants/theme';
import { TrainingPlan } from '@/data/trainings';

export function TrainingCard({ plan, onPress }: { plan: TrainingPlan; onPress: () => void }) {
  const accentColor = LevelColors[plan.level].main;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
      <View style={[styles.accent, { backgroundColor: accentColor }]} />
      <View style={styles.content}>
        <LevelBadge level={plan.level} />
        <Text style={styles.title}>{plan.title}</Text>
        <Text style={styles.description}>{plan.description}</Text>

        <View style={styles.footer}>
          <View style={styles.stat}>
            <Ionicons name="water-outline" size={14} color={Colors.textMuted} />
            <Text style={styles.statText}>{plan.volume}</Text>
          </View>
          <View style={styles.stat}>
            <Ionicons name="layers-outline" size={14} color={Colors.textMuted} />
            <Text style={styles.statText}>{plan.sections.length} блока</Text>
          </View>
          <View style={styles.goWrap}>
            <Ionicons name="chevron-forward" size={18} color={Colors.primary} />
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  accent: {
    width: 5,
  },
  content: {
    flex: 1,
    padding: Spacing.md,
    gap: 8,
  },
  title: {
    fontSize: 19,
    fontWeight: '800',
    color: Colors.text,
  },
  description: {
    fontSize: 13.5,
    lineHeight: 19,
    color: Colors.textMuted,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    gap: 16,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  statText: {
    fontSize: 12.5,
    color: Colors.textMuted,
    fontWeight: '600',
  },
  goWrap: {
    marginLeft: 'auto',
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
