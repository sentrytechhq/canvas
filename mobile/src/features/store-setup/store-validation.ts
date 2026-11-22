export type RequiredStoreFields = {storeName: string; province: string; cityMunicipality: string; barangay: string; street: string; contactNumber: string};
export function normalizeStoreMobile(value: string) {
  const number = value.trim().replace(/[ -]/g, '');
  return /^9\d{9}$/.test(number) ? '+63' + number : number;
}
export function storeErrors(fields: RequiredStoreFields): Partial<Record<keyof RequiredStoreFields, string>> {
  const errors: Partial<Record<keyof RequiredStoreFields, string>> = {};
  if (fields.storeName.trim().length < 3 || fields.storeName.trim().length > 80) errors.storeName = 'Enter a store name with 3–80 characters.';
  for (const [field, label, max] of [['province','province or region',100],['cityMunicipality','city or municipality',100],['barangay','barangay',100],['street','street and number',255]] as const) {
    if (!fields[field].trim()) errors[field] = `Enter your ${label}.`;
    else if (fields[field].trim().length > max) errors[field] = `Use no more than ${max} characters.`;
  }
  if (!/^(?:\+639\d{9}|09\d{9})$/.test(normalizeStoreMobile(fields.contactNumber))) errors.contactNumber = 'Enter 10 digits starting with 9 after +63, or a complete 09 / +639 mobile number.';
  return errors;
}
export function zoneErrors(draft: {name: string; cities: string; fee: string}) {
  const areas = draft.cities.split(',').map(value => value.trim()).filter(Boolean);
  return {
    name: draft.name.trim().length < 2 || draft.name.trim().length > 50 ? 'Enter a zone name with 2–50 characters.' : undefined,
    cities: !areas.length ? 'Enter at least one city or municipality.' : areas.length > 200 ? 'Use no more than 200 service areas.' : areas.some(value => value.length > 100) ? 'Use no more than 100 characters per city or municipality.' : new Set(areas).size !== areas.length ? 'List each city or municipality only once.' : undefined,
    fee: !/^\d{1,14}(\.\d{1,2})?$/.test(draft.fee.trim()) || Number(draft.fee) > 10000 ? 'Enter a delivery fee from 0 to 10,000, with up to two decimal places.' : undefined,
  };
}
