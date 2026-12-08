/**
 * The app shell's formatter surface, and nothing but a surface.
 *
 * Every formatter in the product lives in `#/lib/format`, which is where
 * `docs/SPEC.md` §6 puts isomorphic helpers - `src/routes` is file-based routes
 * only. This module stays because thirty route modules already import from it,
 * and it re-exports rather than re-implements: there is no second date formatter
 * here, no second number formatter.
 *
 * The frozen CLDR en-GB month and weekday tables - the fix for workerd rendering
 * `6 Sept 2024` where WebKit rendered `6 Sep 2024`, which threw a React
 * hydration error on every September date - are in `#/lib/format` and are the
 * product's only date formatter. Do not add another, and do not "correct" `Sept`.
 *
 * Country names are not formatted here either: a screen reads them from
 * `useCountryNames()` (`#/lib/atlas/country-names-context`), which follows the
 * reader's language without `Intl.DisplayNames`.
 */

export * from '#/lib/format'
