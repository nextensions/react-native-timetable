export const TIMETABLE_CONSTANTS = Object.freeze({
  startHour: 7,
  endHour: 20,
  timeTicksWidth: 52,
  numOfDays: 7,
  numOfDaysPerPage: 5,
});

export const THEME = {
  primary: 'rgba(21,101,192,1)',
  accent: 'rgba(249, 169, 83, 1)',
  background: 'rgba(255,255,255,1)',
  text: 'rgba(12,12,12,1)',
};

export const EVENT_COLORS = [
  '#007AFF', // Blue
  '#34C759', // Green
  '#FF9500', // Orange
  '#FF3B30', // Red
  '#AF52DE', // Purple
  '#FF2D92', // Pink
  '#5AC8FA', // Light Blue
  '#FFCC00', // Yellow
  '#FF6B6B', // Coral
  '#4ECDC4', // Teal
  '#45B7D1', // Sky Blue
  '#96CEB4', // Mint Green
  '#FFEAA7', // Light Yellow
  '#DDA0DD', // Plum
  '#98D8C8', // Seafoam
  '#F7DC6F', // Light Gold
  '#BB8FCE', // Lavender
  '#85C1E9', // Powder Blue
  '#F8C471', // Peach
  '#82E0AA', // Light Green
  '#ff8a65', // Orange
  '#f06292', // Pink
  '#ba68c8', // Purple
  '#64b5f6', // Light Blue
  '#4db6ac', // Teal
  '#4dd0e1', // Light Blue
  '#7986cb', // Light Blue
  '#81c784', // Light Green
  '#90a4ae', // Gray
  '#9575cd', // Purple
];

export const LOCALIZED_WEEKDAYS = {
  'th': ['จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.', 'อา.'],
  'en': ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  'en-full': [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
  ],
  'th-full': [
    'จันทร์',
    'อังคาร',
    'พุธ',
    'พฤหัสบดี',
    'ศุกร์',
    'เสาร์',
    'อาทิตย์',
  ],
};

export type LocaleKey = keyof typeof LOCALIZED_WEEKDAYS;

export const DEFAULT_LOCALE: LocaleKey = 'th';

export const getWeekdays = (locale: LocaleKey = DEFAULT_LOCALE) => {
  return LOCALIZED_WEEKDAYS[locale] || LOCALIZED_WEEKDAYS[DEFAULT_LOCALE];
};

// Backward compatibility
export const WEEKDAYS = LOCALIZED_WEEKDAYS.th;
