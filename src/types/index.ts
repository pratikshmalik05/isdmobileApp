export type Priority = 'low' | 'medium' | 'high';
export type TaskCategory = 'Work' | 'Study' | 'Personal' | 'Health' | 'Urgent';

export interface Task {
  id: string;
  title: string;
  description?: string;
  category: TaskCategory;
  priority: Priority;
  completed: boolean;
  dueDate: string;
  createdAt: string;
}

export interface ScheduleEvent {
  id: string;
  title: string;
  time: string;
  duration: string;
  location: string;
  tag: string;
  color: string;
  day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';
}

export type TabType = 'dashboard' | 'tasks' | 'schedule' | 'profile';
