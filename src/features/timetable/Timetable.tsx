import { CalendarMonthRounded } from '@mui/icons-material';
import { GlassCard } from '../../components/GlassCard';
import { entryTimeLabel, type TimetableEntry } from '../../models/TimetableEntry';
import {
  subjectColor as selectSubjectColor,
  useTaskStore,
} from '../../stores/taskStore';

/**
 * Stundenplan tab — port of lib/features/timetable/timetable_screen.dart.
 *
 * Today-only list of lessons. Each row is a GlassCard (secondary) with a
 * 4×40 colored accent bar + subject title + room/time.
 */
export function Timetable() {
  const store = useTaskStore();
  const entries = store.timetable;
  const today = new Date().getDay() === 0 ? 7 : new Date().getDay();
  const todayEntries = entries
    .filter((e) => e.weekday === today)
    .sort(
      (a, b) =>
        a.startHour * 60 + a.startMinute - (b.startHour * 60 + b.startMinute),
    );

  const subjectColor = (s: string) => selectSubjectColor(store, s, '#8AB4FF');

  return (
    <div className="h-full w-full overflow-y-auto">
      <div className="flex flex-col" style={{ padding: 24 }}>
        <div className="flex items-center gap-2.5">
          <CalendarMonthRounded sx={{ fontSize: 24, color: '#8AB4FF' }} />
          <h1
            style={{
              fontSize: 34,
              fontWeight: 600,
              color: 'var(--ink-primary)',
              letterSpacing: '-0.5px',
            }}
          >
            Stundenplan
          </h1>
        </div>
        <div style={{ height: 4 }} />
        <span className="block" style={{ fontSize: 16, color: 'var(--ink-primary)' }}>
          Heute
        </span>
        <div style={{ height: 20 }} />
        {todayEntries.length === 0 ? (
          <div
            className="flex items-center justify-center"
            style={{ minHeight: 200 }}
          >
            <p
              className="text-center"
              style={{ fontSize: 14, color: 'var(--ink-secondary)', lineHeight: 1.5 }}
            >
              Noch kein Stundenplan hinterlegt.
              <br />
              Verbinde Untis oder füge Stunden manuell hinzu.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {todayEntries.map((e) => (
              <LessonRow key={e.id} entry={e} color={subjectColor(e.subject)} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function LessonRow({ entry, color }: { entry: TimetableEntry; color: string }) {
  return (
    <GlassCard elevation="secondary" accentColor={color} radius={28} padding={20}>
      <div className="flex items-center gap-4">
        <div
          className="shrink-0"
          style={{
            width: 4,
            height: 40,
            backgroundColor: color,
            borderRadius: 2,
          }}
        />
        <div className="flex-1 min-w-0 flex flex-col">
          <span
            className="block truncate"
            style={{ fontSize: 16, fontWeight: 500, color: 'var(--ink-primary)' }}
          >
            {entry.subject}
          </span>
          <span className="block" style={{ fontSize: 14, color: 'var(--ink-secondary)' }}>
            {entry.room.trim() === ''
              ? entryTimeLabel(entry)
              : `${entryTimeLabel(entry)} • Raum ${entry.room}`}
          </span>
        </div>
      </div>
    </GlassCard>
  );
}
