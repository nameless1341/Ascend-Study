import { ChecklistRounded, CheckRounded } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { GlassCard } from '../../components/GlassCard';
import {
  subjectColor as selectSubjectColor,
  useTaskStore,
} from '../../stores/taskStore';
import type { Task } from '../../models/Task';

const EASE_OUT_BACK: [number, number, number, number] = [0.34, 1.56, 0.64, 1];

/**
 * Aufgaben tab — port of lib/features/tasks/tasks_screen.dart.
 *
 * Sorted-by-dueDate list of all tasks (open + completed). Each row is
 * a GlassCard(subtle) with a 4×34 subject-color accent bar, an animated
 * circular checkbox, and a title whose strike-through + colour animate on
 * completion. Tapping the row or checkbox toggles completion.
 */
export function Tasks() {
  const store = useTaskStore();
  const toggleTask = useTaskStore((s) => s.toggleTask);
  const tasks = [...store.tasks].sort(
    (a, b) => +new Date(a.dueDate) - +new Date(b.dueDate),
  );

  const subjectColor = (s: string) => selectSubjectColor(store, s, '#8AB4FF');

  return (
    <div className="h-full w-full flex flex-col" style={{ padding: 24 }}>
      <div className="flex items-center gap-2.5 shrink-0">
        <ChecklistRounded sx={{ fontSize: 24, color: '#8AB4FF' }} />
        <h1
          style={{
            fontSize: 34,
            fontWeight: 600,
            color: 'var(--ink-primary)',
            letterSpacing: '-0.5px',
            margin: 0,
          }}
        >
          Aufgaben
        </h1>
      </div>
      <div style={{ height: 20 }} />
      <div className="flex-1 min-h-0 overflow-y-auto">
        <div className="flex flex-col gap-2.5">
          {tasks.map((task) => (
            <TaskRow
              key={task.id}
              task={task}
              color={subjectColor(task.subject)}
              onToggle={() => toggleTask(task.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function TaskRow({
  task,
  color,
  onToggle,
}: {
  task: Task;
  color: string;
  onToggle: () => void;
}) {
  const dateLabel = formatGermanDate(new Date(task.dueDate));

  return (
    <GlassCard
      elevation="subtle"
      padding={[16, 10]}
      radius={28}
      onClick={onToggle}
    >
      <div className="flex items-center">
        <div
          className="shrink-0"
          style={{
            width: 4,
            height: 34,
            backgroundColor: color,
            borderRadius: 2,
          }}
        />
        <span style={{ width: 12 }} />
        <AnimatedCheck checked={task.completed} color={color} onTap={onToggle} />
        <span style={{ width: 8 }} />
        <div className="flex-1 min-w-0 flex flex-col">
          <motion.span
            animate={{
              textDecoration: task.completed ? 'line-through' : 'none',
              color: task.completed ? 'var(--ink-secondary)' : 'var(--ink-primary)',
            }}
            transition={{ duration: 0.2 }}
            className="block truncate"
            style={{ fontSize: 16 }}
          >
            {task.title}
          </motion.span>
          <span
            className="block truncate"
            style={{ fontSize: 12, fontWeight: 500, color }}
          >
            {task.subject} • {dateLabel}
          </span>
        </div>
      </div>
    </GlassCard>
  );
}

function AnimatedCheck({
  checked,
  color,
  onTap,
}: {
  checked: boolean;
  color: string;
  onTap: () => void;
}) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onTap();
      }}
      aria-pressed={checked}
      className="cursor-pointer"
      style={{
        width: 24,
        height: 24,
        background: 'transparent',
        border: 'none',
        padding: 0,
      }}
    >
      <motion.div
        animate={{ scale: checked ? 1.08 : 1 }}
        transition={{ duration: 0.18, ease: EASE_OUT_BACK }}
        style={{
          width: 24,
          height: 24,
          borderRadius: '9999px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: checked ? color : 'transparent',
          border: `2px solid ${checked ? color : 'rgba(255,255,255,0.5)'}`,
        }}
      >
        {checked && <CheckRounded sx={{ fontSize: 16, color: '#FFFFFF' }} />}
      </motion.div>
    </button>
  );
}

/** "EEE, d. MMM" in German — intl.DateFormat('EEE, d. MMM', 'de_DE') (CLDR 42). */
function formatGermanDate(d: Date): string {
  const weekdays = ['So.', 'Mo.', 'Di.', 'Mi.', 'Do.', 'Fr.', 'Sa.'];
  const months = [
    'Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni',
    'Juli', 'Aug.', 'Sept.', 'Okt.', 'Nov.', 'Dez.',
  ];
  return `${weekdays[d.getDay()]}, ${d.getDate()}. ${months[d.getMonth()]}`;
}
