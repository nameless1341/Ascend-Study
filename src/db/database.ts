import Dexie, { type Table } from 'dexie';
import type { Exam } from '../models/Exam';
import type { Subject } from '../models/Subject';
import type { Task } from '../models/Task';
import type { TimetableEntry } from '../models/TimetableEntry';

/**
 * IndexedDB-backed persistence layer — port of
 * lib/services/local_database.dart (which uses `sqflite`).
 *
 * Same 4 tables, same primary keys, same row maps so seed data is
 * directly portable from the Flutter seed function.
 */
class AscendDatabase extends Dexie {
  subjects!: Table<Subject, string>;
  tasks!: Table<Task, string>;
  exams!: Table<Exam, string>;
  timetable!: Table<TimetableEntry, string>;

  constructor() {
    super('ascend_study');
    this.version(1).stores({
      subjects: 'id, name, color',
      tasks: 'id, title, subject, dueDate, completed, priority',
      exams: 'id, subject, title, date, preparationProgress',
      timetable:
        'id, weekday, startHour, startMinute, endHour, endMinute, subject, room',
    });
  }

  async getSubjects(): Promise<Subject[]> {
    return await this.subjects.toArray();
  }

  async upsertSubject(s: Subject): Promise<void> {
    await this.subjects.put(s);
  }

  async updateSubjectColor(id: string, colorHex: string): Promise<void> {
    await this.subjects.update(id, { color: colorHex });
  }

  async getTasks(): Promise<Task[]> {
    return await this.tasks.toArray();
  }

  async upsertTask(t: Task): Promise<void> {
    await this.tasks.put(t);
  }

  async updateTaskCompleted(id: string, completed: boolean): Promise<void> {
    await this.tasks.update(id, { completed });
  }

  async getExams(): Promise<Exam[]> {
    return await this.exams.toArray();
  }

  async upsertExam(e: Exam): Promise<void> {
    await this.exams.put(e);
  }

  async getTimetableEntries(): Promise<TimetableEntry[]> {
    return await this.timetable.toArray();
  }

  async upsertTimetableEntry(e: TimetableEntry): Promise<void> {
    await this.timetable.put(e);
  }

  /** True when the subjects table is non-empty (seeds only once). */
  async hasAnyData(): Promise<boolean> {
    return (await this.subjects.count()) > 0;
  }
}

export const db = new AscendDatabase();
