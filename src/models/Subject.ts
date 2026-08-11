/** Subject — mirrors lib/models/subject_model.dart (id, name, color). */
export interface Subject {
  id: string;
  name: string;
  /** `#RRGGBB` as a string — persists to SQLite as int (`color.value`). */
  color: string;
}

export function subjectColorInt(s: Subject): number {
  return parseInt(s.color.replace('#', ''), 16);
}

export function subjectFromColorInt(value: number): string {
  return '#' + value.toString(16).padStart(6, '0');
}

export function subjectToMap(s: Subject): Record<string, unknown> {
  return { id: s.id, name: s.name, color: subjectColorInt(s) };
}

export function subjectFromMap(row: Record<string, unknown>): Subject {
  const color = row['color'];
  return {
    id: String(row['id']),
    name: String(row['name']),
    color:
      typeof color === 'number'
        ? subjectFromColorInt(color)
        : String(color ?? '#8AB4FF'),
  };
}
