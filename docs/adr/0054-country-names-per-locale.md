# Country names are generated per locale and committed

`countryName()` answered in English to every reader. `Intl.DisplayNames` stays
banned at run time: workerd and the browser carry different ICU builds, so their
names and collation disagree and hydration breaks.

`scripts/i18n/country-names.mjs` reads CLDR out of the developer's Node once and
writes one table per translated locale to `src/lib/atlas/country-name-tables/`.
Each table's line order is that locale's collation order, so name sorting needs
no run-time ICU either. English stays the hand-edited `country-names.ts`, which
also decides the list of codes.

The `_app` loader resolves the reader's table and the shell provides it
(`useCountryNames()`). Search folds the localised name.

## Considered

- **A CLDR package (`cldr-localenames-full`).** Version-pinned in the lockfile,
  but a new dependency (SPEC §3), and it carries no collation order.
- **A twelfth message namespace.** 250 keys times 23 files held to the parity
  gate, shipped with every document including the public site.
- **Fetching the table on the client.** The first render would be English or
  empty, then change.

## Size

About 93 KB of source across 22 files. A reader gets one: 4 to 6 KB raw, 2 to
3 KB gzipped. It is dehydrated into the HTML of a signed-in document in a
translated locale, and imported as one chunk on a client navigation or a
language change. English and public pages pay nothing.

## Consequences

- Regenerating on a newer Node can rename or reorder countries. Do it on purpose
  and read the diff; CI never regenerates.
- Names are CLDR's, with the short form for HK, MO and PS. No native speaker has
  reviewed them.
- Search matches the localised name and the ISO code. A reader in a translated
  locale can no longer find a country by typing its English name.
- Strings built on the server stay English: the stored name of a bucket-list
  country goal (the atlas prints the localised name over it) and the atlas
  conflict message.
