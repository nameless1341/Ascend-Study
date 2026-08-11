/** TimetableEntry — mirrors lib/models/timetable_model.dart. */
export interface TimetableEntry {
  id: string;
  /** 1 = Monday … 7 = Sunday (matches Dart `DateTime.monday` etc.). */
  weekday: number;
  startHour: number;
  startMinute: number;
  endHour: number;
  endMinute: number;
  subject: string;
  room: string;
}

export function timeLabel(h: number, m: number): string {
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function entryTimeLabel(e: TimetableEntry): string {
  return `${timeLabel(e.startHour, e.startMinute)} - ${timeLabel(
    e.endHour,
    e.endMinute,
  )}`;
}

export function entryToMap(e: TimetableEntry): Record<string, unknown> {
  return {
    id: e.id,
    weekday: e.weekday,
    start_hour: e.startHour,
    start_minute: e.startMinute,
    end_hour: e.endHour,
    end_minute: e.endMinute,
    subject: e.subject,
    room: e.room,
  };
}

export function entryFromMap(row: Record<string, unknown>): TimetableEntry {
  return {
    id: String(row['id']),
    weekday: Number(row['weekday']),
    startHour: Number(row['start_hour']),
    startMinute: Number(row['start_minute']),
    endHour: Number(row['end_hour']),
    endMinute: Number(row['end_minute']),
    subject: String(row['subject']),
    room: String(row['room'] ?? ''),
  };
}
