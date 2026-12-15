import { fail, ok, type ValidationResult } from './types';
import { isDigits, randomDigits, stripSeparators, toDigits } from './internal';

const checkDigit = (first9: number[]): number => {
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    const tmp = (first9[i]! + 9 - i) % 10;
    let v = (tmp * 2 ** (9 - i)) % 9;
    if (tmp !== 0 && v === 0) v = 9;
    sum += v;
  }
  return (10 - (sum % 10)) % 10;
};

/** Validates a Vergi Kimlik Numarası (Turkish tax ID, 10 digits). */
export function validateVkn(input: string): ValidationResult {
  const value = stripSeparators(String(input ?? ''));
  if (value === '') return fail('empty');
  if (!isDigits(value)) return fail('format');
  if (value.length !== 10) return fail('length');
  const d = toDigits(value);
  if (checkDigit(d.slice(0, 9)) !== d[9]) return fail('checksum');
  return ok(value);
}

export const isVkn = (input: string): boolean => validateVkn(input).valid;

/** Generates a checksum-valid VKN for tests and fixtures. */
export function generateVkn(): string {
  const first9 = randomDigits(9);
  return `${first9}${checkDigit(toDigits(first9))}`;
}
