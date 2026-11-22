export type CheckoutAddressFields = {
  street: string;
  barangay: string;
  city_municipality: string;
  province: string;
};

const requiredFields = ['street', 'province', 'city_municipality', 'barangay'] as const;

// API address records also contain identifiers, timestamps and nullable metadata.
// Only the editable address fields participate in delivery validation.
export function deliveryAddressErrors(address: CheckoutAddressFields, hasDelivery: boolean) {
  const errors: Partial<Record<keyof CheckoutAddressFields, string>> = {};
  if (hasDelivery) {
    for (const key of requiredFields) {
      if (typeof address[key] !== 'string' || !address[key].trim()) errors[key] = 'Required';
    }
  }
  return errors;
}
