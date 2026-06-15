import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { Category, CategoryLabels, Colors, Radius, Spacing } from '@/constants/theme';

const ICONS: Record<Category, keyof typeof Ionicons.glyphMap> = {
  sprint: 'flash',
  endurance: 'infinite',
};

const HINTS: Record<Category, string> = {
  sprint: 'Короткие дистанции, максимум скорости',
  endurance: 'Длинные серии на развитие базы',
};

export function CategoryHeader({ category }: { category: Category }) {
  return (
    <View style={styles.row}>
      <View style={styles.iconWrap}>
        <Ionicons name={ICONS[category]} size={20} color={Colors.primary} />
      </View>
      <View>
        <Text style={styles.title}>{CategoryLabels[category]}</Text>
        <Text style={styles.hint}>{HINTS[category]}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
    paddingHorizontal: Spacing.lg,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: Radius.sm,
    backgroundColor: Colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.text,
  },
  hint: {
    fontSize: 12.5,
    color: Colors.textMuted,
    marginTop: 1,
  },
});
