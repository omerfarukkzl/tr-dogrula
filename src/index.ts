export type { InvalidReason, ValidationResult } from './types';
export { validateTckn, isTckn, generateTckn } from './tckn';
export { validateVkn, isVkn, generateVkn } from './vkn';
export { validateIban, isIban, formatIban, generateIban, type TrIban } from './iban';
export {
  validatePhone,
  isPhone,
  isMobilePhone,
  formatPhone,
  type TrPhone,
  type PhoneType,
} from './phone';
export { validatePlate, isPlate, type TrPlate } from './plate';
export { validatePostalCode, isPostalCode, type TrPostalCode } from './postal';
export { PROVINCES, getProvince, type ProvinceCode } from './provinces';
