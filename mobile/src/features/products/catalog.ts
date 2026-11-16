/**
 * Sample categories, item types and their specifications (frontend only).
 * Real lists come from the shared catalog; values here only show the screen states.
 */
export type ChoiceSpec = { kind: 'choice'; name: string; required: boolean; values: string[] };
export type NumberSpec = { kind: 'number'; name: string; required: boolean; unit: string };
export type Spec = ChoiceSpec | NumberSpec;

export type Category = { name: string; itemTypes: string[]; specs: Spec[] };

export const CATEGORIES: Category[] = [
  {
    name: 'Cement · Bag',
    itemTypes: ['Portland cement, Type 1', 'Masonry cement'],
    specs: [
      { kind: 'choice', name: 'Cement type', required: true, values: ['Type I', 'Type IP', 'Type II'] },
      { kind: 'number', name: 'Weight per bag', required: true, unit: 'kg' },
    ],
  },
  {
    name: 'Steel · Rebar',
    itemTypes: ['Deformed bar', 'Plain round bar'],
    specs: [
      { kind: 'number', name: 'Diameter', required: true, unit: 'mm' },
      { kind: 'choice', name: 'Grade', required: true, values: ['Grade 33', 'Grade 40', 'Grade 60'] },
    ],
  },
  {
    name: 'Tiles · Floor',
    itemTypes: ['Ceramic floor tile', 'Porcelain floor tile'],
    specs: [
      { kind: 'choice', name: 'Finish', required: true, values: ['Matte', 'Matte textured', 'Glossy', 'Satin'] },
      { kind: 'choice', name: 'Size', required: false, values: ['30 x 30 cm', '40 x 40 cm', '60 x 60 cm'] },
    ],
  },
];

/** Longest new value a supplier may add (sample limit; frame 2743:17004 rejects 57 characters). */
export const NEW_VALUE_MAX = 50;

export function categoryByName(name: string | null) {
  return CATEGORIES.find((c) => c.name === name) ?? null;
}
