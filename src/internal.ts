/** Removes spaces, dashes, dots and other separators people paste in. */
export const stripSeparators = (input: string): string => input.replace(/[\s\-.()/_]/g, '');

export const isDigits = (s: string): boolean => /^\d+$/.test(s);

export const toDigits = (s: string): number[] => Array.from(s, (c) => c.charCodeAt(0) - 48);

/** Uses crypto when available so generated test data is well spread. */
export const randomInt = (min: number, max: number): number => {
  const c = (globalThis as { crypto?: Crypto }).crypto;
  if (c?.getRandomValues) {
    const buf = new Uint32Array(1);
    c.getRandomValues(buf);
    return min + (buf[0]! % (max - min + 1));
  }
  return min + Math.floor(Math.random() * (max - min + 1));
};

export const randomDigits = (count: number): string => {
  let out = '';
  for (let i = 0; i < count; i++) out += String(randomInt(0, 9));
  return out;
};
