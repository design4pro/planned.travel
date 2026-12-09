import { useMemo } from 'react'
import { useLocale, useTranslate } from '#/lib/i18n'
import { useCountryNames } from '#/lib/atlas/country-names-context'
import { COUNTRY_NAMES } from '#/lib/atlas/country-names'
import { mergeCurrencies, platformCurrencyCodes } from '#/lib/currency-list'
import { Combobox, Field, Input, Textarea } from '#/components/ui'
import type { ComboboxOption } from '#/components/ui'
import { platformCurrencyName } from '#/routes/_app/-lib/currency-names'
import {
  MAX_PLACE_NAME_LENGTH,
  pastePositionInto,
} from '#/lib/collections/place-draft'
import type {
  DraftErrors,
  ErrorKey,
  PlaceDraft,
} from '#/lib/collections/place-draft'

/**
 * The fields of a saved place, controlled by whoever holds the draft. It reads and writes the
 * draft only: saving, failing and closing belong to the dialog or sheet around it.
 */
export function PlaceForm({
  draft,
  errors,
  disabled,
  onChange,
  nameRef,
}: {
  draft: PlaceDraft
  errors: DraftErrors
  disabled: boolean
  onChange: (next: PlaceDraft) => void
  nameRef?: React.Ref<HTMLInputElement>
}) {
  const t = useTranslate()
  const locale = useLocale()
  const names = useCountryNames()
  const message = (key: ErrorKey | undefined) =>
    key === undefined
      ? undefined
      : t(`modules.collections.${key}`, { count: MAX_PLACE_NAME_LENGTH })
  const set = (patch: Partial<PlaceDraft>) => onChange({ ...draft, ...patch })

  const countries = useMemo<Array<ComboboxOption>>(
    () =>
      Object.keys(COUNTRY_NAMES)
        .map((code) => ({
          value: code,
          label: names.name(code),
          description: code,
        }))
        .sort((left, right) => names.compare(left.value, right.value)),
    [names],
  )
  const currencies = useMemo<Array<ComboboxOption>>(
    () =>
      mergeCurrencies(
        platformCurrencyCodes(),
        draft.currency === '' ? undefined : draft.currency,
      ).map((code) => ({
        value: code,
        label: code,
        description: platformCurrencyName(locale, code),
      })),
    [locale, draft.currency],
  )

  return (
    <div className="space-y-4" data-part="place-form">
      <Field
        label={t('modules.collections.add.name')}
        error={message(errors.name)}
        required
        disabled={disabled}
      >
        <Input
          ref={nameRef}
          value={draft.name}
          onChange={(event) => set({ name: event.target.value })}
        />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t('modules.collections.add.city')} disabled={disabled}>
          <Input
            value={draft.city}
            maxLength={200}
            onChange={(event) => set({ city: event.target.value })}
          />
        </Field>
        <Field label={t('modules.collections.add.country')} disabled={disabled}>
          <Combobox
            options={countries}
            value={draft.countryCode === '' ? null : draft.countryCode}
            clearable
            filter={(option, query) => {
              const needle = query.trim().toLowerCase()
              return (
                option.label.toLowerCase().includes(needle) ||
                option.value.toLowerCase() === needle
              )
            }}
            onChange={(value) => set({ countryCode: value ?? '' })}
          />
        </Field>
      </div>
      <Field label={t('modules.collections.add.address')} disabled={disabled}>
        <Input
          value={draft.address}
          maxLength={500}
          onChange={(event) => set({ address: event.target.value })}
        />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label={t('modules.collections.add.website')}
          error={message(errors.website)}
          disabled={disabled}
        >
          <Input
            type="url"
            inputMode="url"
            value={draft.website}
            onChange={(event) => set({ website: event.target.value })}
          />
        </Field>
        <Field label={t('modules.collections.add.phone')} disabled={disabled}>
          <Input
            type="tel"
            value={draft.phone}
            maxLength={100}
            onChange={(event) => set({ phone: event.target.value })}
          />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label={t('modules.collections.add.price')}
          error={message(errors.price)}
          disabled={disabled}
        >
          <Input
            inputMode="decimal"
            value={draft.price}
            onChange={(event) => set({ price: event.target.value })}
          />
        </Field>
        <Field
          label={t('modules.collections.add.currency')}
          error={message(errors.currency)}
          disabled={disabled}
        >
          <Combobox
            options={currencies}
            value={draft.currency === '' ? null : draft.currency}
            clearable
            onChange={(value) => set({ currency: value ?? '' })}
          />
        </Field>
      </div>
      <fieldset
        disabled={disabled}
        className="min-w-0 space-y-3"
        aria-describedby="place-position-hint"
      >
        <legend className="text-label font-semibold text-ink">
          {t('modules.collections.add.position')}
        </legend>
        <p id="place-position-hint" className="text-caption text-ink-3">
          {t('modules.collections.add.position.hint')}
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {(['lat', 'lng'] as const).map((field) => (
            <Field
              key={field}
              label={t(
                field === 'lat'
                  ? 'modules.collections.add.latitude'
                  : 'modules.collections.add.longitude',
              )}
              error={message(errors[field])}
              disabled={disabled}
            >
              <Input
                inputMode="decimal"
                value={draft[field]}
                onChange={(event) => set({ [field]: event.target.value })}
                onPaste={(event) => {
                  const filled = pastePositionInto(
                    draft,
                    event.clipboardData.getData('text'),
                  )
                  if (filled === null) return
                  event.preventDefault()
                  onChange(filled)
                }}
              />
            </Field>
          ))}
        </div>
      </fieldset>
      <Field label={t('modules.collections.add.notes')} disabled={disabled}>
        <Textarea
          value={draft.notes}
          maxLength={20000}
          onChange={(event) => set({ notes: event.target.value })}
        />
      </Field>
    </div>
  )
}
