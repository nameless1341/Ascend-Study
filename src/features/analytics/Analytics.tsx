import {
  InsightsRounded,
  TimerRounded,
  CalendarTodayRounded,
  EmojiEventsRounded,
} from '@mui/icons-material';
import { GlassCard } from '../../components/GlassCard';
import { GradientStatCard } from '../../components/GradientStatCard';
import { useTaskStore } from '../../stores/taskStore';
import { useMinWidth } from '../../lib/hooks';
import { rgba } from '../../styles/tokens';

const WEEKDAY_LABELS = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
const WEEKDAY_HOURS = [1.5, 2.0, 0.5, 2.5, 1.0, 3.0, 1.5];
const SHARES_TEMPLATE = [0.32, 0.24, 0.18, 0.15, 0.11];

/**
 * Stunden-Analyse tab — port of lib/features/analytics/analytics_screen.dart.
 *
 * Sample-data analytics: 3 stat tiles, weekday bar chart, per-subject
 * distribution. Real session tracking lands in Phase 2.
 */
export function Analytics() {
  const subjects = useTaskStore((s) => s.subjects);
  const isWide = useMinWidth(640);

  const totalHours = WEEKDAY_HOURS.reduce((a, b) => a + b, 0);
  const maxHours = Math.max(...WEEKDAY_HOURS);

  const subjectShares = subjects.reduce<Record<string, number>>((acc, s, i) => {
    acc[s.name] = SHARES_TEMPLATE[i % SHARES_TEMPLATE.length];
    return acc;
  }, {});

  return (
    <div className="h-full w-full overflow-y-auto">
      <div className="flex flex-col" style={{ padding: 24 }}>
        <div className="flex items-center gap-2.5">
          <InsightsRounded sx={{ fontSize: 24, color: '#8AB4FF' }} />
          <h1
            style={{
              fontSize: 34,
              fontWeight: 600,
              color: 'var(--ink-primary)',
              letterSpacing: '-0.5px',
            }}
          >
            Stunden-Analyse
          </h1>
        </div>
        <div style={{ height: 4 }} />
        <span className="block" style={{ fontSize: 16, color: 'var(--ink-primary)' }}>
          Diese Woche
        </span>
        <div style={{ height: 20 }} />

        {/* Stat row */}
        <div
          className={isWide ? 'flex' : 'flex flex-col'}
          style={{ gap: isWide ? 16 : 16 }}
        >
          <GradientStatCard
            color="#8AB4FF"
            icon={TimerRounded}
            value={`${totalHours.toFixed(1)}h`}
            label="Lernzeit gesamt"
            trend="+18%"
          />
          <GradientStatCard
            color="#C6A7FF"
            icon={CalendarTodayRounded}
            value={`${(totalHours / 7).toFixed(1)}h`}
            label="Ø pro Tag"
            trend="+6%"
          />
          <GradientStatCard
            color="#9BE7C4"
            icon={EmojiEventsRounded}
            value="Sa"
            label="Bester Tag"
            trend="3.0h"
          />
        </div>

        <div style={{ height: 20 }} />

        {/* Bar chart */}
        <GlassCard radius={28} padding={20}>
          <h3 style={{ fontSize: 16, fontWeight: 500, color: 'var(--ink-primary)', margin: 0 }}>
            Lernzeit pro Tag
          </h3>
          <div style={{ height: 20 }} />
          <div className="flex items-end" style={{ height: 140 }}>
            {WEEKDAY_HOURS.map((h, i) => {
              const frac = Math.max(0.08, Math.min(1.0, h / maxHours));
              const alphaFactor = 0.55 + 0.45 * (h / maxHours);
              return (
                <div
                  key={i}
                  className="flex-1 flex flex-col items-center"
                  style={{ marginLeft: i > 0 ? 10 : 0, minWidth: 0 }}
                >
                  <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--ink-secondary)' }}>
                    {h.toFixed(1)}
                  </span>
                  <div style={{ height: 6 }} />
                  <div
                    style={{
                      width: '100%',
                      height: `${frac * 100}%`,
                      backgroundColor: rgba('#8AB4FF', alphaFactor),
                      borderRadius: 10,
                      minHeight: 8,
                    }}
                  />
                  <div style={{ height: 8 }} />
                  <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--ink-secondary)' }}>
                    {WEEKDAY_LABELS[i]}
                  </span>
                </div>
              );
            })}
          </div>
        </GlassCard>

        <div style={{ height: 20 }} />

        {/* Subject distribution */}
        <GlassCard radius={28} padding={20}>
          <h3
            style={{
              fontSize: 16,
              fontWeight: 500,
              color: 'var(--ink-primary)',
              margin: 0,
            }}
          >
            Verteilung nach Fach
          </h3>
          <div style={{ height: 16 }} />
          <div className="flex flex-col gap-3">
            {Object.entries(subjectShares).map(([name, share]) => {
              const subject = subjects.find((s) => s.name === name);
              const color = subject?.color ?? '#8AB4FF';
              return (
                <div key={name}>
                  <div className="flex items-center justify-between">
                    <span style={{ fontSize: 14, color: 'var(--ink-secondary)' }}>{name}</span>
                    <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--ink-secondary)' }}>
                      {Math.round(share * 100)}%
                    </span>
                  </div>
                  <div style={{ height: 6 }} />
                  <div
                    className="w-full overflow-hidden"
                    style={{
                      borderRadius: 8,
                      backgroundColor: 'rgba(255,255,255,0.25)',
                    }}
                  >
                    <div
                      style={{
                        height: 8,
                        width: `${share * 100}%`,
                        backgroundColor: color,
                        borderTopLeftRadius: 8,
                        borderBottomLeftRadius: 8,
                        transition: 'width 240ms ease-out',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
