import { AutoAwesomeRounded, ArrowForwardRounded } from '@mui/icons-material';
import { useNavStore } from '../../../stores/navStore';

const AI_PURPLE = '#C6A7FF';

/**
 * Ascend AI banner — port of lib/features/dashboard/widgets/ai_card.dart.
 *
 * Horizontal purple-to-purple gradient banner (radius 18) shown below the
 * stat tiles. Tapping opens the KI tab via the nav store.
 */
export function AiCard() {
  const openAiWith = useNavStore((s) => s.openAiWith);
  return (
    <button
      type="button"
      onClick={() => openAiWith()}
      className="block w-full text-left cursor-pointer"
      style={{
        padding: '0 18px',
        borderRadius: 18,
        height: '100%',
        border: `1px solid ${alpha(AI_PURPLE, 0.4)}`,
        backgroundImage: `linear-gradient(to right, ${alpha(
          AI_PURPLE,
          0.55,
        )}, ${alpha(AI_PURPLE, 0.3)})`,
        color: 'inherit',
        overflow: 'hidden',
      }}
    >
      <div className="flex items-center gap-3.5 h-full">
        <div
          className="flex items-center justify-center shrink-0"
          style={{
            width: 34,
            height: 34,
            backgroundColor: AI_PURPLE,
            borderRadius: 11,
            boxShadow: `0 3px 10px ${alpha(AI_PURPLE, 0.5)}`,
          }}
        >
          <AutoAwesomeRounded sx={{ fontSize: 18, color: '#FFFFFF' }} />
        </div>
        <span className="flex-1 min-w-0 whitespace-nowrap overflow-hidden">
          <span style={{ fontSize: 14, fontWeight: 700, color: AI_PURPLE }}>
            Ascend AI —{' '}
          </span>
          <span style={{ fontSize: 13, fontWeight: 400, color: 'inherit' }}>
            Was möchtest du heute lernen?
          </span>
        </span>
        <ArrowForwardRounded
          sx={{ fontSize: 18, color: alpha(AI_PURPLE, 0.9) }}
        />
      </div>
    </button>
  );
}

/** Tiny local rgba helper (subject-color@n% used by Flutter's withOpacity). */
function alpha(hex: string, a: number): string {
  const m = /^#?([0-9a-fA-F]{6})$/.exec(hex.trim());
  if (!m) return hex;
  const n = parseInt(m[1], 16);
  return `rgba(${(n >> 16) & 0xff},${(n >> 8) & 0xff},${n & 0xff},${a})`;
}
