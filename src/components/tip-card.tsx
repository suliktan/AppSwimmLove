import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { Colors, Radius, Spacing } from '@/constants/theme';

export function TipCard({
  icon,
  color,
  label,
  children,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  label: string;
  children: string;
}) {
  return (
    <View style={[styles.card, { borderColor: `${color}33`, backgroundColor: `${color}14` }]}>
      <View style={styles.headerRow}>
        <View style={[styles.iconWrap, { backgroundColor: `${color}26` }]}>
          <Ionicons name={icon} size={16} color={color} />
        </View>
        <Text style={[styles.label, { color }]}>{label}</Text>
      </View>
      <Text style={styles.text}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Radius.lg,
    borderWidth: 1,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  iconWrap: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 14,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  text: {
    fontSize: 14.5,
    lineHeight: 21,
    color: Colors.text,
  },
});
