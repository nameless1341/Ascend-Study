import { GlassCard } from '../../../components/GlassCard';
import { entryTimeLabel, type TimetableEntry } from '../../../models/TimetableEntry';

export interface NextLessonCardProps {
  entry: TimetableEntry | null;
  accentColor?: string;
}

/** Port of lib/features/dashboard/widgets/next_lesson_card.dart. */
export function NextLessonCard({ entry, accentColor }: NextLessonCardProps) {
  return (
    <GlassCard
      accentColor={accentColor}
      padding={[18, 16]}
      className="h-full"
    >
      <div className="flex flex-col">
        <span
          className="block"
          style={{ fontSize: 12, color: 'var(--ink-secondary)' }}
        >
          Nächste Stunde
        </span>
        <div style={{ height: 6 }} />
        {entry === null ? (
          <span
            className="block"
            style={{
              fontSize: 15,
              color: 'var(--ink-primary)',
              fontWeight: 500,
            }}
          >
            Keine weiteren Stunden heute
          </span>
        ) : (
          <>
            <span
              className="block truncate"
              style={{
                fontSize: 18,
                fontWeight: 600,
                color: 'var(--ink-primary)',
              }}
            >
              {entry.subject}
            </span>
            <div style={{ height: 3 }} />
            <span
              className="block truncate"
              style={{ fontSize: 12, color: 'var(--ink-secondary)' }}
            >
              {entry.room.trim() === ''
                ? entryTimeLabel(entry)
                : `${entryTimeLabel(entry)} • Raum ${entry.room}`}
            </span>
          </>
        )}
      </div>
    </GlassCard>
  );
}
