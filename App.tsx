import React, { useState } from 'react';
import { StyleSheet, View, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { Task, ScheduleEvent, TabType, Priority, TaskCategory } from './src/types';
import { lightTheme, darkTheme } from './src/theme/colors';
import { initialTasks, initialEvents } from './src/data/mockData';

import { Header } from './src/components/Header';
import { TabBar } from './src/components/TabBar';
import { DashboardView } from './src/components/DashboardView';
import { TasksView } from './src/components/TasksView';
import { ScheduleView } from './src/components/ScheduleView';
import { ProfileView } from './src/components/ProfileView';
import { AddTaskModal } from './src/components/AddTaskModal';

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [events, setEvents] = useState<ScheduleEvent[]>(initialEvents);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const theme = isDark ? darkTheme : lightTheme;

  const handleToggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const handleToggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const handleAddTask = (newTaskData: {
    title: string;
    description: string;
    category: TaskCategory;
    priority: Priority;
    dueDate: string;
  }) => {
    const newTask: Task = {
      id: `t-${Date.now()}`,
      title: newTaskData.title,
      description: newTaskData.description,
      category: newTaskData.category,
      priority: newTaskData.priority,
      completed: false,
      dueDate: newTaskData.dueDate,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const pendingCount = tasks.filter((t) => !t.completed).length;

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />

      {/* App Header */}
      <Header
        theme={theme}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        subtitle="ISD Mobile Hub"
      />

      {/* Screen Views */}
      <View style={styles.content}>
        {activeTab === 'dashboard' && (
          <DashboardView
            tasks={tasks}
            events={events}
            theme={theme}
            onNavigateTab={setActiveTab}
            onToggleTask={handleToggleTask}
            onOpenAddTask={() => setIsModalVisible(true)}
          />
        )}

        {activeTab === 'tasks' && (
          <TasksView
            tasks={tasks}
            theme={theme}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
            onOpenAddTask={() => setIsModalVisible(true)}
          />
        )}

        {activeTab === 'schedule' && (
          <ScheduleView events={events} theme={theme} />
        )}

        {activeTab === 'profile' && (
          <ProfileView
            theme={theme}
            isDark={isDark}
            onToggleTheme={handleToggleTheme}
          />
        )}
      </View>

      {/* Bottom Navigation Tab Bar */}
      <TabBar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        theme={theme}
        pendingCount={pendingCount}
      />

      {/* Task Creation Modal */}
      <AddTaskModal
        visible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        onAdd={handleAddTask}
        theme={theme}
      />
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
