import { fail, ok, type ValidationResult } from './types';
import { getProvince } from './provinces';

export interface TrPostalCode {
  postalCode: string;
  provinceCode: string;
  province: string;
}

/** Validates a 5-digit Turkish postal code; the first two digits are the province. */
export function validatePostalCode(input: string): ValidationResult<TrPostalCode> {
  const value = String(input ?? '').trim();
  if (value === '') return fail('empty');
  if (!/^\d+$/.test(value)) return fail('format');
  if (value.length !== 5) return fail('length');
  const provinceCode = value.slice(0, 2);
  const province = getProvince(provinceCode);
  if (!province) return fail('province');
  return ok({ postalCode: value, provinceCode, province });
}

export const isPostalCode = (input: string): boolean => validatePostalCode(input).valid;
