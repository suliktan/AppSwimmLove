import { StyleSheet, Text, View } from 'react-native';

import { Level, LevelColors, LevelLabels, Radius } from '@/constants/theme';

export function LevelBadge({ level }: { level: Level }) {
  const colors = LevelColors[level];

  return (
    <View style={[styles.badge, { backgroundColor: colors.bg }]}>
      <View style={[styles.dot, { backgroundColor: colors.main }]} />
      <Text style={[styles.text, { color: colors.main }]}>{LevelLabels[level]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: Radius.pill,
    gap: 6,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  text: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },
});
