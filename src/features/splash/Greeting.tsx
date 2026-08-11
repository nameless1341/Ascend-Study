import { useEffect } from 'react';
import type { ComponentType } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChecklistRounded, EventNoteRounded } from '@mui/icons-material';
import type { SvgIconProps } from '@mui/material/SvgIcon';
import { AppBackground } from '../../components/AppBackground';
import { useUserStore } from '../../stores/userStore';
import {
  openTasks as selectOpenTasks,
  nextExam as selectNextExam,
  useTaskStore,
} from '../../stores/taskStore';
import { examDaysLeft } from '../../models/Exam';

/**
 * Time-of-day greeting screen — port of
 * lib/features/splash/greeting_screen.dart.
 *
 * Headline = `headlineLarge` (34px w600, letterSpacing -0.5), subtitle =
 * `bodyLarge` (16px), then up to two brief lines (18px icon + 14px text).
 * Delays: 0ms / 150ms / 300ms / 420ms (flutter_animate parity). The whole
 * screen fades in over 500ms (Flutter's splash→greeting PageRouteBuilder),
 * then auto-advances to `/app` after 1600ms.
 */
export function Greeting() {
  const navigate = useNavigate();
  const name = useUserStore((s) => s.profile.name);
  const store = useTaskStore();
  const openTasks = selectOpenTasks(store).length;
  const exam = selectNextExam(store);
  useEffect(() => {
    const t = setTimeout(() => navigate('/app'), 1600);
    return () => clearTimeout(t);
  }, [navigate]);

  const greetingWord = (() => {
    const h = new Date().getHours();
    if (h < 11) return 'Guten Morgen';
    if (h < 18) return 'Guten Tag';
    return 'Guten Abend';
  })();

  const easeOut = [0, 0, 0.58, 1] as const;

  return (
    <AppBackground>
      <div className="animate-route-fade flex h-dvh w-full items-center justify-center">
        <div className="flex flex-col items-start" style={{ padding: 32, maxWidth: 640 }}>
          <motion.h1
            initial={{ opacity: 0, y: '15%' }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: easeOut }}
            style={{
              fontSize: 34,
              fontWeight: 600,
              color: 'var(--ink-primary)',
              letterSpacing: '-0.5px',
              margin: 0,
            }}
          >
            {greetingWord}, {name}
          </motion.h1>
          <div style={{ height: 10 }} />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            style={{ fontSize: 16, color: 'var(--ink-primary)', margin: 0 }}
          >
            Hier ist dein Lernüberblick für heute.
          </motion.p>
          <div style={{ height: 24 }} />
          <motion.div
            initial={{ opacity: 0, x: '-10%' }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: easeOut }}
          >
            <BriefLine icon={ChecklistRounded} text={`${openTasks} Aufgaben offen`} />
          </motion.div>
          {exam && (
            <motion.div
              initial={{ opacity: 0, x: '-10%' }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.42, ease: easeOut }}
            >
              <BriefLine
                icon={EventNoteRounded}
                text={`${exam.title} in ${examDaysLeft(exam.date)} Tagen`}
              />
            </motion.div>
          )}
        </div>
      </div>
    </AppBackground>
  );
}

function BriefLine({
  icon: Icon,
  text,
}: {
  icon: ComponentType<SvgIconProps>;
  text: string;
}) {
  return (
    <div className="flex items-center" style={{ paddingBottom: 8 }}>
      <Icon sx={{ fontSize: 18, color: '#8AB4FF' }} />
      <span style={{ width: 8 }} />
      <span style={{ fontSize: 14, color: 'var(--ink-secondary)' }}>{text}</span>
    </div>
  );
}
