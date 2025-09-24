import TimeTable from './components/TimeTable';
import type { Event, EventGroup } from './types';
import { LOCALIZED_WEEKDAYS, getWeekdays } from './utils/constants';
import type { LocaleKey } from './utils/constants';

export type { Event, EventGroup, LocaleKey };
export { LOCALIZED_WEEKDAYS, getWeekdays };

export default TimeTable;
