import { PendingActionsRounded } from '@mui/icons-material';
import { GlassCard } from '../../../components/GlassCard';
import { rgba } from '../../../styles/tokens';
import type { Subject } from '../../../models/Subject';
import type { SubjectStat } from '../../../stores/taskStore';

export interface OpenSubjectsCardProps {
  subjects: Subject[];
  allTasksBySubject: Record<string, SubjectStat>;
}

/** Port of lib/features/dashboard/widgets/open_subjects_card.dart. */
export function OpenSubjectsCard({
  subjects,
  allTasksBySubject,
}: OpenSubjectsCardProps) {
  const rows = subjects
    .map((s) => ({ subject: s, stat: allTasksBySubject[s.name] }))
    .filter((r): r is { subject: Subject; stat: SubjectStat } => Boolean(r.stat) && r.stat.open > 0)
    .sort((a, b) => b.stat.open - a.stat.open);

  return (
    <GlassCard padding={[18, 14]} className="h-full">
      <div className="flex flex-col h-full">
        <div className="flex items-center gap-2 shrink-0">
          <PendingActionsRounded sx={{ fontSize: 16, color: '#F97316' }} />
          <span
            style={{
              fontSize: 15,
              fontWeight: 500,
              color: 'var(--ink-primary)',
            }}
          >
            Offene Fächer
          </span>
        </div>
        <div style={{ height: 2 }} />
        <span className="block" style={{ fontSize: 10.5, color: 'var(--ink-secondary)' }}>
          Fächer mit unerledigten Aufgaben
        </span>
        <div style={{ height: 8 }} />
        <div className="flex-1 min-h-0 overflow-y-auto">
          {rows.length === 0 ? (
            <div
              className="h-full w-full flex items-center justify-center"
              style={{ fontSize: 14, color: 'var(--ink-secondary)' }}
            >
              Alles erledigt 🎉
            </div>
          ) : (
            <div className="flex flex-col gap-2.5">
              {rows.map(({ subject, stat }) => {
                const done = stat.total - stat.open;
                const progress = stat.total === 0 ? 0 : done / stat.total;
                return (
                  <div key={subject.id}>
                    <div className="flex items-center gap-2">
                      <div
                        className="shrink-0"
                        style={{
                          width: 7,
                          height: 7,
                          backgroundColor: subject.color,
                          borderRadius: '9999px',
                        }}
                      />
                      <span
                        className="flex-1 truncate"
                        style={{
                          fontSize: 13,
                          color: 'var(--ink-primary)',
                        }}
                      >
                        {subject.name}
                      </span>
                      <span style={{ fontSize: 10.5, color: 'var(--ink-secondary)' }}>
                        {done} von {stat.total} erledigt
                      </span>
                    </div>
                    <div style={{ height: 4 }} />
                    <div
                      className="w-full overflow-hidden"
                      style={{
                        borderRadius: 6,
                        backgroundColor: rgba('#FFFFFF', 0.2),
                      }}
                    >
                      <div
                        style={{
                          height: 5,
                          width: `${progress * 100}%`,
                          backgroundColor: subject.color,
                          borderTopLeftRadius: 6,
                          borderBottomLeftRadius: 6,
                          transition: 'width 240ms ease-out',
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </GlassCard>
  );
}
