export type StoreHour = {day_of_week: string; is_closed: boolean; opening_time: string | null; closing_time: string | null};
const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
const DAY_NAMES: Record<string, string> = {mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri', sat: 'Sat', sun: 'Sun'};
export function storeHours(hours?: StoreHour[]) {
  if (!hours?.length) return 'Hours not provided';
  const time = (value: string | null) => {
    if (!value) return 'Not provided';
    const [h, m] = value.split(':').map(Number);
    if (!Number.isInteger(h) || h < 0 || h > 23 || !Number.isInteger(m) || m < 0 || m > 59) return 'Not provided';
    return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
  };
  return [...hours].sort((a,b) => DAYS.indexOf(a.day_of_week) - DAYS.indexOf(b.day_of_week))
    .map(day => `${DAY_NAMES[day.day_of_week] ?? 'Day not provided'}: ${day.is_closed ? 'Closed' : time(day.opening_time) + '–' + time(day.closing_time)}`).join('\n');
}
/** Display tile labels map to exact catalog names, never prefix guesses. */
const TILE_CATEGORIES: Record<string, string> = {
 Cement: 'Cement and Concrete', Steel: 'Steel Reinforcement', Lumber: 'Lumber and Wood', Roofing: 'Roofing',
 Plumbing: 'Plumbing', Electrical: 'Electrical', Paints: 'Paints and Coatings', Tiles: 'Tiles and Flooring',
 'Doors & hardware': 'Hardware and Fasteners', Tools: 'Tools and Equipment', Safety: 'Safety Equipment', Other: 'Other',
};
export function categoryForTile(label: string) { return TILE_CATEGORIES[label] ?? label; }
