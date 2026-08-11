import { useEffect, useRef, useState } from 'react';
import { GlassCard } from '../../components/GlassCard';
import { useTaskStore } from '../../stores/taskStore';

const MAX_CROSS_AXIS = 260;
const SPACING = 16;

/**
 * Lernen tab — port of lib/features/learning/learning_screen.dart.
 *
 * Grid replicates `SliverGridDelegateWithMaxCrossAxisExtent(260, spacing 16,
 * childAspectRatio 1.1)`: the column count is computed like Flutter
 * (floor of available/(260+16)) and leftover space is split evenly, so
 * tiles are ≤260px instead of being stretched by `minmax(260px, 1fr)`.
 * Header stays fixed; only the grid scrolls.
 */
export function Learning() {
  const subjects = useTaskStore((s) => s.subjects);
  const gridRef = useRef<HTMLDivElement>(null);
  const [cols, setCols] = useState(1);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      const n = Math.max(1, Math.ceil((w + SPACING) / (MAX_CROSS_AXIS + SPACING)));
      setCols(n);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="h-full w-full flex flex-col" style={{ padding: 24 }}>
      <h1
        className="shrink-0"
        style={{
          fontSize: 34,
          fontWeight: 600,
          color: 'var(--ink-primary)',
          letterSpacing: '-0.5px',
          margin: 0,
        }}
      >
        Lernen
      </h1>
      <div style={{ height: 4 }} />
      <span className="block shrink-0" style={{ fontSize: 16, color: 'var(--ink-primary)' }}>
        Meine Lernbereiche
      </span>
      <div style={{ height: 20 }} />
      <div className="flex-1 min-h-0 overflow-y-auto">
        <div
          ref={gridRef}
          className="grid"
          style={{
            gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
            gap: SPACING,
          }}
        >
          {subjects.map((s) => (
            <GlassCard
              key={s.id}
              radius={28}
              padding={20}
              className="flex flex-col"
              style={{ aspectRatio: '1.1' }}
            >
              <div
                style={{
                  width: 12,
                  height: 12,
                  backgroundColor: s.color,
                  borderRadius: '9999px',
                }}
              />
              <div style={{ height: 12 }} />
              <span
                style={{
                  fontSize: 16,
                  fontWeight: 500,
                  color: 'var(--ink-primary)',
                }}
              >
                {s.name}
              </span>
              <div className="flex-1" />
              <p style={{ fontSize: 12, fontWeight: 500, color: 'var(--ink-secondary)', margin: 0 }}>
                Zusammenfassungen
              </p>
              <p style={{ fontSize: 12, fontWeight: 500, color: 'var(--ink-secondary)', margin: 0 }}>
                Lernkarten
              </p>
              <p style={{ fontSize: 12, fontWeight: 500, color: 'var(--ink-secondary)', margin: 0 }}>
                Quiz
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
