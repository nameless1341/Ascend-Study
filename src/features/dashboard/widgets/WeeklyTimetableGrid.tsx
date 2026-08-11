import { Fragment } from 'react';
import {
  CalendarViewWeekRounded,
  ChevronRightRounded,
} from '@mui/icons-material';
import { GlassCard } from '../../../components/GlassCard';
import { useNavStore } from '../../../stores/navStore';
import type { NavIndex } from '../../../stores/navStore';
import { useEffectiveTheme } from '../../../stores/themeStore';
import { rgba } from '../../../styles/tokens';
import type { TimetableEntry } from '../../../models/TimetableEntry';

const DAYS_SHORT = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag'];
const PERIODS = [8, 9, 10, 11, 12];

export interface WeeklyTimetableGridProps {
  entries: TimetableEntry[];
  subjectColor: (subject: string) => string;
}

/**
 * Port of lib/features/dashboard/widgets/weekly_timetable_grid.dart.
 *
 * Untis-style 5-day × 5-period grid inside a GlassCard.
 * Tap → jumps to Stundenplan tab.
 */
export function WeeklyTimetableGrid({
  entries,
  subjectColor,
}: WeeklyTimetableGridProps) {
  const goTo = useNavStore((s) => s.goTo);
  const isDark = useEffectiveTheme() === 'dark';
  const gridLineColor = rgba('#FFFFFF', isDark ? 0.08 : 0.5);
  const today = new Date().getDay() === 0 ? 7 : new Date().getDay();

  return (
    <GlassCard
      padding={[20, 16]}
      onClick={() => goTo(1 as NavIndex)}
      className="h-full"
    >
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center gap-2 shrink-0">
          <CalendarViewWeekRounded sx={{ fontSize: 16, color: '#8AB4FF' }} />
          <span
            style={{
              fontSize: 15,
              fontWeight: 500,
              color: 'var(--ink-primary)',
            }}
          >
            Stundenplan
          </span>
          <span className="flex-1" />
          <ChevronRightRounded sx={{ fontSize: 16, color: 'var(--ink-secondary)' }} />
        </div>
        <div style={{ height: 12 }} />
        <div className="flex-1 min-h-0 flex">
          {/* Time column */}
          <div
            className="flex flex-col shrink-0"
            style={{ width: 34 }}
          >
            <div style={{ height: 26 }} />
            {PERIODS.map((p) => (
              <div key={p} className="flex-1 flex items-start justify-center">
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 500,
                    color: 'var(--ink-secondary)',
                  }}
                >
                  {p}
                </span>
              </div>
            ))}
          </div>
          {/* Day columns — Flutter uses a spread of [divider?, Expanded(column)] */}
          {Array.from({ length: 5 }).map((_, i) => {
            const d = i + 1; // Dart weekday 1=Mon..5=Fri
            const isToday = d === today;
            return (
              <Fragment key={d}>
                {d > 1 && (
                  <div
                    style={{
                      width: 1,
                      backgroundColor: gridLineColor,
                      margin: '4px 0',
                    }}
                  />
                )}
                <div className="flex-1 flex flex-col min-w-0">
                  <div
                    className="flex items-center justify-center"
                    style={{ height: 26 }}
                  >
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: isToday ? 700 : 600,
                        color: isToday ? '#8AB4FF' : 'var(--ink-secondary)',
                      }}
                    >
                      {DAYS_SHORT[i].substring(0, 2)}
                    </span>
                  </div>
                  {PERIODS.map((p) => {
                    const match = entries.find(
                      (e) => e.weekday === d && e.startHour === p,
                    );
                    if (!match) {
                      return (
                        <div key={p} className="flex-1" style={{ margin: '2px 3px' }} />
                      );
                    }
                    const color = subjectColor(match.subject);
                    const abbrev =
                      match.subject.length >= 2
                        ? match.subject.substring(0, 2)
                        : match.subject;
                    return (
                      <div
                        key={p}
                        className="flex-1 flex items-center justify-center min-w-0"
                        style={{
                          margin: '2px 3px',
                          backgroundColor: rgba(color, isDark ? 0.16 : 0.14),
                          borderRadius: 6,
                          borderLeft: `2.5px solid ${color}`,
                          fontSize: 11,
                          fontWeight: 600,
                          color: isDark
                            ? 'rgba(255,255,255,0.9)'
                            : 'rgba(0,0,0,0.72)',
                        }}
                        title={match.subject}
                      >
                        {abbrev}
                      </div>
                    );
                  })}
                </div>
              </Fragment>
            );
          })}
        </div>
      </div>
    </GlassCard>
  );
}
