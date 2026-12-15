import { fail, ok, type ValidationResult } from './types';
import { getProvince } from './provinces';

export interface TrPlate {
  /** Canonical form with single spaces: `34 ABC 123`. */
  plate: string;
  provinceCode: string;
  province: string;
  letters: string;
  digits: string;
}

// Turkish plates use 23 Latin letters: no Ç Ğ İ Ö Ş Ü and no Q W X.
const PLATE = /^(\d{2})([A-PR-VYZ]{1,3})(\d{2,5})$/;
// Letter count → allowed digit counts (Karayolları Trafik Yönetmeliği).
const DIGITS_FOR: Record<number, [number, number]> = { 1: [4, 5], 2: [3, 4], 3: [2, 3] };

/** Validates a standard civilian Turkish vehicle plate such as `34 ABC 123`. */
export function validatePlate(input: string): ValidationResult<TrPlate> {
  const value = String(input ?? '').replace(/[\s-]/g, '').toUpperCase();
  if (value === '') return fail('empty');
  const m = PLATE.exec(value);
  if (!m) return fail('format');
  const [, code, letters, digits] = m as unknown as [string, string, string, string];
  const province = getProvince(code);
  if (!province) return fail('province');
  const [min, max] = DIGITS_FOR[letters.length]!;
  if (digits.length < min || digits.length > max) return fail('length');
  return ok({ plate: `${code} ${letters} ${digits}`, provinceCode: code, province, letters, digits });
}

export const isPlate = (input: string): boolean => validatePlate(input).valid;
