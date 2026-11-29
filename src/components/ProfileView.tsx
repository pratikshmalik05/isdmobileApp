import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemeColors } from '../theme/colors';

interface ProfileViewProps {
  theme: ThemeColors;
  isDark: boolean;
  onToggleTheme: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  theme,
  isDark,
  onToggleTheme,
}) => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [syncEnabled, setSyncEnabled] = useState(true);
  const [biometricsEnabled, setBiometricsEnabled] = useState(false);

  const handleClearCache = () => {
    Alert.alert('Data Refreshed', 'Offline cache and app state successfully synchronized.');
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* User Header Profile Card */}
      <View style={[styles.profileCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
        <View style={[styles.avatarBox, { backgroundColor: theme.primaryLight }]}>
          <Ionicons name="person" size={40} color={theme.primary} />
        </View>
        <Text style={[styles.userName, { color: theme.text }]}>Alex Morgan</Text>
        <Text style={[styles.userRole, { color: theme.subtext }]}>ISD Mobile Explorer • Lead</Text>

        <View style={[styles.badgeContainer, { backgroundColor: theme.inputBg }]}>
          <Ionicons name="shield-checkmark" size={14} color="#10B981" />
          <Text style={[styles.badgeText, { color: theme.text }]}>Active Member (ISD Portal)</Text>
        </View>
      </View>

      {/* Settings Sections */}
      <Text style={[styles.sectionHeading, { color: theme.subtext }]}>PREFERENCES</Text>

      <View style={[styles.settingsGroup, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
        {/* Dark Mode */}
        <View style={styles.settingRow}>
          <View style={styles.settingLeft}>
            <View style={[styles.settingIcon, { backgroundColor: '#EDE9FE' }]}>
              <Ionicons name="moon" size={18} color="#6366F1" />
            </View>
            <View>
              <Text style={[styles.settingLabel, { color: theme.text }]}>Dark Mode</Text>
              <Text style={[styles.settingDesc, { color: theme.subtext }]}>
                Switch between light and dark visual themes
              </Text>
            </View>
          </View>
          <Switch
            value={isDark}
            onValueChange={onToggleTheme}
            trackColor={{ false: '#CBD5E1', true: theme.primary }}
          />
        </View>

        <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />

        {/* Notifications */}
        <View style={styles.settingRow}>
          <View style={styles.settingLeft}>
            <View style={[styles.settingIcon, { backgroundColor: '#FEF3C7' }]}>
              <Ionicons name="notifications" size={18} color="#F59E0B" />
            </View>
            <View>
              <Text style={[styles.settingLabel, { color: theme.text }]}>Push Reminders</Text>
              <Text style={[styles.settingDesc, { color: theme.subtext }]}>
                Alerts for due tasks and schedule updates
              </Text>
            </View>
          </View>
          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            trackColor={{ false: '#CBD5E1', true: theme.primary }}
          />
        </View>

        <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />

        {/* Cloud Sync */}
        <View style={styles.settingRow}>
          <View style={styles.settingLeft}>
            <View style={[styles.settingIcon, { backgroundColor: '#E0F2FE' }]}>
              <Ionicons name="cloud-done" size={18} color="#0284C7" />
            </View>
            <View>
              <Text style={[styles.settingLabel, { color: theme.text }]}>Automatic Cloud Sync</Text>
              <Text style={[styles.settingDesc, { color: theme.subtext }]}>
                Real-time backup of tasks and notes
              </Text>
            </View>
          </View>
          <Switch
            value={syncEnabled}
            onValueChange={setSyncEnabled}
            trackColor={{ false: '#CBD5E1', true: theme.primary }}
          />
        </View>
      </View>

      {/* Security & System */}
      <Text style={[styles.sectionHeading, { color: theme.subtext, marginTop: 22 }]}>SYSTEM & ABOUT</Text>

      <View style={[styles.settingsGroup, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
        <TouchableOpacity style={styles.linkRow} onPress={handleClearCache} activeOpacity={0.7}>
          <View style={styles.settingLeft}>
            <View style={[styles.settingIcon, { backgroundColor: '#F1F5F9' }]}>
              <Ionicons name="refresh-outline" size={18} color={theme.text} />
            </View>
            <Text style={[styles.settingLabel, { color: theme.text }]}>Sync & Clear Cache</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={theme.subtext} />
        </TouchableOpacity>

        <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />

        <View style={styles.linkRow}>
          <View style={styles.settingLeft}>
            <View style={[styles.settingIcon, { backgroundColor: '#F1F5F9' }]}>
              <Ionicons name="information-circle-outline" size={18} color={theme.text} />
            </View>
            <Text style={[styles.settingLabel, { color: theme.text }]}>Version</Text>
          </View>
          <Text style={[styles.versionText, { color: theme.subtext }]}>v1.0.0 (Expo SDK 58)</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 18,
    paddingBottom: 40,
  },
  profileCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 22,
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarBox: {
    width: 76,
    height: 76,
    borderRadius: 38,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  userName: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 4,
  },
  userRole: {
    fontSize: 13,
    marginBottom: 14,
  },
  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    gap: 6,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  sectionHeading: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 8,
    marginLeft: 4,
  },
  settingsGroup: {
    borderRadius: 18,
    borderWidth: 1,
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  linkRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
    paddingRight: 10,
  },
  settingIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingLabel: {
    fontSize: 15,
    fontWeight: '600',
  },
  settingDesc: {
    fontSize: 12,
    marginTop: 2,
  },
  divider: {
    height: 1,
    marginLeft: 64,
  },
  versionText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
