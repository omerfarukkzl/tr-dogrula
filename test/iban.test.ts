import { describe, expect, it } from 'vitest';
import { formatIban, generateIban, isIban, validateIban } from '../src';

const VALID = 'TR330006100519786457841326';

describe('IBAN', () => {
  it('parses a valid IBAN', () => {
    expect(validateIban(VALID)).toEqual({
      valid: true,
      value: { iban: VALID, bankCode: '00061', account: '0519786457841326' },
    });
  });

  it('accepts spaces and lower case', () => {
    expect(isIban('tr33 0006 1005 1978 6457 8413 26')).toBe(true);
  });

  it.each([
    ['', 'empty'],
    ['12330006100519786457841326', 'format'],
    ['DE89370400440532013000', 'country'],
    ['TR33000610051978645784132X', 'format'],
    ['TR33000610051978645784132', 'length'],
    ['TR330006110519786457841326', 'reserved_digit'],
    ['TR340006100519786457841326', 'checksum'],
  ])('rejects %j with %s', (input, reason) => {
    expect(validateIban(input)).toEqual({ valid: false, reason });
  });

  it('formats in groups of four', () => {
    expect(formatIban(VALID)).toBe('TR33 0006 1005 1978 6457 8413 26');
    expect(formatIban('nope')).toBeNull();
  });

  it('generates valid IBANs, optionally for a bank', () => {
    for (let i = 0; i < 500; i++) expect(isIban(generateIban())).toBe(true);
    const r = validateIban(generateIban('00062'));
    expect(r.valid && r.value.bankCode).toBe('00062');
    expect(() => generateIban('12')).toThrow(TypeError);
  });
});
