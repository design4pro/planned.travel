/**
 * The one form of a name that typing is compared against, in every locale.
 *
 * Decomposes to strip diacritics, maps the letters that carry a stroke and do
 * not decompose (`lotwa` has to reach Łotwa), straightens the three apostrophes
 * that turn up in country names and on keyboards, upper-cases, and collapses
 * runs of whitespace so `new  zealand` still finds New Zealand.
 */
export function foldForSearch(value: string): string {
  return value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[‘’ʼ]/gu, "'")
    .toUpperCase()
    .replace(/Ł/gu, 'L')
    .replace(/Đ/gu, 'D')
    .replace(/Ø/gu, 'O')
    .trim()
    .replace(/\s+/gu, ' ')
}
