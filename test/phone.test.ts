import { describe, expect, it } from 'vitest';
import { formatPhone, isMobilePhone, validatePhone } from '../src';

describe('phone', () => {
  it.each([
    '05321234567',
    '0532 123 45 67',
    '+90 (532) 123-4567',
    '+905321234567',
    '905321234567',
    '00905321234567',
    '5321234567',
  ])('normalizes %j', (input) => {
    expect(validatePhone(input)).toEqual({
      valid: true,
      value: { national: '5321234567', e164: '+905321234567', type: 'mobile' },
    });
  });

  it('detects landline and non-geographic numbers', () => {
    const land = validatePhone('0212 555 55 55');
    expect(land.valid && land.value.type).toBe('landline');
    const ng = validatePhone('0850 222 00 00');
    expect(ng.valid && ng.value.type).toBe('nongeographic');
    expect(isMobilePhone('0212 555 55 55')).toBe(false);
    expect(isMobilePhone('0555 555 55 55')).toBe(true);
  });

  it.each([
    ['', 'empty'],
    ['0532-abc-4567', 'format'],
    ['+1 532 123 4567', 'format'],
    ['0532 123 45', 'length'],
    ['0632 123 45 67', 'prefix'],
    ['0900 123 45 67', 'prefix'],
  ])('rejects %j with %s', (input, reason) => {
    expect(validatePhone(input)).toEqual({ valid: false, reason });
  });

  it('formats', () => {
    expect(formatPhone('+905321234567')).toBe('0532 123 45 67');
    expect(formatPhone('5321234567', 'international')).toBe('+90 532 123 45 67');
    expect(formatPhone('x')).toBeNull();
  });
});
