# tr-dogrula

[![CI](https://github.com/omerfarukkzl/tr-dogrula/actions/workflows/ci.yml/badge.svg)](https://github.com/omerfarukkzl/tr-dogrula/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/tr-dogrula.svg)](https://www.npmjs.com/package/tr-dogrula)
[![license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Zero-dependency validators for Turkish data: **TCKN, VKN, IBAN, phone, vehicle plate and postal code**.
Every validator tells you *why* a value failed, normalizes what it accepts, and ships a generator for test data.

[Türkçe README](README.tr.md)

- **Typed results with reasons:** `{ valid: false, reason: 'checksum' }`, not a bare `false`, so forms can show the right message.
- **Normalizes input:** `+90 (532) 123-4567` → `+905321234567`, `34abc123` → `34 ABC 123`.
- **Test-data generators:** checksum-valid TCKN, VKN and IBAN for fixtures and seed scripts.
- **Zero dependencies**, ESM + CommonJS, tree-shakable, ~3 kB gzipped, works in Node ≥ 18, browsers, Deno and Bun.

## Install

```bash
npm install tr-dogrula
```

## Usage

```ts
import { validateTckn, isIban, validatePhone, formatIban, generateTckn } from 'tr-dogrula';

validateTckn('10000000146');   // { valid: true, value: '10000000146' }
validateTckn('10000000145');   // { valid: false, reason: 'checksum' }

isIban('TR33 0006 1005 1978 6457 8413 26');      // true
formatIban('TR330006100519786457841326');         // 'TR33 0006 1005 1978 6457 8413 26'

validatePhone('0532 123 45 67');
// { valid: true, value: { national: '5321234567', e164: '+905321234567', type: 'mobile' } }

generateTckn(); // e.g. '38216405172': valid checksum, not a real person
```

### With Zod, Yup, Valibot or React Hook Form

The `is*` functions are plain predicates, so they plug into any schema library:

```ts
import { z } from 'zod';
import { isTckn, isMobilePhone } from 'tr-dogrula';

const Customer = z.object({
  tckn: z.string().refine(isTckn, 'Geçersiz T.C. Kimlik No'),
  phone: z.string().refine(isMobilePhone, 'Geçersiz cep telefonu'),
});
```

## API

| Data | Validate | Boolean | Extras |
|---|---|---|---|
| T.C. Kimlik No (11 digits) | `validateTckn` | `isTckn` | `generateTckn()` |
| Vergi Kimlik No (10 digits) | `validateVkn` | `isVkn` | `generateVkn()` |
| IBAN (TR, 26 chars) | `validateIban` → `{ iban, bankCode, account }` | `isIban` | `formatIban`, `generateIban(bankCode?)` |
| Phone | `validatePhone` → `{ national, e164, type }` | `isPhone`, `isMobilePhone` | `formatPhone(v, 'national' \| 'international')` |
| Vehicle plate | `validatePlate` → `{ plate, province, … }` | `isPlate` | |
| Postal code | `validatePostalCode` → `{ postalCode, province }` | `isPostalCode` | |
| Provinces | | | `PROVINCES`, `getProvince(code)` |

### Failure reasons

`validate*` returns `{ valid: false, reason }` where `reason` is one of:

| reason | meaning |
|---|---|
| `empty` | nothing was entered |
| `format` | wrong characters or shape |
| `length` | wrong number of digits |
| `checksum` | digits are well-formed but the check digit is wrong |
| `first_digit_zero` | TCKN cannot start with 0 |
| `country` | IBAN is not a Turkish (`TR`) IBAN |
| `reserved_digit` | 5th digit after the bank code of a TR IBAN must be 0 |
| `province` | plate / postal code starts with a province code outside 01–81 |
| `prefix` | phone number starts with a prefix that is not used in Türkiye |

## What it checks (and does not)

- **TCKN / VKN / IBAN:** structure and official checksum algorithms. A valid checksum does **not** mean the number exists or belongs to anyone; use the relevant official service for that.
- **Phone:** national numbering plan by prefix (mobile `50x/53x/54x/55x/56x`, geographic `2xx/3xx/4xx`, non-geographic `850/800`). It does not check whether a line is active.
- **Plate:** standard civilian format (province code + 1–3 letters + 2–5 digits with the official letter/digit combinations). Diplomatic, police and temporary plates are not covered yet.

## Contributing

Bug reports and PRs are welcome; see [CONTRIBUTING.md](CONTRIBUTING.md). Good first issues are labelled [`good first issue`](https://github.com/omerfarukkzl/tr-dogrula/labels/good%20first%20issue).

## License

[MIT](LICENSE)
