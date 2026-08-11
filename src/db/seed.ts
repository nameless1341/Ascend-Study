import { db } from './database';
import type { Exam } from '../models/Exam';
import type { Subject } from '../models/Subject';
import type { Task } from '../models/Task';
import type { TimetableEntry } from '../models/TimetableEntry';

/**
 * Seed the IndexedDB with the same sample data the Flutter app uses
 * (lib/providers/task_provider.dart → _seedDatabase). Runs once on
 * first launch when subjects.count() === 0.
 */
export async function seedDatabase(): Promise<void> {
  const subjects: Subject[] = [
    { id: 'math', name: 'Mathematik', color: '#8AB4FF' },
    { id: 'de', name: 'Deutsch', color: '#FFD89B' },
    { id: 'phys', name: 'Physik', color: '#C6A7FF' },
    { id: 'bio', name: 'Biologie', color: '#9BE7C4' },
    { id: 'en', name: 'Englisch', color: '#FF9B9B' },
  ];

  const now = new Date();
  const addDays = (d: Date, n: number): string => {
    const x = new Date(d);
    x.setDate(x.getDate() + n);
    return x.toISOString();
  };

  const tasks: Task[] = [
    {
      id: 't1',
      title: 'Mathematik Übungen 4-6',
      subject: 'Mathematik',
      dueDate: addDays(now, 1),
      completed: false,
      priority: 'normal',
    },
    {
      id: 't2',
      title: 'Englisch Essay fertigstellen',
      subject: 'Englisch',
      dueDate: addDays(now, 3),
      completed: false,
      priority: 'normal',
    },
    {
      id: 't3',
      title: 'Physik Arbeitsblatt',
      subject: 'Physik',
      dueDate: addDays(now, 5),
      completed: false,
      priority: 'normal',
    },
    {
      id: 't4',
      title: 'Biologie Karteikarten wiederholen',
      subject: 'Biologie',
      dueDate: addDays(now, 2),
      completed: false,
      priority: 'normal',
    },
  ];

  const exams: Exam[] = [
    {
      id: 'e1',
      subject: 'Mathematik',
      title: 'Mathematik Schularbeit',
      date: addDays(now, 12),
      preparationProgress: 0.7,
    },
    {
      id: 'e2',
      subject: 'Englisch',
      title: 'Englisch Test',
      date: addDays(now, 20),
      preparationProgress: 0.3,
    },
  ];

  let idCounter = 0;
  const tt = (
    weekday: number,
    startHour: number,
    startMinute: number,
    endHour: number,
    endMinute: number,
    subject: string,
    room: string,
  ): TimetableEntry => ({
    id: `tt${idCounter++}`,
    weekday,
    startHour,
    startMinute,
    endHour,
    endMinute,
    subject,
    room,
  });

  const timetable: TimetableEntry[] = [
    // Montag = 1
    tt(1, 8, 0, 8, 50, 'Mathematik', '204'),
    tt(1, 9, 0, 9, 50, 'Deutsch', '102'),
    tt(1, 11, 0, 11, 50, 'Physik', 'Labor'),
    // Dienstag = 2
    tt(2, 8, 0, 8, 50, 'Englisch', '108'),
    tt(2, 9, 0, 9, 50, 'Biologie', '201'),
    tt(2, 10, 0, 10, 50, 'Mathematik', '204'),
    tt(2, 12, 0, 12, 50, 'Deutsch', '102'),
    // Mittwoch = 3
    tt(3, 8, 0, 8, 50, 'Physik', 'Labor'),
    tt(3, 9, 0, 9, 50, 'Mathematik', '204'),
    // Donnerstag = 4
    tt(4, 8, 0, 8, 50, 'Englisch', '108'),
    tt(4, 9, 0, 9, 50, 'Deutsch', '102'),
    tt(4, 10, 0, 10, 50, 'Biologie', '201'),
    tt(4, 11, 0, 11, 50, 'Mathematik', '204'),
    // Freitag = 5
    tt(5, 8, 0, 8, 50, 'Biologie', '201'),
    tt(5, 9, 0, 9, 50, 'Physik', 'Labor'),
  ];

  await db.transaction(
    'rw',
    db.subjects,
    db.tasks,
    db.exams,
    db.timetable,
    async () => {
      await db.subjects.bulkPut(subjects);
      await db.tasks.bulkPut(tasks);
      await db.exams.bulkPut(exams);
      await db.timetable.bulkPut(timetable);
    },
  );
}
