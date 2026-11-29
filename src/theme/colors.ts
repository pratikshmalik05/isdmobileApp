export interface ThemeColors {
  background: string;
  card: string;
  cardBorder: string;
  text: string;
  subtext: string;
  primary: string;
  primaryLight: string;
  accent: string;
  success: string;
  warning: string;
  danger: string;
  border: string;
  inputBg: string;
  tabBarBg: string;
  tabBarBorder: string;
  activeTab: string;
  inactiveTab: string;
  tagBg: string;
}

export const lightTheme: ThemeColors = {
  background: '#F8FAFC',
  card: '#FFFFFF',
  cardBorder: '#E2E8F0',
  text: '#0F172A',
  subtext: '#64748B',
  primary: '#4F46E5', // Indigo
  primaryLight: '#EEF2FF',
  accent: '#06B6D4',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  border: '#E2E8F0',
  inputBg: '#F1F5F9',
  tabBarBg: '#FFFFFF',
  tabBarBorder: '#E2E8F0',
  activeTab: '#4F46E5',
  inactiveTab: '#94A3B8',
  tagBg: '#F1F5F9',
};

export const darkTheme: ThemeColors = {
  background: '#0B0F19',
  card: '#161F30',
  cardBorder: '#233048',
  text: '#F8FAFC',
  subtext: '#94A3B8',
  primary: '#6366F1',
  primaryLight: '#1E1B4B',
  accent: '#22D3EE',
  success: '#34D399',
  warning: '#FBBF24',
  danger: '#F87171',
  border: '#233048',
  inputBg: '#1F293D',
  tabBarBg: '#121A2B',
  tabBarBorder: '#1E293B',
  activeTab: '#818CF8',
  inactiveTab: '#64748B',
  tagBg: '#1F293D',
};
