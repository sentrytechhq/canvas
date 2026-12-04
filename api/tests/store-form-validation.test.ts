import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {transformSync} from 'esbuild';
import {describe, expect, it} from 'vitest';

const module = {exports: {} as Record<string, (value: any) => any>};
new Function('module','exports',transformSync(readFileSync(resolve('../mobile/src/features/store-setup/store-validation.ts'),'utf8'),{loader:'ts',format:'cjs'}).code)(module,module.exports);
const {storeErrors, normalizeStoreMobile, zoneErrors} = module.exports;
const valid = {storeName:'Sample store',province:'National Capital Region (NCR)',cityMunicipality:'Quezon City',barangay:'Commonwealth',street:'10 Sample Street',contactNumber:'+639123456789'};
describe('required Store setup validation', () => {
  it('accepts required values without requiring logo or description', () => expect(storeErrors(valid)).toEqual({}));
  it('identifies every missing required field', () => {
    const blank = Object.fromEntries(Object.keys(valid).map(key => [key,'']));
    expect(Object.keys(storeErrors(blank)).sort()).toEqual(Object.keys(valid).sort());
  });
  it('enforces name and address length bounds', () => {
    expect(storeErrors({...valid,storeName:'ab',street:'x'.repeat(256)})).toHaveProperty('street');
    expect(storeErrors({...valid,storeName:'ab'})).toHaveProperty('storeName');
  });
  it('normalizes ten digits after +63 and rejects malformed mobile input', () => {
    expect(normalizeStoreMobile('912 345 6789')).toBe('+639123456789');
    expect(storeErrors({...valid,contactNumber:'912 345 6789'})).toEqual({});
    expect(storeErrors({...valid,contactNumber:'123'})).toHaveProperty('contactNumber');
  });
  it('checks zone inputs including zero fee, duplicates and limits', () => {
    expect(Object.values(zoneErrors({name:'North',cities:'Quezon City',fee:'0'})).some(Boolean)).toBe(false);
    expect(zoneErrors({name:'',cities:'',fee:'-1'})).toEqual({name:expect.any(String),cities:expect.any(String),fee:expect.any(String)});
    expect(zoneErrors({name:'North',cities:'Quezon City,Quezon City',fee:'1.001'})).toMatchObject({cities:expect.any(String),fee:expect.any(String)});
  });
});
