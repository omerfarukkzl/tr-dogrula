import { fail, ok, type ValidationResult } from './types';
import { randomDigits, stripSeparators } from './internal';

/** ISO 13616 mod-97 over an alphanumeric string, without BigInt. */
const mod97 = (s: string): number => {
  let rem = 0;
  for (const ch of s) {
    const code = ch.charCodeAt(0);
    const part = code >= 65 ? String(code - 55) : ch; // A=10 … Z=35
    for (const d of part) rem = (rem * 10 + (d.charCodeAt(0) - 48)) % 97;
  }
  return rem;
};

export interface TrIban {
  /** Electronic format: TR + 24 digits, no spaces. */
  iban: string;
  /** 5-digit bank code (EFT code) assigned by the CBRT. */
  bankCode: string;
  /** 16-digit account part. */
  account: string;
}

/** Validates a Turkish IBAN (TR, 26 characters) and splits it into parts. */
export function validateIban(input: string): ValidationResult<TrIban> {
  const value = stripSeparators(String(input ?? '')).toUpperCase();
  if (value === '') return fail('empty');
  if (!/^[A-Z]{2}/.test(value)) return fail('format');
  if (!value.startsWith('TR')) return fail('country');
  if (!/^TR\d+$/.test(value)) return fail('format');
  if (value.length !== 26) return fail('length');
  if (value[9] !== '0') return fail('reserved_digit');
  if (mod97(value.slice(4) + value.slice(0, 4)) !== 1) return fail('checksum');
  return ok({ iban: value, bankCode: value.slice(4, 9), account: value.slice(10) });
}

export const isIban = (input: string): boolean => validateIban(input).valid;

/** Prints an IBAN in groups of four: `TR33 0006 1005 …`. Returns null if invalid. */
export function formatIban(input: string): string | null {
  const r = validateIban(input);
  return r.valid ? r.value.iban.replace(/(.{4})/g, '$1 ').trim() : null;
}

/** Generates a checksum-valid Turkish IBAN for tests. Optionally pin the 5-digit bank code. */
export function generateIban(bankCode?: string): string {
  const bank = bankCode ?? randomDigits(5);
  if (!/^\d{5}$/.test(bank)) throw new TypeError('bankCode must be 5 digits');
  const bban = `${bank}0${randomDigits(16)}`;
  const check = String(98 - mod97(`${bban}TR00`)).padStart(2, '0');
  return `TR${check}${bban}`;
}
