/** Why a value failed validation. Stable: safe to switch on. */
export type InvalidReason =
  | 'empty'
  | 'format'
  | 'length'
  | 'checksum'
  | 'first_digit_zero'
  | 'country'
  | 'reserved_digit'
  | 'province'
  | 'prefix';

export type ValidationResult<T = string> =
  | { valid: true; value: T }
  | { valid: false; reason: InvalidReason };

export const ok = <T>(value: T): ValidationResult<T> => ({ valid: true, value });
export const fail = (reason: InvalidReason): { valid: false; reason: InvalidReason } => ({
  valid: false,
  reason,
});
