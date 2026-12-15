import { describe, expect, it } from 'vitest';
import { generateTckn, isTckn, validateTckn } from '../src';

describe('TCKN', () => {
  it('accepts a known valid number', () => {
    expect(validateTckn('10000000146')).toEqual({ valid: true, value: '10000000146' });
  });

  it('ignores separators', () => {
    expect(isTckn('100 000 001 46')).toBe(true);
  });

  it.each([
    ['', 'empty'],
    ['1000000014a', 'format'],
    ['1000000014', 'length'],
    ['01000000146', 'first_digit_zero'],
    ['10000000145', 'checksum'],
    ['10000000156', 'checksum'],
  ])('rejects %j with %s', (input, reason) => {
    expect(validateTckn(input)).toEqual({ valid: false, reason });
  });

  it('generates valid numbers', () => {
    for (let i = 0; i < 1000; i++) expect(isTckn(generateTckn())).toBe(true);
  });
});
