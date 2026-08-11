import { GlassCard } from '../../../components/GlassCard';
import type { Exam } from '../../../models/Exam';
import { examDaysLeft } from '../../../models/Exam';

export interface ExamHeroCardProps {
  exam: Exam;
  accentColor: string;
}

/**
 * Port of lib/features/dashboard/widgets/exam_hero_card.dart.
 *
 * 68×68 circular progress ring (background white@25%, value = accentColor),
 * center % text 14px w700, then "Nächste Prüfung", exam title (18px), subtitle
 * "Noch N Tage • {subject}".
 */
export function ExamHeroCard({ exam, accentColor }: ExamHeroCardProps) {
  const RADIUS = 31;
  const CIRC = 2 * Math.PI * RADIUS;
  const progress = Math.max(0, Math.min(1, exam.preparationProgress));
  const pct = Math.round(progress * 100);

  return (
    <GlassCard
      elevation="primary"
      accentColor={accentColor}
      padding={[20, 16]}
      className="h-full"
    >
      <div className="flex items-center gap-4 min-h-0">
        <div className="relative shrink-0" style={{ width: 68, height: 68 }}>
          <svg width={68} height={68} viewBox="0 0 68 68">
            <circle
              cx={34}
              cy={34}
              r={RADIUS}
              fill="none"
              stroke="rgba(255,255,255,0.25)"
              strokeWidth={6}
            />
            <circle
              cx={34}
              cy={34}
              r={RADIUS}
              fill="none"
              stroke={accentColor}
              strokeWidth={6}
              strokeLinecap="round"
              strokeDasharray={CIRC}
              strokeDashoffset={CIRC * (1 - progress)}
              transform="rotate(-90 34 34)"
            />
          </svg>
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink-primary)' }}
          >
            {pct}%
          </div>
        </div>
        <div className="flex-1 min-w-0 flex flex-col">
          <span
            className="block"
            style={{ fontSize: 12, color: 'var(--ink-secondary)' }}
          >
            Nächste Prüfung
          </span>
          <div style={{ height: 3 }} />
          <span
            className="block truncate"
            style={{
              fontSize: 18,
              fontWeight: 600,
              color: 'var(--ink-primary)',
              letterSpacing: '-0.3px',
            }}
          >
            {exam.title}
          </span>
          <div style={{ height: 3 }} />
          <span
            className="block truncate"
            style={{ fontSize: 12, color: 'var(--ink-secondary)' }}
          >
            Noch {examDaysLeft(exam.date)} Tage • {exam.subject}
          </span>
        </div>
      </div>
    </GlassCard>
  );
}
