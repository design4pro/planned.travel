/**
 * "Start a journal". It follows the same contract as `NewTripDialog`: validate on the client for
 * feedback, validate again on the server for truth, invalidate the router on success, then navigate
 * into the thing that was just created.
 */
import { useState } from 'react'
import { useNavigate, useRouter } from '@tanstack/react-router'
import { Plus } from 'lucide-react'
import { toast } from 'sonner'

import {
  Alert,
  Button,
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Field,
  Input,
  SimpleSelect,
} from '#/components/ui'
import { creationError } from '#/lib/creation-error'
import { useTranslate } from '#/lib/i18n'
import { hasVisibleCharacter } from '#/lib/workspace-name'

export function NewJourneyDialog({
  create,
  trips,
  size = 'sm',
  trip,
  label,
  variant = 'primary',
}: {
  create: (input: {
    title: string
    subtitle: string
    tripId: string
    startedOn: string
    endedOn: string
  }) => Promise<{ readonly journeyId: string }>
  trips: ReadonlyArray<{ id: string; title: string }>
  size?: 'sm' | 'md'
  /**
   * Opens the dialog already pointed at one trip, with its title borrowed as a
   * starting point — the shape of the journal's own "this trip has no story yet"
   * prompts, where the reader has already chosen the trip by pressing the button.
   */
  trip?: { readonly id: string; readonly title: string }
  /** Defaults to the shell's own "New journey", translated. */
  label?: string
  variant?: 'primary' | 'secondary' | 'ghost'
}) {
  const t = useTranslate()
  const router = useRouter()
  const navigate = useNavigate()

  const [open, setOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [title, setTitle] = useState(trip?.title ?? '')
  const [subtitle, setSubtitle] = useState('')
  const [tripId, setTripId] = useState(trip?.id ?? 'none')
  const [startedOn, setStartedOn] = useState('')
  const [endedOn, setEndedOn] = useState('')

  const outOfOrder = startedOn !== '' && endedOn !== '' && endedOn < startedOn
  const canSave = hasVisibleCharacter(title) && !outOfOrder && !saving

  /**
   * The trips the picker offers.
   *
   * A prompt can name a trip the general list does not carry — the journal offers
   * to write up the trip you are *on*, while the picker is otherwise the finished
   * ones — so the named trip is folded in rather than silently missing from its own
   * dialog.
   */
  const options =
    trip === undefined || trips.some((entry) => entry.id === trip.id)
      ? trips
      : [trip, ...trips]

  function reset(): void {
    setTitle(trip?.title ?? '')
    setSubtitle('')
    setTripId(trip?.id ?? 'none')
    setStartedOn('')
    setEndedOn('')
    setError(null)
  }

  async function submit(): Promise<void> {
    setSaving(true)
    setError(null)
    try {
      const { journeyId } = await create({
        title: title.trim(),
        subtitle: subtitle.trim(),
        tripId: tripId === 'none' ? '' : tripId,
        startedOn,
        endedOn,
      })
      await router.invalidate()
      setOpen(false)
      reset()
      toast.success(t('shell.newJourney.created'), {
        description: t('shell.newJourney.createdBody'),
      })
      await navigate({ to: '/journey/$journeyId', params: { journeyId } })
    } catch (cause) {
      setError(creationError(cause, t('shell.newJourney.error')))
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (!next) {
          reset()
        }
      }}
    >
      <DialogTrigger asChild>
        <Button
          variant={variant}
          shape="pill"
          size={size}
          icon={<Plus aria-hidden strokeWidth={2.5} />}
        >
          {label ?? t('shell.newJourney.trigger')}
        </Button>
      </DialogTrigger>

      <DialogContent size="md">
        <DialogHeader>
          <DialogTitle>{t('shell.newJourney.title')}</DialogTitle>
          <DialogDescription>
            {t('shell.newJourney.description')}
          </DialogDescription>
        </DialogHeader>

        <DialogBody>
          <form
            id="new-journey-form"
            className="flex flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault()
              if (canSave) {
                void submit()
              }
            }}
          >
            {error === null ? null : (
              <Alert tone="danger" title={t('modules.form.saveError')}>
                {error}
              </Alert>
            )}

            <Field
              label={t('modules.collab.note.field.title')}
              required
              error={
                title !== '' && !hasVisibleCharacter(title)
                  ? t('shell.validation.visibleName')
                  : undefined
              }
            >
              <Input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder={t('shell.newJourney.titlePlaceholder')}
                maxLength={120}
                autoComplete="off"
                required
              />
            </Field>

            <Field
              label={t('shell.newJourney.subtitle')}
              hint={t('shell.newJourney.subtitleHint')}
            >
              <Input
                value={subtitle}
                onChange={(event) => setSubtitle(event.target.value)}
                placeholder={t('shell.newJourney.subtitlePlaceholder')}
                maxLength={160}
                autoComplete="off"
              />
            </Field>

            {options.length === 0 ? null : (
              <Field
                label={t('shell.newJourney.trip')}
                hint={t('shell.newJourney.tripHint')}
              >
                <SimpleSelect
                  options={[
                    { value: 'none', label: t('shell.newJourney.tripNone') },
                    ...options.map((entry) => ({
                      value: entry.id,
                      label: entry.title,
                    })),
                  ]}
                  value={tripId}
                  onValueChange={setTripId}
                  ariaLabel={t('shell.newJourney.trip')}
                />
              </Field>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t('journal.side.started')}>
                <Input
                  type="date"
                  value={startedOn}
                  onChange={(event) => setStartedOn(event.target.value)}
                />
              </Field>
              <Field
                label={t('journal.side.ended')}
                error={
                  outOfOrder ? t('shell.newJourney.datesError') : undefined
                }
              >
                <Input
                  type="date"
                  value={endedOn}
                  min={startedOn === '' ? undefined : startedOn}
                  onChange={(event) => setEndedOn(event.target.value)}
                />
              </Field>
            </div>
          </form>
        </DialogBody>

        <DialogFooter>
          <Button
            type="button"
            variant="ghost"
            shape="pill"
            onClick={() => {
              setOpen(false)
            }}
          >
            {t('modules.action.cancel')}
          </Button>
          <Button
            type="submit"
            form="new-journey-form"
            variant="primary"
            shape="pill"
            disabled={!canSave}
            loading={saving}
            loadingLabel={t('shell.newJourney.creating')}
          >
            {t('shell.newJourney.submit')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
