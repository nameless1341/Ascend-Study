import { create } from 'zustand';
import { db } from '../db/database';
import { seedDatabase } from '../db/seed';
import { examDaysLeft, type Exam } from '../models/Exam';
import type { Subject } from '../models/Subject';
import type { Task } from '../models/Task';
import { entryTimeLabel, type TimetableEntry } from '../models/TimetableEntry';

/** Per-subject rollup used by OpenSubjectsCard and Analytics. */
export interface SubjectStat {
  total: number;
  open: number;
}

interface TaskStore {
  isLoading: boolean;
  tasks: Task[];
  exams: Exam[];
  timetable: TimetableEntry[];
  subjects: Subject[];
  init: () => Promise<void>;
  toggleTask: (id: string) => Promise<void>;
  addTask: (t: Task) => Promise<void>;
  updateSubjectColor: (id: string, color: string) => Promise<void>;
}

export const useTaskStore = create<TaskStore>((set, get) => ({
  isLoading: true,
  tasks: [],
  exams: [],
  timetable: [],
  subjects: [],

  init: async () => {
    if (!(await db.hasAnyData())) {
      await seedDatabase();
    }
    const [subjects, tasks, exams, timetable] = await Promise.all([
      db.getSubjects(),
      db.getTasks(),
      db.getExams(),
      db.getTimetableEntries(),
    ]);
    set({ subjects, tasks, exams, timetable, isLoading: false });
  },

  toggleTask: async (id) => {
    const t = get().tasks.find((x) => x.id === id);
    if (!t) return;
    const completed = !t.completed;
    set((s) => ({
      tasks: s.tasks.map((x) => (x.id === id ? { ...x, completed } : x)),
    }));
    await db.updateTaskCompleted(id, completed);
  },

  addTask: async (t) => {
    set((s) => ({ tasks: [...s.tasks, t] }));
    await db.upsertTask(t);
  },

  updateSubjectColor: async (id, color) => {
    set((s) => ({
      subjects: s.subjects.map((x) => (x.id === id ? { ...x, color } : x)),
    }));
    await db.updateSubjectColor(id, color);
  },
}));

/* ---------------- Derived selectors (mirrors getter behaviour) ---------------- */

export function openTasks(s: TaskStore): Task[] {
  return s.tasks.filter((t) => !t.completed);
}

export function nextExam(s: TaskStore): Exam | null {
  const upcoming = s.exams
    .filter((e) => examDaysLeft(e.date) >= 0)
    .sort((a, b) => +new Date(a.date) - +new Date(b.date));
  return upcoming[0] ?? null;
}

export function nextLessonToday(s: TaskStore): TimetableEntry | null {
  // JS getDay(): 0=Sun..6=Sat → remap to Dart's weekday: 1=Mon..7=Sun
  const now = new Date();
  const dartWeekday = now.getDay() === 0 ? 7 : now.getDay();
  const minutes = now.getHours() * 60 + now.getMinutes();

  const today = s.timetable
    .filter((e) => e.weekday === dartWeekday)
    .sort(
      (a, b) =>
        a.startHour * 60 + a.startMinute - (b.startHour * 60 + b.startMinute),
    );

  // First lesson whose start minute >= now (fall back to first if all past).
  const next = today.find(
    (e) => e.startHour * 60 + e.startMinute >= minutes,
  );
  return next ?? today[0] ?? null;
}

/** Resolve an `#RRGGBB` colour for a subject name. Mirrors TaskProvider.subjectColor. */
export function subjectColor(s: TaskStore, name: string, fallback = '#8AB4FF'): string {
  const match = s.subjects.find((x) => x.name === name);
  return match?.color ?? fallback;
}

/** Per-subject task rollup: { total, open }. */
export function tasksBySubject(s: TaskStore): Record<string, SubjectStat> {
  const out: Record<string, SubjectStat> = {};
  for (const t of s.tasks) {
    const stat = (out[t.subject] ??= { total: 0, open: 0 });
    stat.total += 1;
    if (!t.completed) stat.open += 1;
  }
  return out;
}

/** Formatted "HH:MM - HH:MM" time label for a single timetable entry. */
export function lessonTimeLabel(e: TimetableEntry): string {
  return entryTimeLabel(e);
}
