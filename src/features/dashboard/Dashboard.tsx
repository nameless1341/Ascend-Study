import { motion } from 'framer-motion';
import {
  ChecklistRounded,
  EventNoteRounded,
  TimerRounded,
  LocalFireDepartmentRounded,
} from '@mui/icons-material';
import { GreetingHeader } from './widgets/GreetingHeader';
import { AiCard } from './widgets/AiCard';
import { ExamHeroCard } from './widgets/ExamHeroCard';
import { NextLessonCard } from './widgets/NextLessonCard';
import { WeeklyTimetableGrid } from './widgets/WeeklyTimetableGrid';
import { OpenSubjectsCard } from './widgets/OpenSubjectsCard';
import { GradientStatCard } from '../../components/GradientStatCard';
import { useUserStore } from '../../stores/userStore';
import {
  nextExam as selectNextExam,
  nextLessonToday as selectNextLesson,
  openTasks as selectOpenTasks,
  subjectColor as selectSubjectColor,
  tasksBySubject as selectTasksBySubject,
  useTaskStore,
} from '../../stores/taskStore';
import { useMinWidth } from '../../lib/hooks';

/**
 * Ascend Study home cockpit — port of
 * lib/features/dashboard/dashboard_screen.dart.
 *
 * Layout: header (auto height), then three rows. Row 1 = stat tiles +
 * Ascend AI banner. Row 2 = next exam hero + next lesson. Row 3 (fills
 * remaining vertical space) = weekly timetable grid + open subjects card.
 * No scroll container — sizes are fixed; row 3 uses flex-1 like the
 * Flutter Expanded wrapper.
 *
 * Flutter LayoutBuilder switches layout above 620px width. Same breakpoint
 * applied via useMinWidth(620).
 */
export function Dashboard() {
  const name = useUserStore((s) => s.profile.name);
  const store = useTaskStore();
  const openTasks = selectOpenTasks(store);
  const exams = store.exams;
  const nextExam = selectNextExam(store);
  const nextLesson = selectNextLesson(store);
  const nextExamColor = nextExam ? selectSubjectColor(store, nextExam.subject) : '#8AB4FF';
  const nextLessonColor = nextLesson
    ? selectSubjectColor(store, nextLesson.subject, '#8AB4FF')
    : '#8AB4FF';

  const isWide = useMinWidth(620);

  return (
    <div className="h-full w-full overflow-hidden">
      <div
        className="flex flex-col h-full"
        style={{ padding: 20 }}
      >
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
          <GreetingHeader name={name} />
        </motion.div>
        <div style={{ height: 16 }} />

        {/* Row 1 — stats + AI banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.06 }}
          style={{ flexShrink: 0 }}
        >
          <RowOne
            openTaskCount={openTasks.length}
            examCount={exams.length}
            isWide={isWide}
          />
        </motion.div>

        <div style={{ height: 10 }} />

        {/* Row 2 — exam hero + next lesson */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.12 }}
          style={{ flexShrink: 0 }}
        >
          <RowTwo
            nextExam={nextExam}
            nextLesson={nextLesson}
            nextExamColor={nextExamColor}
            nextLessonColor={nextLessonColor}
            isWide={isWide}
          />
        </motion.div>

        <div style={{ height: 10 }} />

        {/* Row 3 — fills remaining vertical space */}
        <div className="flex-1 min-h-0">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.18 }}
            className="h-full w-full"
          >
            <RowThree isWide={isWide} />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------- Row 1 ----------------------------- */

function RowOne({
  openTaskCount,
  examCount,
  isWide,
}: {
  openTaskCount: number;
  examCount: number;
  isWide: boolean;
}) {
  const STAT_H = 128;
  const AI_H = 60;
  const GAP = 10;

  if (isWide) {
    return (
      <div style={{ height: STAT_H + GAP + AI_H }}>
        <div className="flex" style={{ height: STAT_H, gap: GAP }}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex-1">
              {tileAt(i, openTaskCount, examCount)}
            </div>
          ))}
        </div>
        <div style={{ height: GAP }} />
        <div style={{ height: AI_H, width: '100%' }}>
          <AiCard />
        </div>
      </div>
    );
  }
  // Narrow — 2x2 grid
  return (
    <div style={{ height: STAT_H * 2 + GAP + GAP + AI_H }}>
      <div className="flex" style={{ height: STAT_H, gap: GAP }}>
        <div className="flex-1">{tileAt(0, openTaskCount, examCount)}</div>
        <div className="flex-1">{tileAt(1, openTaskCount, examCount)}</div>
      </div>
      <div style={{ height: GAP }} />
      <div className="flex" style={{ height: STAT_H, gap: GAP }}>
        <div className="flex-1">{tileAt(2, openTaskCount, examCount)}</div>
        <div className="flex-1">{tileAt(3, openTaskCount, examCount)}</div>
      </div>
      <div style={{ height: GAP }} />
      <div style={{ height: AI_H, width: '100%' }}>
        <AiCard />
      </div>
    </div>
  );
}

// Helper to render one stat tile by index (avoids argument plumbing).
function tileAt(i: number, openTaskCount: number, examCount: number) {
  switch (i) {
    case 0:
      return (
        <GradientStatCard
          color="#8AB4FF"
          icon={ChecklistRounded}
          value={`${openTaskCount}`}
          label="Aufgaben offen"
          trend={openTaskCount === 0 ? 'Erledigt' : undefined}
        />
      );
    case 1:
      return (
        <GradientStatCard
          color="#C6A7FF"
          icon={EventNoteRounded}
          value={`${examCount}`}
          label="Tests bevorstehend"
        />
      );
    case 2:
      return (
        <GradientStatCard
          color="#9BE7C4"
          icon={TimerRounded}
          value="1.5h"
          label="Lernzeit heute"
          trend="+20%"
        />
      );
    case 3:
      return (
        <GradientStatCard
          color="#FFD89B"
          icon={LocalFireDepartmentRounded}
          value="5 Tage"
          label="Lernserie"
          trend="🔥"
        />
      );
    default:
      return null;
  }
}

/* ----------------------------- Row 2 ----------------------------- */

function RowTwo({
  nextExam,
  nextLesson,
  nextExamColor,
  nextLessonColor,
  isWide,
}: {
  nextExam: ReturnType<typeof selectNextExam>;
  nextLesson: ReturnType<typeof selectNextLesson>;
  nextExamColor: string;
  nextLessonColor: string;
  isWide: boolean;
}) {
  const ROW_H = 118;
  const GAP = 10;
  const items: React.ReactNode[] = [];
  if (nextExam) {
    items.push(
      <ExamHeroCard key="exam" exam={nextExam} accentColor={nextExamColor} />,
    );
  }
  items.push(<NextLessonCard key="lesson" entry={nextLesson} accentColor={nextLessonColor} />);

  if (isWide) {
    return (
      <div className="flex items-stretch" style={{ height: ROW_H, gap: GAP }}>
        {nextExam && <div className="flex-3" style={{ flex: 3 }}>{items[0]}</div>}
        <div className="flex-2" style={{ flex: 2 }}>{items[items.length - 1]}</div>
      </div>
    );
  }
  return (
    <div
      className="flex flex-col"
      style={{ height: items.length * ROW_H + GAP }}
    >
      {items.map((item, i) => (
        <div
          key={i}
          className={i > 0 ? 'flex-1' : 'flex-1'}
          style={{ marginTop: i > 0 ? GAP : 0 }}
        >
          {item}
        </div>
      ))}
    </div>
  );
}

/* ----------------------------- Row 3 ----------------------------- */

function RowThree({ isWide }: { isWide: boolean }) {
  const store = useTaskStore();
  const subjectColorFn = (s: string) => selectSubjectColor(store, s);

  const grid = (
    <WeeklyTimetableGrid entries={store.timetable} subjectColor={subjectColorFn} />
  );
  const openSubjects = (
    <OpenSubjectsCard subjects={store.subjects} allTasksBySubject={selectTasksBySubject(store)} />
  );

  const GAP = 10;
  if (isWide) {
    return (
      <div className="flex items-stretch h-full" style={{ gap: GAP }}>
        <div style={{ flex: 3 }} className="min-w-0">{grid}</div>
        <div style={{ flex: 2 }} className="min-w-0">{openSubjects}</div>
      </div>
    );
  }
  return (
    <div className="flex flex-col h-full" style={{ gap: GAP }}>
      <div style={{ flex: 3 }} className="min-h-0">{grid}</div>
      <div style={{ flex: 2 }} className="min-h-0">{openSubjects}</div>
    </div>
  );
}
