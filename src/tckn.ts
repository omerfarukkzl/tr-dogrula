import { fail, ok, type ValidationResult } from './types';
import { isDigits, randomDigits, randomInt, stripSeparators, toDigits } from './internal';

const checkDigits = (first9: number[]): [number, number] => {
  const odd = first9[0]! + first9[2]! + first9[4]! + first9[6]! + first9[8]!;
  const even = first9[1]! + first9[3]! + first9[5]! + first9[7]!;
  const d10 = (((odd * 7 - even) % 10) + 10) % 10;
  const d11 = (first9.reduce((a, b) => a + b, 0) + d10) % 10;
  return [d10, d11];
};

/**
 * Validates a T.C. Kimlik Numarası (Turkish national ID, 11 digits).
 * Separators such as spaces are ignored.
 */
export function validateTckn(input: string): ValidationResult {
  const value = stripSeparators(String(input ?? ''));
  if (value === '') return fail('empty');
  if (!isDigits(value)) return fail('format');
  if (value.length !== 11) return fail('length');
  if (value[0] === '0') return fail('first_digit_zero');
  const d = toDigits(value);
  const [d10, d11] = checkDigits(d.slice(0, 9));
  if (d[9] !== d10 || d[10] !== d11) return fail('checksum');
  return ok(value);
}

export const isTckn = (input: string): boolean => validateTckn(input).valid;

/**
 * Generates a checksum-valid TCKN for tests and fixtures.
 * It is not a real person's number; never use it as real identity data.
 */
export function generateTckn(): string {
  const first9 = String(randomInt(1, 9)) + randomDigits(8);
  const [d10, d11] = checkDigits(toDigits(first9));
  return `${first9}${d10}${d11}`;
}
