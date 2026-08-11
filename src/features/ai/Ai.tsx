import { useEffect, useRef, useState } from 'react';
import type { ComponentType } from 'react';
import { motion } from 'framer-motion';
import {
  AutoAwesomeRounded,
  ArrowUpwardRounded,
  ArrowForwardRounded,
  ScienceRounded,
  StyleRounded,
  SummarizeRounded,
  EventNoteRounded,
  PersonRounded,
} from '@mui/icons-material';
import type { SvgIconProps } from '@mui/material/SvgIcon';
import { GlassCard } from '../../components/GlassCard';
import { useNavStore } from '../../stores/navStore';
import { aiAsk, type AiChatTurn, AiServiceException } from '../../services/aiService';

const AI_PURPLE = '#C6A7FF';

interface ChatMessage {
  text: string;
  /** true = user, false = AI. */
  fromUser: boolean;
}

/** Suggestion prompts shown in the empty state. */
const SUGGESTIONS: { icon: ComponentType<SvgIconProps>; text: string }[] = [
  { icon: ScienceRounded, text: 'Erkläre mir die Photosynthese einfach' },
  { icon: StyleRounded, text: 'Erstelle Karteikarten zu Mathematik: Funktionen' },
  { icon: SummarizeRounded, text: 'Fasse Kapitel 4 aus Physik zusammen' },
  { icon: EventNoteRounded, text: 'Erstelle einen Lernplan für meine nächste Schularbeit' },
];

/**
 * Ascend AI chat tab — port of lib/features/ai/ai_screen.dart.
 *
 * Talks to the deployed Supabase Edge Function via `aiAsk`. Picks up any
 * pre-queued message from the nav store on first mount.
 */
export function Ai() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [thinking, setThinking] = useState(false);
  const [draft, setDraft] = useState('');
  const consumePending = useNavStore((s) => s.consumePendingAiMessage);
  const messagesRef = useRef<HTMLDivElement>(null);
  const pendingConsumedRef = useRef(false);
  const messagesRefSnapshot = useRef<ChatMessage[]>([]);

  // Keep a ref in sync so `send()` can read the latest state inside an effect.
  useEffect(() => {
    messagesRefSnapshot.current = messages;
  }, [messages]);

  // First-mount: consume any pre-queued message from the dashboard AI card.
  useEffect(() => {
    if (pendingConsumedRef.current) return;
    pendingConsumedRef.current = true;
    const pending = consumePending();
    if (pending && pending.trim().length > 0) {
      void send(pending);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [consumePending]);

  // Auto-scroll to bottom when messages or thinking change.
  useEffect(() => {
    const el = messagesRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, thinking]);

  async function send(text: string): Promise<void> {
    const trimmed = text.trim();
    if (trimmed.length === 0 || thinking) return;

    const userMsg: ChatMessage = { text: trimmed, fromUser: true };
    setMessages((m) => [...m, userMsg]);
    setDraft('');
    setThinking(true);

    try {
      const history: AiChatTurn[] = messagesRefSnapshot.current
        .slice(0, -1) // exclude the user message just added
        .map((m) => ({ role: m.fromUser ? 'user' : 'model', text: m.text }));
      const reply = await aiAsk(trimmed, history);
      setMessages((m) => [...m, { text: reply, fromUser: false }]);
    } catch (e) {
      const msg =
        e instanceof AiServiceException ? e.message : String(e);
      setMessages((m) => [...m, { text: `⚠️ ${msg}`, fromUser: false }]);
    } finally {
      setThinking(false);
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void send(draft);
  };

  return (
    <div className="h-full w-full flex flex-col" style={{ padding: '24px 24px 16px' }}>
      {/* Header */}
      <div className="flex items-center gap-2.5 shrink-0">
        <div
          className="flex items-center justify-center shrink-0"
          style={{
            width: 34,
            height: 34,
            backgroundColor: alpha(AI_PURPLE, 0.18),
            borderRadius: 11,
          }}
        >
          <AutoAwesomeRounded sx={{ fontSize: 18, color: AI_PURPLE }} />
        </div>
        <h1
          style={{
            fontSize: 34,
            fontWeight: 600,
            color: 'var(--ink-primary)',
            letterSpacing: '-0.5px',
          }}
        >
          Ascend AI
        </h1>
      </div>
      <div style={{ height: 20 }} />

      {/* Body */}
      <div className="flex-1 min-h-0 overflow-y-auto" ref={messagesRef}>
        {messages.length === 0 ? (
          <EmptyState onSuggestionTap={(s) => void send(s)} />
        ) : (
          <div className="flex flex-col">
            {messages.map((m, i) => (
              <MessageBubble key={i} message={m} />
            ))}
            {thinking && <ThinkingBubble />}
          </div>
        )}
      </div>

      <div style={{ height: 12 }} />

      {/* Input — Flutter: GlassCard 8px pad + 8px SizedBox = 16px inset, bodyLarge (16px). */}
      <form onSubmit={handleSubmit} className="shrink-0">
        <GlassCard elevation="secondary" padding={[8, 8]} radius={28}>
          <div className="flex items-center">
            <span style={{ width: 8 }} />
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Frag Ascend etwas..."
              className="flex-1 bg-transparent outline-none border-none"
              style={{
                fontSize: 16,
                color: 'var(--ink-primary)',
                padding: '15px 0',
              }}
            />
            <button
              type="submit"
              aria-label="Senden"
              className="flex items-center justify-center cursor-pointer shrink-0"
              style={{
                width: 36,
                height: 36,
                backgroundColor: AI_PURPLE,
                borderRadius: '9999px',
                border: 'none',
              }}
            >
              <ArrowUpwardRounded sx={{ fontSize: 18, color: '#FFFFFF' }} />
            </button>
          </div>
        </GlassCard>
      </form>
    </div>
  );
}

/* ----------------------------- Message bubble ----------------------------- */

function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.fromUser;
  const bubble = (
    <div style={{ maxWidth: 420 }} className="min-w-0">
      <GlassCard
        elevation="subtle"
        padding={[16, 12]}
        radius={28}
        className="inline-block"
      >
        <p style={{ fontSize: 16, color: 'var(--ink-primary)', margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
          {message.text}
        </p>
      </GlassCard>
    </div>
  );
  // Flutter: user → Row(mainAxisAlignment: end) = [bubble, 8, avatar].
  return (
    <div
      className="flex items-start"
      style={{ padding: '6px 0', justifyContent: isUser ? 'flex-end' : 'flex-start' }}
    >
      {isUser ? (
        <>
          {bubble}
          <span style={{ width: 8 }} />
          <Avatar isUser />
        </>
      ) : (
        <>
          <Avatar isUser />
          <span style={{ width: 8 }} />
          {bubble}
        </>
      )}
    </div>
  );
}

function Avatar({ isUser }: { isUser: boolean }) {
  const color = isUser ? '#8AB4FF' : AI_PURPLE;
  return (
    <div
      className="flex items-center justify-center shrink-0"
      style={{
        width: 30,
        height: 30,
        borderRadius: '9999px',
        backgroundColor: alpha(color, 0.16),
      }}
    >
      {isUser ? <PersonIcon /> : <AutoAwesomeRounded sx={{ fontSize: 15, color }} />}
    </div>
  );
}

function PersonIcon() {
  return <PersonRounded sx={{ fontSize: 15, color: '#8AB4FF' }} />;
}

/* ----------------------------- Thinking bubble ----------------------------- */

function ThinkingBubble() {
  return (
    <div className="flex items-start" style={{ padding: '6px 0' }}>
      <div
        className="flex items-center justify-center shrink-0"
        style={{
          width: 30,
          height: 30,
          borderRadius: '9999px',
          backgroundColor: alpha(AI_PURPLE, 0.16),
        }}
      >
        <AutoAwesomeRounded sx={{ fontSize: 15, color: AI_PURPLE }} />
      </div>
      <span style={{ width: 8 }} />
      <GlassCard elevation="subtle" padding={[16, 12]} radius={28} className="inline-block">
        <div className="flex items-center gap-2.5">
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
            style={{
              width: 14,
              height: 14,
              borderRadius: '9999px',
              border: `2px solid ${AI_PURPLE}`,
              borderTopColor: 'transparent',
              display: 'inline-block',
            }}
          />
          <span style={{ fontSize: 14, color: 'var(--ink-secondary)' }}>Analysiere…</span>
        </div>
      </GlassCard>
    </div>
  );
}

/* ----------------------------- Empty state ----------------------------- */

function EmptyState({ onSuggestionTap }: { onSuggestionTap: (s: string) => void }) {
  return (
    <div
      className="flex h-full items-center justify-center"
      style={{ maxWidth: 460, margin: '0 auto' }}
    >
      <div className="flex flex-col items-center w-full">
        <div
          className="flex items-center justify-center"
          style={{
            width: 56,
            height: 56,
            backgroundColor: alpha(AI_PURPLE, 0.16),
            borderRadius: 18,
          }}
        >
          <AutoAwesomeRounded sx={{ fontSize: 26, color: AI_PURPLE }} />
        </div>
        <div style={{ height: 16 }} />
        <h3
          className="text-center"
          style={{ fontSize: 16, fontWeight: 500, color: 'var(--ink-primary)', margin: 0 }}
        >
          Was möchtest du heute lernen?
        </h3>
        <div style={{ height: 6 }} />
        <p
          className="text-center"
          style={{ fontSize: 14, color: 'var(--ink-secondary)', margin: 0, lineHeight: 1.4 }}
        >
          Frag nach Erklärungen, Zusammenfassungen oder lass dir Karteikarten erstellen.
        </p>
        <div style={{ height: 22 }} />
        {/* Flutter pads each suggestion bottom:10 (incl. the last one). */}
        <div className="flex flex-col w-full">
          {SUGGESTIONS.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.text} style={{ paddingBottom: 10 }}>
                <GlassCard
                  elevation="subtle"
                  padding={[16, 12]}
                  radius={28}
                  onClick={() => onSuggestionTap(s.text)}
                >
                  <div className="flex items-center gap-3">
                    <Icon sx={{ fontSize: 18, color: AI_PURPLE }} />
                    <span className="flex-1" style={{ fontSize: 14, color: 'var(--ink-secondary)' }}>
                      {s.text}
                    </span>
                    <ArrowForwardRounded sx={{ fontSize: 16, color: alpha(AI_PURPLE, 0.5) }} />
                  </div>
                </GlassCard>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ----------------------------- helpers ----------------------------- */

function alpha(hex: string, a: number): string {
  const m = /^#?([0-9a-fA-F]{6})$/.exec(hex.trim());
  if (!m) return hex;
  const n = parseInt(m[1], 16);
  return `rgba(${(n >> 16) & 0xff},${(n >> 8) & 0xff},${n & 0xff},${a})`;
}
