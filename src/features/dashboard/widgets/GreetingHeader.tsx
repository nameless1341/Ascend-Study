import { ChevronRightRounded } from '@mui/icons-material';
import { Logo } from '../../../components/Logo';
import { useNavStore } from '../../../stores/navStore';
import type { NavIndex } from '../../../stores/navStore';

const WEEKDAYS = [
  'Montag',
  'Dienstag',
  'Mittwoch',
  'Donnerstag',
  'Freitag',
  'Samstag',
  'Sonntag',
];
const MONTHS = [
  'Jan',
  'Feb',
  'Mär',
  'Apr',
  'Mai',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Okt',
  'Nov',
  'Dez',
];

function greetingWord(): string {
  const h = new Date().getHours();
  if (h < 11) return 'Guten Morgen';
  if (h < 18) return 'Guten Tag';
  return 'Guten Abend';
}

export interface GreetingHeaderProps {
  name: string;
}

/** Port of lib/features/dashboard/widgets/greeting_header.dart. */
export function GreetingHeader({ name }: GreetingHeaderProps) {
  const goTo = useNavStore((s) => s.goTo);
  const now = new Date();
  // JS getDay(): 0=Sun..6=Sat → map to 1..7 (Dart DateTime.weekday).
  const dartWeekday = now.getDay() === 0 ? 7 : now.getDay();
  const dateLabel = `${WEEKDAYS[dartWeekday - 1]}, ${now.getDate()}. ${
    MONTHS[now.getMonth()]
  }`;

  return (
    <div className="flex items-center gap-3">
      <div
        className="flex items-center justify-center"
        style={{
          width: 40,
          height: 40,
          // colorScheme.primary.withOpacity(0.14) → blue@14%
          backgroundColor: 'rgba(138, 180, 255, 0.14)',
          borderRadius: 13,
          padding: 9,
        }}
      >
        <Logo size={22} />
      </div>
      <div className="flex-1 min-w-0 flex flex-col gap-1">
        <h2
          style={{
            fontSize: 22,
            fontWeight: 600,
            color: 'var(--ink-primary)',
            letterSpacing: '-0.5px',
            lineHeight: 1.2,
          }}
        >
          {greetingWord()}, {name}
        </h2>
        <button
          type="button"
          onClick={() => goTo(1 as NavIndex)}
          className="inline-flex items-center gap-1 rounded-md px-1 -mx-1 cursor-pointer hover:bg-black/5 dark:hover:bg-white/10"
          style={{ color: 'var(--ink-secondary)' }}
        >
          <span style={{ fontSize: 12.5 }}>{dateLabel}</span>
          <ChevronRightRounded sx={{ fontSize: 14 }} />
        </button>
      </div>
    </div>
  );
}
