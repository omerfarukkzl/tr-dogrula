import { fail, ok, type ValidationResult } from './types';

export type PhoneType = 'mobile' | 'landline' | 'nongeographic';

export interface TrPhone {
  /** 10-digit national number without the leading 0, e.g. `5321234567`. */
  national: string;
  /** E.164 form, e.g. `+905321234567`. */
  e164: string;
  type: PhoneType;
}

const toNational = (input: string): string | null => {
  const raw = input.trim();
  if (!/^\+?[\d\s\-.()]+$/.test(raw)) return null;
  let d = raw.replace(/\D/g, '');
  if (raw.startsWith('+')) {
    if (!d.startsWith('90')) return null;
    d = d.slice(2);
  } else if (d.startsWith('0090')) d = d.slice(4);
  else if (d.length === 12 && d.startsWith('90')) d = d.slice(2);
  else if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
  return d;
};

/**
 * Validates a Turkish phone number written in any common way:
 * `0532 123 45 67`, `+90 (532) 123-4567`, `905321234567`, `5321234567`.
 */
export function validatePhone(input: string): ValidationResult<TrPhone> {
  if (String(input ?? '').trim() === '') return fail('empty');
  const n = toNational(String(input));
  if (n === null) return fail('format');
  if (n.length !== 10) return fail('length');
  let type: PhoneType;
  if (/^5[03456]/.test(n)) type = 'mobile';
  else if (/^[234]/.test(n)) type = 'landline';
  else if (/^8[05]0/.test(n)) type = 'nongeographic';
  else return fail('prefix');
  return ok({ national: n, e164: `+90${n}`, type });
}

export const isPhone = (input: string): boolean => validatePhone(input).valid;

export const isMobilePhone = (input: string): boolean => {
  const r = validatePhone(input);
  return r.valid && r.value.type === 'mobile';
};

/** Formats as `0532 123 45 67` (default) or `+90 532 123 45 67`. Returns null if invalid. */
export function formatPhone(input: string, style: 'national' | 'international' = 'national'): string | null {
  const r = validatePhone(input);
  if (!r.valid) return null;
  const n = r.value.national;
  const body = `${n.slice(0, 3)} ${n.slice(3, 6)} ${n.slice(6, 8)} ${n.slice(8)}`;
  return style === 'international' ? `+90 ${body}` : `0${body}`;
}
