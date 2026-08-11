import { GlassCard } from '../../components/GlassCard';
import { SUBJECT_PALETTE } from '../../styles/tokens';
import { useUserStore } from '../../stores/userStore';
import { useThemeMode } from '../../stores/themeStore';
import { useTaskStore } from '../../stores/taskStore';

/** Einstellungen tab — port of lib/features/settings/settings_screen.dart. */
export function Settings() {
  const profile = useUserStore((s) => s.profile);
  const mode = useThemeMode((s) => s.mode);
  const setMode = useThemeMode((s) => s.setMode);
  const subjects = useTaskStore((s) => s.subjects);
  const updateSubjectColor = useTaskStore((s) => s.updateSubjectColor);

  const darkOn = mode === 'dark';

  return (
    <div className="h-full w-full overflow-y-auto">
      <div className="flex flex-col" style={{ padding: 24 }}>
        <h1
          style={{
            fontSize: 34,
            fontWeight: 600,
            color: 'var(--ink-primary)',
            letterSpacing: '-0.5px',
          }}
        >
          Einstellungen
        </h1>
        <div style={{ height: 20 }} />

        {/* Profile */}
        <GlassCard radius={28} padding={20}>
          <h3
            style={{
              fontSize: 16,
              fontWeight: 500,
              color: 'var(--ink-primary)',
              margin: 0,
            }}
          >
            Mein Profil
          </h3>
          <div style={{ height: 12 }} />
          <InfoRow label="Name" value={profile.name} />
          <InfoRow label="Schulform" value={profile.schoolType} />
          <InfoRow label="Klasse" value={profile.className} />
          <InfoRow label="Bundesland" value={profile.state} />
        </GlassCard>

        <div style={{ height: 16 }} />

        {/* Theme toggle */}
        <GlassCard radius={28} padding={20}>
          <div className="flex items-center justify-between">
            <span
              style={{
                fontSize: 16,
                fontWeight: 500,
                color: 'var(--ink-primary)',
              }}
            >
              Dark Mode
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={darkOn}
              onClick={() => setMode(darkOn ? 'light' : 'dark')}
              className="cursor-pointer relative transition-colors"
              style={{
                width: 52,
                height: 32,
                borderRadius: 9999,
                border: 'none',
                padding: 0,
                backgroundColor: darkOn ? '#8AB4FF' : 'rgba(255,255,255,0.4)',
                boxShadow: darkOn
                  ? 'none'
                  : 'inset 0 0 0 1px rgba(0,0,0,0.15)',
              }}
            >
              <span
                className="absolute top-1 transition-transform"
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: '9999px',
                  backgroundColor: '#FFFFFF',
                  transform: darkOn ? 'translateX(24px)' : 'translateX(4px)',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                }}
              />
            </button>
          </div>
        </GlassCard>

        <div style={{ height: 16 }} />

        {/* Per-subject color customization */}
        <GlassCard radius={28} padding={20}>
          <h3
            style={{
              fontSize: 16,
              fontWeight: 500,
              color: 'var(--ink-primary)',
              margin: 0,
            }}
          >
            Fach-Farben
          </h3>
          <div style={{ height: 4 }} />
          <p style={{ fontSize: 14, color: 'var(--ink-secondary)', margin: 0 }}>
            Bestimmt die Farbe im Stundenplan, bei Aufgaben und im Dashboard.
          </p>
          <div style={{ height: 16 }} />
          <div className="flex flex-col gap-3">
            {subjects.map((subject) => (
              <div key={subject.id} className="flex items-center">
                <span
                  className="flex-1 min-w-0 truncate"
                  style={{ fontSize: 16, color: 'var(--ink-primary)' }}
                >
                  {subject.name}
                </span>
                {SUBJECT_PALETTE.map((swatch) => {
                  const isSelected = subject.color.toLowerCase() === swatch.toLowerCase();
                  return (
                    <button
                      key={swatch}
                      type="button"
                      aria-label={`${swatch} als Farbe für ${subject.name}`}
                      onClick={() => updateSubjectColor(subject.id, swatch)}
                      className="shrink-0 cursor-pointer"
                      style={{
                        width: 26,
                        height: 26,
                        marginLeft: 8,
                        borderRadius: '9999px',
                        backgroundColor: swatch,
                        padding: 0,
                        border: `2.5px solid ${
                          isSelected ? '#FFFFFF' : 'transparent'
                        }`,
                        boxShadow: isSelected
                          ? `0 0 8px ${alpha(swatch, 0.6)}`
                          : 'none',
                      }}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div
      className="flex items-center justify-between"
      style={{ padding: '4px 0' }}
    >
      <span style={{ fontSize: 14, color: 'var(--ink-secondary)' }}>{label}</span>
      <span
        style={{
          fontSize: 16,
          color: 'var(--ink-primary)',
          fontWeight: 400,
        }}
      >
        {value.trim() === '' ? '—' : value}
      </span>
    </div>
  );
}

function alpha(hex: string, a: number): string {
  const m = /^#?([0-9a-fA-F]{6})$/.exec(hex.trim());
  if (!m) return hex;
  const n = parseInt(m[1], 16);
  return `rgba(${(n >> 16) & 0xff},${(n >> 8) & 0xff},${n & 0xff},${a})`;
}
