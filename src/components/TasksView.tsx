import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Task, TaskCategory } from '../types';
import { ThemeColors } from '../theme/colors';

interface TasksViewProps {
  tasks: Task[];
  theme: ThemeColors;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onOpenAddTask: () => void;
}

const CATEGORIES: ('All' | TaskCategory)[] = ['All', 'Work', 'Study', 'Personal', 'Health', 'Urgent'];

export const TasksView: React.FC<TasksViewProps> = ({
  tasks,
  theme,
  onToggleTask,
  onDeleteTask,
  onOpenAddTask,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | TaskCategory>('All');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'completed'>('all');

  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      const matchSearch =
        t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (t.description && t.description.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchCategory = selectedCategory === 'All' || t.category === selectedCategory;
      const matchStatus =
        statusFilter === 'all'
          ? true
          : statusFilter === 'pending'
          ? !t.completed
          : t.completed;
      return matchSearch && matchCategory && matchStatus;
    });
  }, [tasks, searchQuery, selectedCategory, statusFilter]);

  const confirmDelete = (id: string, title: string) => {
    Alert.alert('Delete Task', `Are you sure you want to remove "${title}"?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => onDeleteTask(id) },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Top Search Bar */}
      <View style={styles.topBar}>
        <View style={[styles.searchBox, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <Ionicons name="search" size={18} color={theme.subtext} />
          <TextInput
            style={[styles.searchInput, { color: theme.text }]}
            placeholder="Search tasks, notes..."
            placeholderTextColor={theme.subtext}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={18} color={theme.subtext} />
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity
          style={[styles.addBtn, { backgroundColor: theme.primary }]}
          onPress={onOpenAddTask}
          activeOpacity={0.8}
        >
          <Ionicons name="add" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Category Pills */}
      <View style={styles.categoryScrollContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryScroll}>
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                onPress={() => setSelectedCategory(cat)}
                style={[
                  styles.filterChip,
                  {
                    backgroundColor: isSelected ? theme.primary : theme.card,
                    borderColor: isSelected ? theme.primary : theme.cardBorder,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    {
                      color: isSelected ? '#FFFFFF' : theme.text,
                      fontWeight: isSelected ? '700' : '500',
                    },
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Status Segmented Tabs */}
      <View style={styles.statusSegment}>
        {(['all', 'pending', 'completed'] as const).map((filter) => {
          const isActive = statusFilter === filter;
          return (
            <TouchableOpacity
              key={filter}
              onPress={() => setStatusFilter(filter)}
              style={[
                styles.segmentTab,
                {
                  backgroundColor: isActive ? theme.card : 'transparent',
                  borderColor: isActive ? theme.cardBorder : 'transparent',
                },
              ]}
            >
              <Text
                style={[
                  styles.segmentLabel,
                  {
                    color: isActive ? theme.primary : theme.subtext,
                    fontWeight: isActive ? '700' : '500',
                  },
                ]}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Task List */}
      <ScrollView
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {filteredTasks.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="folder-open-outline" size={50} color={theme.subtext} />
            <Text style={[styles.emptyTitle, { color: theme.text }]}>No tasks found</Text>
            <Text style={[styles.emptySubtitle, { color: theme.subtext }]}>
              Tap the "+" button to add your first item to this list.
            </Text>
          </View>
        ) : (
          filteredTasks.map((task) => (
            <View
              key={task.id}
              style={[
                styles.taskCard,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.cardBorder,
                  opacity: task.completed ? 0.75 : 1,
                },
              ]}
            >
              <TouchableOpacity
                style={[
                  styles.checkCircle,
                  {
                    borderColor: task.completed ? theme.success : theme.border,
                    backgroundColor: task.completed ? theme.success : 'transparent',
                  },
                ]}
                onPress={() => onToggleTask(task.id)}
              >
                {task.completed && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
              </TouchableOpacity>

              <View style={styles.taskBody}>
                <Text
                  style={[
                    styles.taskTitle,
                    {
                      color: theme.text,
                      textDecorationLine: task.completed ? 'line-through' : 'none',
                    },
                  ]}
                >
                  {task.title}
                </Text>

                {task.description ? (
                  <Text
                    style={[styles.taskDesc, { color: theme.subtext }]}
                    numberOfLines={2}
                  >
                    {task.description}
                  </Text>
                ) : null}

                <View style={styles.taskFooter}>
                  <View style={[styles.badge, { backgroundColor: theme.inputBg }]}>
                    <Text style={[styles.badgeText, { color: theme.subtext }]}>
                      {task.category}
                    </Text>
                  </View>

                  <View
                    style={[
                      styles.badge,
                      {
                        backgroundColor:
                          task.priority === 'high'
                            ? '#FEE2E2'
                            : task.priority === 'medium'
                            ? '#FEF3C7'
                            : '#ECFDF5',
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.badgeText,
                        {
                          color:
                            task.priority === 'high'
                              ? '#EF4444'
                              : task.priority === 'medium'
                              ? '#D97706'
                              : '#10B981',
                        },
                      ]}
                    >
                      {task.priority.toUpperCase()}
                    </Text>
                  </View>

                  <Text style={[styles.dateText, { color: theme.subtext }]}>
                    {task.dueDate}
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                onPress={() => confirmDelete(task.id, task.title)}
                style={styles.deleteButton}
              >
                <Ionicons name="trash-outline" size={18} color={theme.subtext} />
              </TouchableOpacity>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 16,
    gap: 12,
  },
  searchBox: {
    flex: 1,
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
  },
  addBtn: {
    width: 46,
    height: 46,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  categoryScrollContainer: {
    paddingVertical: 12,
  },
  categoryScroll: {
    paddingHorizontal: 16,
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
  },
  filterChipText: {
    fontSize: 13,
  },
  statusSegment: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 12,
    backgroundColor: 'rgba(150, 150, 150, 0.08)',
    borderRadius: 12,
    padding: 3,
  },
  segmentTab: {
    flex: 1,
    paddingVertical: 6,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    borderWidth: 1,
  },
  segmentLabel: {
    fontSize: 13,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  taskCard: {
    flexDirection: 'row',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 10,
    alignItems: 'flex-start',
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    marginTop: 2,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  taskBody: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 4,
  },
  taskDesc: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 8,
  },
  taskFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  dateText: {
    fontSize: 11,
    marginLeft: 'auto',
  },
  deleteButton: {
    padding: 6,
    marginLeft: 4,
  },
  emptyContainer: {
    paddingVertical: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 12,
  },
  emptySubtitle: {
    fontSize: 13,
    textAlign: 'center',
    marginTop: 6,
    paddingHorizontal: 30,
  },
});
