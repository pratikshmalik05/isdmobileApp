import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemeColors } from '../theme/colors';

interface HeaderProps {
  theme: ThemeColors;
  isDark: boolean;
  onToggleTheme: () => void;
  greeting?: string;
  subtitle?: string;
}

export const Header: React.FC<HeaderProps> = ({
  theme,
  isDark,
  onToggleTheme,
  greeting = 'Welcome back, Alex 👋',
  subtitle = 'ISD Pulse Hub',
}) => {
  return (
    <View style={[styles.container, { backgroundColor: theme.card, borderBottomColor: theme.cardBorder }]}>
      <View style={styles.left}>
        <Text style={[styles.subtitle, { color: theme.primary }]}>{subtitle}</Text>
        <Text style={[styles.greeting, { color: theme.text }]}>{greeting}</Text>
      </View>

      <View style={styles.right}>
        <TouchableOpacity
          style={[styles.iconButton, { backgroundColor: theme.inputBg, borderColor: theme.cardBorder }]}
          onPress={onToggleTheme}
          activeOpacity={0.7}
        >
          <Ionicons
            name={isDark ? 'sunny' : 'moon'}
            size={20}
            color={isDark ? '#FBBF24' : '#6366F1'}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.iconButton, { backgroundColor: theme.inputBg, borderColor: theme.cardBorder }]}
          activeOpacity={0.7}
        >
          <Ionicons name="notifications-outline" size={20} color={theme.text} />
          <View style={[styles.badgeDot, { backgroundColor: theme.danger }]} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 54,
    paddingBottom: 16,
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  left: {
    flex: 1,
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  greeting: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  badgeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    position: 'absolute',
    top: 8,
    right: 9,
  },
});
