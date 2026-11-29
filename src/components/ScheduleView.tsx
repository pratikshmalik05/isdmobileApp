import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ScheduleEvent } from '../types';
import { ThemeColors } from '../theme/colors';

interface ScheduleViewProps {
  events: ScheduleEvent[];
  theme: ThemeColors;
}

const DAYS: ('Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun')[] = [
  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat',
  'Sun',
];

export const ScheduleView: React.FC<ScheduleViewProps> = ({ events, theme }) => {
  const [selectedDay, setSelectedDay] = useState<'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun'>('Mon');

  const filteredEvents = events.filter((e) => e.day === selectedDay);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Calendar Strip */}
      <View style={[styles.calendarStrip, { backgroundColor: theme.card, borderBottomColor: theme.cardBorder }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.daysScroll}>
          {DAYS.map((day, idx) => {
            const isSelected = selectedDay === day;
            const dayNumber = 24 + idx;
            return (
              <TouchableOpacity
                key={day}
                onPress={() => setSelectedDay(day)}
                style={[
                  styles.dayCard,
                  {
                    backgroundColor: isSelected ? theme.primary : theme.inputBg,
                    borderColor: isSelected ? theme.primary : theme.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.dayName,
                    { color: isSelected ? '#FFFFFF' : theme.subtext, fontWeight: isSelected ? '700' : '500' },
                  ]}
                >
                  {day}
                </Text>
                <Text
                  style={[
                    styles.dayNum,
                    { color: isSelected ? '#FFFFFF' : theme.text, fontWeight: isSelected ? '800' : '600' },
                  ]}
                >
                  {dayNumber}
                </Text>
                {isSelected && <View style={styles.selectedDot} />}
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Agenda Timeline List */}
      <ScrollView
        contentContainerStyle={styles.timelineContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.agendaHeading}>
          <Text style={[styles.agendaTitle, { color: theme.text }]}>
            Timeline for {selectedDay}day
          </Text>
          <Text style={[styles.agendaCount, { color: theme.primary }]}>
            {filteredEvents.length} events
          </Text>
        </View>

        {filteredEvents.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="calendar-clear-outline" size={48} color={theme.subtext} />
            <Text style={[styles.emptyHeading, { color: theme.text }]}>No events scheduled</Text>
            <Text style={[styles.emptyText, { color: theme.subtext }]}>
              Enjoy your free time or schedule a study/work block.
            </Text>
          </View>
        ) : (
          filteredEvents.map((item, index) => (
            <View key={item.id} style={styles.timelineItem}>
              {/* Left indicator line */}
              <View style={styles.timeColumn}>
                <Text style={[styles.timeLabel, { color: theme.text }]}>{item.time}</Text>
                <Text style={[styles.durationLabel, { color: theme.subtext }]}>{item.duration}</Text>
              </View>

              <View style={styles.nodeColumn}>
                <View style={[styles.circleNode, { backgroundColor: item.color }]} />
                {index < filteredEvents.length - 1 && (
                  <View style={[styles.verticalLine, { backgroundColor: theme.cardBorder }]} />
                )}
              </View>

              {/* Event Details Card */}
              <View
                style={[
                  styles.eventCard,
                  { backgroundColor: theme.card, borderColor: theme.cardBorder },
                ]}
              >
                <View style={styles.cardHeader}>
                  <Text style={[styles.eventTitle, { color: theme.text }]}>{item.title}</Text>
                  <View style={[styles.tagPill, { backgroundColor: theme.inputBg }]}>
                    <Text style={[styles.tagText, { color: item.color }]}>{item.tag}</Text>
                  </View>
                </View>

                <View style={styles.locationRow}>
                  <Ionicons name="location" size={14} color={theme.subtext} />
                  <Text style={[styles.locationText, { color: theme.subtext }]}>{item.location}</Text>
                </View>
              </View>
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
  calendarStrip: {
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  daysScroll: {
    paddingHorizontal: 16,
    gap: 10,
  },
  dayCard: {
    width: 54,
    height: 72,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  dayName: {
    fontSize: 11,
    marginBottom: 4,
  },
  dayNum: {
    fontSize: 17,
  },
  selectedDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#FFFFFF',
    marginTop: 4,
  },
  timelineContent: {
    padding: 18,
    paddingBottom: 40,
  },
  agendaHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  agendaTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  agendaCount: {
    fontSize: 13,
    fontWeight: '700',
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  timeColumn: {
    width: 72,
    paddingTop: 2,
  },
  timeLabel: {
    fontSize: 13,
    fontWeight: '700',
  },
  durationLabel: {
    fontSize: 11,
    marginTop: 2,
  },
  nodeColumn: {
    width: 24,
    alignItems: 'center',
    marginRight: 8,
  },
  circleNode: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginTop: 4,
  },
  verticalLine: {
    width: 2,
    flex: 1,
    marginTop: 4,
  },
  eventCard: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 6,
    gap: 8,
  },
  eventTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
  },
  tagPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  tagText: {
    fontSize: 10,
    fontWeight: '800',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationText: {
    fontSize: 12,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyHeading: {
    fontSize: 17,
    fontWeight: '700',
    marginTop: 12,
  },
  emptyText: {
    fontSize: 13,
    marginTop: 6,
    textAlign: 'center',
  },
});
