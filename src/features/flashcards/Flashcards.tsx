import { useState } from 'react';
import { StyleRounded, ChevronLeftRounded, ChevronRightRounded } from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard } from '../../components/GlassCard';
import { useTaskStore } from '../../stores/taskStore';

interface Flashcard {
  front: string;
  back: string;
}

const SAMPLE_DECKS: Record<string, Flashcard[]> = {
  math: [
    { front: 'Was ist die Ableitung von x²?', back: '2x' },
    { front: 'Satz des Pythagoras?', back: 'a² + b² = c²' },
    { front: 'Was ist ein Extremum?', back: 'Hoch- oder Tiefpunkt einer Funktion' },
  ],
  bio: [
    { front: 'Was ist Photosynthese?', back: 'Umwandlung von Lichtenergie in chemische Energie' },
    { front: 'Was ist eine Zelle?', back: 'Kleinste strukturelle Einheit des Lebens' },
  ],
};

/**
 * Karteikarten tab — port of lib/features/flashcards/flashcards_screen.dart.
 *
 * Subject chips at top, centered flip card in the middle, prev/next footer.
 */
export function Flashcards() {
  const subjects = useTaskStore((s) => s.subjects);
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);
  const [cardIndex, setCardIndex] = useState(0);

  const selected =
    selectedSubjectId ?? (subjects.length > 0 ? subjects[0].id : null);
  const deck = selected ? SAMPLE_DECKS[selected] ?? [] : [];

  return (
    <div className="h-full w-full overflow-y-auto">
      <div className="flex flex-col h-full" style={{ padding: 24 }}>
        <div className="flex items-center gap-2.5 shrink-0">
          <StyleRounded sx={{ fontSize: 24, color: '#8AB4FF' }} />
          <h1
            style={{
              fontSize: 34,
              fontWeight: 600,
              color: 'var(--ink-primary)',
              letterSpacing: '-0.5px',
            }}
          >
            Karteikarten
          </h1>
        </div>
        <div style={{ height: 20 }} />

        {/* Chip row — horizontal scroll */}
        <div
          className="flex overflow-x-auto gap-2.5 shrink-0"
          style={{ height: 44 }}
        >
          {subjects.map((s) => {
            const isSelected = s.id === selected;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setSelectedSubjectId(s.id);
                  setCardIndex(0);
                }}
                className="shrink-0 cursor-pointer transition-colors"
                style={{
                  borderRadius: 9999,
                  padding: '0 16px',
                  height: 32,
                  border: 'none',
                  backgroundColor: isSelected
                    ? alpha(s.color, 0.35)
                    : 'rgba(255,255,255,0.5)',
                  color: 'var(--ink-primary)',
                  fontWeight: 500,
                  fontSize: 14,
                }}
              >
                {s.name}
              </button>
            );
          })}
        </div>

        <div style={{ height: 24 }} />

        {/* Flip card area */}
        <div className="flex-1 min-h-0 flex items-center justify-center">
          {deck.length === 0 ? (
            <p
              className="text-center"
              style={{
                fontSize: 14,
                color: 'var(--ink-secondary)',
                lineHeight: 1.5,
                maxWidth: 360,
              }}
            >
              Noch keine Karteikarten für dieses Fach.
              <br />
              Erstelle welche über Ascend AI aus deinen PDFs.
            </p>
          ) : (
            <div style={{ width: 420 }}>
              <FlipCard
                key={`${selected}_${cardIndex}`}
                card={deck[cardIndex]}
                accentColor={subjects.find((s) => s.id === selected)!.color}
              />
            </div>
          )}
        </div>

        {deck.length > 0 && (
          <>
            <div style={{ height: 16 }} />
            <div className="flex items-center justify-center gap-2 shrink-0">
              <NavButton
                onClick={() => setCardIndex((i) => Math.max(0, i - 1))}
                disabled={cardIndex === 0}
              >
                <ChevronLeftRounded sx={{ fontSize: 22 }} />
              </NavButton>
              <span style={{ fontSize: 14, color: 'var(--ink-secondary)' }}>
                {cardIndex + 1} / {deck.length}
              </span>
              <NavButton
                onClick={() => setCardIndex((i) => Math.min(deck.length - 1, i + 1))}
                disabled={cardIndex === deck.length - 1}
              >
                <ChevronRightRounded sx={{ fontSize: 22 }} />
              </NavButton>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function NavButton({
  children,
  onClick,
  disabled,
}: {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="flex items-center justify-center cursor-pointer transition-colors"
      style={{
        width: 36,
        height: 36,
        borderRadius: '9999px',
        border: 'none',
        background: 'transparent',
        // Flutter disabled icon = onSurface @ 38% (visible in light + dark).
        color: disabled ? 'var(--ink-secondary)' : 'var(--ink-primary)',
        opacity: disabled ? 0.38 : 1,
      }}
    >
      {children}
    </button>
  );
}

function FlipCard({ card, accentColor }: { card: Flashcard; accentColor: string }) {
  const [showBack, setShowBack] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setShowBack((b) => !b)}
      className="block w-full cursor-pointer"
      style={{ perspective: 1200 }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={showBack ? 'back' : 'front'}
          initial={{ rotateY: 180, opacity: 0 }}
          animate={{ rotateY: 0, opacity: 1 }}
          exit={{ rotateY: -180, opacity: 0 }}
          transition={{ duration: 0.26, ease: [0.33, 1, 0.68, 1] }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          <GlassCard
            elevation="primary"
            accentColor={accentColor}
            padding={32}
            radius={28}
          >
            <div
              className="flex items-center justify-center text-center"
              style={{ height: 220, fontSize: 20, fontWeight: 600, color: 'var(--ink-primary)' }}
            >
              {showBack ? card.back : card.front}
            </div>
          </GlassCard>
        </motion.div>
      </AnimatePresence>
    </button>
  );
}

function alpha(hex: string, a: number): string {
  const m = /^#?([0-9a-fA-F]{6})$/.exec(hex.trim());
  if (!m) return hex;
  const n = parseInt(m[1], 16);
  return `rgba(${(n >> 16) & 0xff},${(n >> 8) & 0xff},${n & 0xff},${a})`;
}
