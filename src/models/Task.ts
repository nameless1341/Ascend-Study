export type TaskPriority = 'low' | 'normal' | 'high';

/** Task — mirrors lib/models/task_model.dart. */
export interface Task {
  id: string;
  title: string;
  subject: string;
  /** ISO 8601 string (matches SQLite `due_date TEXT`). */
  dueDate: string;
  completed: boolean;
  priority: TaskPriority;
}

export function taskPriorityFromName(name: string): TaskPriority {
  return name === 'low' || name === 'high' ? name : 'normal';
}

export function taskToMap(t: Task): Record<string, unknown> {
  return {
    id: t.id,
    title: t.title,
    subject: t.subject,
    due_date: t.dueDate,
    completed: t.completed ? 1 : 0,
    priority: t.priority,
  };
}

export function taskFromMap(row: Record<string, unknown>): Task {
  const due = row['due_date'];
  return {
    id: String(row['id']),
    title: String(row['title']),
    subject: String(row['subject']),
    dueDate: typeof due === 'string' ? due : String(due ?? ''),
    completed: Number(row['completed'] ?? 0) === 1,
    priority: taskPriorityFromName(String(row['priority'] ?? 'normal')),
  };
}
