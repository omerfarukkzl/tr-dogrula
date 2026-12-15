import { describe, expect, it } from 'vitest';
import { PROVINCES, getProvince, isPostalCode, validatePostalCode } from '../src';

describe('postal code and provinces', () => {
  it('has all 81 provinces', () => {
    expect(Object.keys(PROVINCES)).toHaveLength(81);
    expect(getProvince(6)).toBe('Ankara');
    expect(getProvince('81')).toBe('Düzce');
    expect(getProvince(82)).toBeNull();
  });

  it('validates postal codes', () => {
    expect(validatePostalCode('34710')).toEqual({
      valid: true,
      value: { postalCode: '34710', provinceCode: '34', province: 'İstanbul' },
    });
    expect(isPostalCode('99000')).toBe(false);
  });

  it.each([
    ['', 'empty'],
    ['3471a', 'format'],
    ['3471', 'length'],
    ['90000', 'province'],
  ])('rejects %j with %s', (input, reason) => {
    expect(validatePostalCode(input)).toEqual({ valid: false, reason });
  });
});
