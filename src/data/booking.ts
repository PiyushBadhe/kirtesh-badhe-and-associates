export interface BookingConfig {
  readonly workingDays: readonly number[];
  readonly slots: readonly string[];
  readonly daysAhead: number;
  readonly durationMinutes: number;
  readonly timeZoneLabel: string;
}

/**
 * TODO_CONTENT: working days, hours and slot length are placeholders, not from the source document.
 * Confirm them with the client, then keep backend/Code.gs (WORKING_DAYS, SLOTS) identical.
 * workingDays: 0 = Sunday ... 6 = Saturday. slots: 24-hour "HH:MM" start times.
 */
export const bookingConfig: BookingConfig = {
  workingDays: [1, 2, 3, 4, 5],
  slots: ['10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'],
  daysAhead: 60,
  durationMinutes: 60,
  timeZoneLabel: 'India Standard Time (IST)',
};
