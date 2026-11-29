import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Task, ScheduleEvent, TabType } from '../types';
import { ThemeColors } from '../theme/colors';

interface DashboardViewProps {
  tasks: Task[];
  events: ScheduleEvent[];
  theme: ThemeColors;
  onNavigateTab: (tab: TabType) => void;
  onToggleTask: (id: string) => void;
  onOpenAddTask: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  tasks,
  events,
  theme,
  onNavigateTab,
  onToggleTask,
  onOpenAddTask,
}) => {
  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;
  const completionRate = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);
  const pendingTasks = tasks.filter((t) => !t.completed).slice(0, 3);
  const upcomingEvents = events.slice(0, 2);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Banner / Motivation */}
      <View style={[styles.heroCard, { backgroundColor: theme.primary }]}>
        <View style={styles.heroContent}>
          <Text style={styles.heroPre}>DAILY FOCUS</Text>
          <Text style={styles.heroTitle}>Make today count!</Text>
          <Text style={styles.heroDesc}>
            You have completed {completedCount} of {totalCount} tasks today.
          </Text>
          <TouchableOpacity
            style={styles.heroBtn}
            onPress={onOpenAddTask}
            activeOpacity={0.85}
          >
            <Ionicons name="add-circle" size={18} color={theme.primary} />
            <Text style={[styles.heroBtnText, { color: theme.primary }]}>Quick Add Task</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.heroIconBox}>
          <Ionicons name="rocket-outline" size={54} color="rgba(255,255,255,0.85)" />
        </View>
      </View>

      {/* Stats Grid */}
      <View style={styles.statsRow}>
        <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={[styles.statIconBadge, { backgroundColor: '#EEF2FF' }]}>
            <Ionicons name="checkmark-done" size={20} color="#4F46E5" />
          </View>
          <Text style={[styles.statValue, { color: theme.text }]}>{completionRate}%</Text>
          <Text style={[styles.statLabel, { color: theme.subtext }]}>Completion</Text>
        </View>

        <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={[styles.statIconBadge, { backgroundColor: '#ECFDF5' }]}>
            <Ionicons name="flame" size={20} color="#10B981" />
          </View>
          <Text style={[styles.statValue, { color: theme.text }]}>5 Days</Text>
          <Text style={[styles.statLabel, { color: theme.subtext }]}>Active Streak</Text>
        </View>

        <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={[styles.statIconBadge, { backgroundColor: '#FFFBEB' }]}>
            <Ionicons name="hourglass-outline" size={20} color="#F59E0B" />
          </View>
          <Text style={[styles.statValue, { color: theme.text }]}>{totalCount - completedCount}</Text>
          <Text style={[styles.statLabel, { color: theme.subtext }]}>In Progress</Text>
        </View>
      </View>

      {/* Section: Urgent / Next Tasks */}
      <View style={styles.sectionHeader}>
        <View>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Priority Tasks</Text>
          <Text style={[styles.sectionSub, { color: theme.subtext }]}>Focus on what matters next</Text>
        </View>
        <TouchableOpacity onPress={() => onNavigateTab('tasks')} activeOpacity={0.7}>
          <Text style={[styles.seeAllText, { color: theme.primary }]}>View All →</Text>
        </TouchableOpacity>
      </View>

      {pendingTasks.map((task) => (
        <View
          key={task.id}
          style={[styles.taskItemCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}
        >
          <TouchableOpacity
            style={[
              styles.checkbox,
              {
                borderColor: task.completed ? theme.success : theme.border,
                backgroundColor: task.completed ? theme.success : 'transparent',
              },
            ]}
            onPress={() => onToggleTask(task.id)}
          >
            {task.completed && <Ionicons name="checkmark" size={14} color="#FFF" />}
          </TouchableOpacity>

          <View style={styles.taskTextContent}>
            <Text
              style={[
                styles.taskTitle,
                {
                  color: theme.text,
                  textDecorationLine: task.completed ? 'line-through' : 'none',
                  opacity: task.completed ? 0.6 : 1,
                },
              ]}
              numberOfLines={1}
            >
              {task.title}
            </Text>
            <View style={styles.taskMetaRow}>
              <Text style={[styles.taskDueDate, { color: theme.subtext }]}>
                <Ionicons name="time-outline" size={12} color={theme.subtext} /> {task.dueDate}
              </Text>
              <View
                style={[
                  styles.priorityPill,
                  {
                    backgroundColor:
                      task.priority === 'high'
                        ? '#FEE2E2'
                        : task.priority === 'medium'
                        ? '#FEF3C7'
                        : '#E0F2FE',
                  },
                ]}
              >
                <Text
                  style={[
                    styles.priorityPillText,
                    {
                      color:
                        task.priority === 'high'
                          ? '#EF4444'
                          : task.priority === 'medium'
                          ? '#D97706'
                          : '#0284C7',
                    },
                  ]}
                >
                  {task.priority.toUpperCase()}
                </Text>
              </View>
            </View>
          </View>
        </View>
      ))}

      {/* Section: Today's Schedule */}
      <View style={[styles.sectionHeader, { marginTop: 24 }]}>
        <View>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Today's Schedule</Text>
          <Text style={[styles.sectionSub, { color: theme.subtext }]}>Upcoming calendar sessions</Text>
        </View>
        <TouchableOpacity onPress={() => onNavigateTab('schedule')} activeOpacity={0.7}>
          <Text style={[styles.seeAllText, { color: theme.primary }]}>Agenda →</Text>
        </TouchableOpacity>
      </View>

      {upcomingEvents.map((event) => (
        <View
          key={event.id}
          style={[styles.eventCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}
        >
          <View style={[styles.eventStripe, { backgroundColor: event.color }]} />
          <View style={styles.eventInfo}>
            <View style={styles.eventTopRow}>
              <Text style={[styles.eventTime, { color: theme.primary }]}>{event.time}</Text>
              <Text style={[styles.eventTag, { backgroundColor: theme.inputBg, color: theme.subtext }]}>
                {event.tag}
              </Text>
            </View>
            <Text style={[styles.eventTitle, { color: theme.text }]}>{event.title}</Text>
            <Text style={[styles.eventLocation, { color: theme.subtext }]}>
              <Ionicons name="location-outline" size={13} color={theme.subtext} /> {event.location} • {event.duration}
            </Text>
          </View>
        </View>
      ))}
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
  heroCard: {
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 14,
    elevation: 6,
  },
  heroContent: {
    flex: 1,
    paddingRight: 10,
  },
  heroPre: {
    fontSize: 11,
    color: '#E0E7FF',
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 4,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  heroDesc: {
    fontSize: 13,
    color: '#EEF2FF',
    lineHeight: 18,
    marginBottom: 14,
  },
  heroBtn: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
  },
  heroBtnText: {
    fontSize: 13,
    fontWeight: '700',
  },
  heroIconBox: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    alignItems: 'center',
  },
  statIconBadge: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '500',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  sectionSub: {
    fontSize: 12,
    marginTop: 2,
  },
  seeAllText: {
    fontSize: 13,
    fontWeight: '700',
  },
  taskItemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 10,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 7,
    borderWidth: 2,
    marginRight: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  taskTextContent: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  taskMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  taskDueDate: {
    fontSize: 12,
  },
  priorityPill: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  priorityPillText: {
    fontSize: 9,
    fontWeight: '800',
  },
  eventCard: {
    flexDirection: 'row',
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 10,
  },
  eventStripe: {
    width: 5,
  },
  eventInfo: {
    flex: 1,
    padding: 14,
  },
  eventTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  eventTime: {
    fontSize: 12,
    fontWeight: '700',
  },
  eventTag: {
    fontSize: 10,
    fontWeight: '700',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    overflow: 'hidden',
  },
  eventTitle: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 4,
  },
  eventLocation: {
    fontSize: 12,
  },
});
