import assert from 'node:assert/strict';
import test from 'node:test';
import { deliveryAddressErrors } from '../src/features/checkout/checkout-address.ts';

const address = { street: '123 Main Street', province: 'Metro Manila', city_municipality: 'City of Manila', barangay: 'Barangay 1' };

test('saved delivery addresses ignore nullable and non-string API metadata', () => {
  assert.deepEqual(deliveryAddressErrors({ ...address, address_id: 'saved-id', archived_at: null, created_at: new Date(), is_default: true }, true), {});
});

test('new unsaved delivery addresses validate without a saved identifier', () => {
  assert.deepEqual(deliveryAddressErrors(address, true), {});
});

test('missing delivery fields are identified individually', () => {
  for (const key of Object.keys(address)) {
    for (const value of ['', '  ', null, undefined]) {
      assert.deepEqual(deliveryAddressErrors({ ...address, [key]: value }, true), { [key]: 'Required' });
    }
  }
});

test('pickup-only checkout does not require a delivery address', () => {
  assert.deepEqual(deliveryAddressErrors({ street: '', province: '', city_municipality: '', barangay: '' }, false), {});
});
