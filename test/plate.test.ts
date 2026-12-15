import { describe, expect, it } from 'vitest';
import { isPlate, validatePlate } from '../src';

describe('plate', () => {
  it('parses and canonicalizes', () => {
    expect(validatePlate('34abc123')).toEqual({
      valid: true,
      value: { plate: '34 ABC 123', provinceCode: '34', province: 'İstanbul', letters: 'ABC', digits: '123' },
    });
  });

  it.each(['06 A 1234', '06 A 12345', '35 AB 123', '35 AB 1234', '81 ABC 12', '01-YZ-999'])(
    'accepts %j',
    (p) => expect(isPlate(p)).toBe(true),
  );

  it.each([
    ['', 'empty'],
    ['34 QWX 12', 'format'],
    ['34 ÇA 123', 'format'],
    ['00 AB 123', 'province'],
    ['82 AB 123', 'province'],
    ['34 A 123', 'length'],
    ['34 ABC 1234', 'length'],
  ])('rejects %j with %s', (input, reason) => {
    expect(validatePlate(input)).toEqual({ valid: false, reason });
  });
});
