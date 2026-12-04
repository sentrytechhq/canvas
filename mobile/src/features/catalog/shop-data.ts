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
/** Groups use exact catalog categories, filtered against available products. */
export const SHOP_CATEGORY_GROUPS = [
  {name: 'Doors & hardware', icon: 'doors', categories: ['Hybrid Doors', 'Laminated Doors', 'PVC Doors', 'Steel and Exit Doors', 'Wooden Doors', 'Locks and Handles', 'Door Closers and Springs', 'Door Signs and Plates', 'Door Stops and Guards', 'Door Viewers']},
  {name: 'Paints & wall preparation', icon: 'paints', categories: ['Paints and Coatings', 'Wall Preparation']},
  {name: 'Boards & panels', icon: 'lumber', categories: ['Boards and Panels']},
  {name: 'Tiles & flooring', icon: 'tiles', categories: ['Tile Adhesives', 'Tile Grout', 'Floor Adhesives', 'Floor Finishing']},
  {name: 'Sealants & waterproofing', icon: 'plumbing', categories: ['Sealants and Firestopping', 'Waterproofing and Sealing']},
  {name: 'Cement & masonry', icon: 'cement', categories: ['Cement and Concrete', 'Mortar and Plaster Additives', 'Sand and Aggregates', 'Concrete Formwork']},
  {name: 'Safety equipment', icon: 'safety', categories: ['Safety Equipment']},
  {name: 'Steel reinforcement', icon: 'steel', categories: ['Steel Reinforcement']},
  {name: 'Windows', icon: 'doors', categories: ['Windows']},
  {name: 'Furnishings & hygiene', icon: 'other', categories: ['Furnishings', 'Hygiene Equipment']},
] as const;

export function availableCategoryGroups(available: readonly string[]) {
  const groups = SHOP_CATEGORY_GROUPS.map(group => ({...group, categories: group.categories.filter(category => available.includes(category)) as string[]}))
    .filter(group => group.categories.length > 0);
  const grouped = new Set<string>(SHOP_CATEGORY_GROUPS.flatMap(group => [...group.categories]));
  return [...groups, ...available.filter(category => !grouped.has(category)).map(name => ({name, icon: 'other' as const, categories: [name]}))];
}
