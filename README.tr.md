# tr-dogrula

Türkiye'ye özgü veriler için bağımlılıksız doğrulama kütüphanesi: **T.C. Kimlik No, Vergi No, IBAN, telefon, plaka ve posta kodu**.
Her doğrulayıcı değerin *neden* geçersiz olduğunu söyler, kabul ettiği değeri normalize eder ve test verisi üreticisiyle gelir.

```bash
npm install tr-dogrula
```

```ts
import { validateTckn, validatePhone, isIban, generateTckn } from 'tr-dogrula';

validateTckn('10000000145');   // { valid: false, reason: 'checksum' }
validatePhone('+90 (532) 123-4567').valid; // true → e164: '+905321234567'
isIban('TR33 0006 1005 1978 6457 8413 26'); // true
generateTckn(); // algoritmaya uygun, gerçek kişiye ait olmayan TCKN (test için)
```

Zod ile:

```ts
z.string().refine(isTckn, 'Geçersiz T.C. Kimlik No');
```

**Not:** Algoritma kontrolü numaranın gerçekten var olduğunu göstermez. Kimlik doğrulaması için resmi servisleri (NVİ, GİB) kullanın.

Tüm API ve hata kodları için İngilizce [README](README.md) dosyasına bakın. Katkılar Türkçe veya İngilizce yazılabilir.
