/** Exam — mirrors lib/models/exam_model.dart. */
export interface Exam {
  id: string;
  subject: string;
  title: string;
  /** ISO 8601 string (matches SQLite `date TEXT`). */
  date: string;
  /** 0..1 (maps to SQLite REAL `preparation_progress`). */
  preparationProgress: number;
}

export function examToMap(e: Exam): Record<string, unknown> {
  return {
    id: e.id,
    subject: e.subject,
    title: e.title,
    date: e.date,
    preparation_progress: e.preparationProgress,
  };
}

export function examFromMap(row: Record<string, unknown>): Exam {
  return {
    id: String(row['id']),
    subject: String(row['subject']),
    title: String(row['title']),
    date: String(row['date']),
    preparationProgress: Number(row['preparation_progress'] ?? 0),
  };
}

/** Whole days between the exam date and now. */
export function examDaysLeft(dateISO: string, now = new Date()): number {
  const d = new Date(dateISO);
  // Strip time portion so user sees calendar days.
  const a = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  const b = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((a - b) / 86_400_000);
}
