import { describe, expect, it } from 'vitest';
import { generateVkn, isVkn, validateVkn } from '../src';

describe('VKN', () => {
  it('accepts a known valid number', () => {
    expect(validateVkn('1234567890')).toEqual({ valid: true, value: '1234567890' });
  });

  it.each([
    ['', 'empty'],
    ['12345678a0', 'format'],
    ['123456789', 'length'],
    ['1234567891', 'checksum'],
  ])('rejects %j with %s', (input, reason) => {
    expect(validateVkn(input)).toEqual({ valid: false, reason });
  });

  it('generates valid numbers', () => {
    for (let i = 0; i < 1000; i++) expect(isVkn(generateVkn())).toBe(true);
  });
});
