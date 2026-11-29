import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { Task, ScheduleEvent } from './src/types';
import { lightTheme, darkTheme } from './src/theme/colors';
import { initialTasks, initialEvents } from './src/data/mockData';

import { Header } from './src/components/Header';
import { DashboardView } from './src/components/DashboardView';

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [events] = useState<ScheduleEvent[]>(initialEvents);

  const theme = isDark ? darkTheme : lightTheme;

  const handleToggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const handleToggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />

      {/* App Header */}
      <Header
        theme={theme}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        subtitle="ISD Dashboard"
      />

      {/* Dashboard Screen Only */}
      <View style={styles.content}>
        <DashboardView
          tasks={tasks}
          events={events}
          theme={theme}
          onNavigateTab={() => {}}
          onToggleTask={handleToggleTask}
          onOpenAddTask={() => {}}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
});
