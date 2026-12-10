/**
 * Creating a trip.
 *
 * The only write on the trip index, and the one that makes the whole product
 * reachable, so it lives beside the screen that needs it rather than in a
 * feature module of its own.
 */
import { useEffect, useId, useRef, useState } from 'react'
import { useNavigate, useRouteContext, useRouter } from '@tanstack/react-router'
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
  Spinner,
} from '#/components/ui'
import { messageOf } from '#/components/modules/shared'
import { useLocale, useTranslate } from '#/lib/i18n'
import { canInviteToWorkspace } from '#/lib/people-roles'
import { createTripFn } from '../-server/trip-lifecycle'
import { attachCover, coverFailureMessage } from './trip-cover-upload'
import {
  DEFAULT_REMINDER_DAYS,
  TripFormFields,
  tripFormPayload,
  useTripForm,
} from './trip-form'
import { addPeople } from './trip-people-add'
import { TripPeopleField } from './trip-people-field'

import type { ChosenPerson, NotAdded, NotAddedReason } from './trip-people-add'

/**
 * The saved trip and anything that did not land. The form is never shown again from here: a second
 * submit would create a second trip, so the only moves left are to retry the cover or to go on.
 */
interface TripNotice {
  tripId: string
  /** Who was not added, and why; empty when only the cover failed. */
  people: Array<NotAdded>
  /** The cover that did not land, or `null` when it did or none was chosen. */
  cover: {
    filename: string
    uploadedFileId: string | null
    reason: string
  } | null
}

const NOT_ADDED_COPY = {
  'not-in-workspace': 'shell.newTrip.peopleNotInWorkspace',
  'already-on-trip': 'shell.newTrip.peopleAlreadyOn',
  unconfirmed: 'shell.newTrip.peopleUnconfirmed',
} as const satisfies Record<NotAddedReason, string>

export interface NewTripDialogProps {
  /** The workspace default currency, pre-selected for a new trip. */
  defaultCurrency?: string
  /** Blocks the trigger when the plan has no room for another trip. */
  disabled?: boolean
  size?: 'sm' | 'md'
}

export function NewTripDialog({
  defaultCurrency = 'EUR',
  disabled = false,
  size = 'sm',
}: NewTripDialogProps) {
  const t = useTranslate()
  const locale = useLocale()
  const noticeBodyId = useId()
  const router = useRouter()
  const navigate = useNavigate()
  // Only a workspace owner or admin can send an invitation, so only they are pointed at them.
  const { shell } = useRouteContext({ from: '/_app' })

  const [open, setOpen] = useState(false)
  const [action, setAction] = useState<'create' | 'retry' | 'continue' | null>(
    null,
  )
  const saving = action !== null
  const [error, setError] = useState<string | null>(null)
  const [coverProgress, setCoverProgress] = useState<number | null>(null)
  const [people, setPeople] = useState<Array<ChosenPerson>>([])
  const [adding, setAdding] = useState<{ done: number; total: number } | null>(
    null,
  )
  // Said at the start and the end of the add loop only: every step would interrupt the reader.
  const [addingStatus, setAddingStatus] = useState('')
  const [notice, setNotice] = useState<TripNotice | null>(null)
  const noticeRef = useRef<HTMLDivElement>(null)
  // The form is replaced by the notice, so focus would otherwise fall to the dialog root.
  useEffect(() => {
    if (notice !== null && !saving) {
      noticeRef.current?.focus()
    }
  }, [notice, saving])
  const form = useTripForm(
    {
      title: '',
      summary: '',
      destination: '',
      startDate: '',
      endDate: '',
      duration: '',
      currency: defaultCurrency,
      reminderDays: DEFAULT_REMINDER_DAYS,
    },
    saving,
  )

  function reset(): void {
    form.reset()
    setError(null)
    setPeople([])
    setNotice(null)
    setCoverProgress(null)
    setAdding(null)
    setAddingStatus('')
  }

  /** Opens the trip: its plan, or its People screen when somebody still has to be added there. */
  async function finish(tripId: string, toPeople = false): Promise<void> {
    setError(null)
    try {
      await router.invalidate()
    } catch (cause) {
      setError(messageOf(cause, t('shell.newTrip.error')))
      return
    }
    setOpen(false)
    reset()
    toast.success(t('shell.newTrip.created'), {
      description: toPeople
        ? t('shell.newTrip.createdBodyPeople')
        : t('shell.newTrip.createdBody'),
    })
    await navigate(
      toPeople
        ? { to: '/trips/$tripId/people', params: { tripId } }
        : { to: '/trips/$tripId/plan', params: { tripId } },
    )
  }

  /** Ends the dialog, or keeps it open on one notice when anything did not land. */
  async function conclude(next: TripNotice): Promise<void> {
    setNotice(next)
    if (next.cover === null && next.people.length === 0) {
      await finish(next.tripId)
    }
  }

  /**
   * Puts the chosen image on a trip that exists. A failure never undoes the trip: it is kept and the
   * reader is offered the way on without a cover.
   */
  async function addCover(
    tripId: string,
    file: File,
    uploadedFileId: string | null,
    notAdded: Array<NotAdded>,
  ): Promise<void> {
    if (uploadedFileId === null) setCoverProgress(0)
    const attached = await attachCover({
      tripId,
      file,
      uploadedFileId,
      onProgress: setCoverProgress,
    })
    setCoverProgress(null)
    if (attached.ok) {
      await conclude({ tripId, people: notAdded, cover: null })
      return
    }
    setNotice({
      tripId,
      people: notAdded,
      cover: {
        filename: attached.filename,
        uploadedFileId: attached.uploadedFileId,
        reason: coverFailureMessage(attached.failure, file, locale, t),
      },
    })
  }

  function noticeTitle({ cover, people: notAdded }: TripNotice): string {
    if (cover === null) {
      return t(
        notAdded.length === 0
          ? 'shell.newTrip.created'
          : 'shell.newTrip.peopleFailedTitle',
      )
    }
    return notAdded.length === 0
      ? t('shell.newTrip.coverFailedTitle')
      : t('shell.newTrip.noticeBothTitle')
  }

  async function submit(): Promise<void> {
    setAction('create')
    setError(null)
    try {
      const { tripId } = await createTripFn({
        data: tripFormPayload(form, { creating: true, owner: true }),
      })
      // Never throws: a person who cannot be added must not reach the create-failure path below.
      const notAdded = await addPeople(tripId, people, (done, total) => {
        setAdding({ done, total })
        if (done === 0) {
          setAddingStatus(
            t('shell.newTrip.peopleAddingStarted', { count: total }),
          )
        } else if (done === total) {
          setAddingStatus(t('shell.newTrip.peopleAddingDone'))
        }
      })
      setAdding(null)
      if (form.cover === null) {
        await conclude({ tripId, people: notAdded, cover: null })
      } else {
        await addCover(tripId, form.cover, null, notAdded)
      }
    } catch (cause) {
      setError(messageOf(cause, t('shell.newTrip.error')))
    } finally {
      setAction(null)
    }
  }

  function addingLabel({ done, total }: { done: number; total: number }) {
    return total === 1
      ? t('shell.newTrip.peopleAddingOne')
      : t('shell.newTrip.peopleAdding', { done, total })
  }

  /** The primary button of the notice names where it goes. */
  function proceedLabel({ cover, people: notAdded }: TripNotice): string {
    if (notAdded.length > 0) return t('shell.newTrip.peopleOpen')
    return cover === null
      ? t('shell.newTrip.peopleContinue')
      : t('shell.newTrip.coverContinue')
  }

  async function retryCover(): Promise<void> {
    if (
      saving ||
      notice === null ||
      notice.cover === null ||
      form.cover === null
    ) {
      return
    }
    setAction('retry')
    try {
      await addCover(
        notice.tripId,
        form.cover,
        notice.cover.uploadedFileId,
        notice.people,
      )
    } finally {
      setAction(null)
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        // A save in flight owns the dialog: closing it would wipe the form the answer is for.
        if (saving) return
        setOpen(next)
        if (!next) {
          // The trip exists even when something did not land; the list has to show it.
          if (notice !== null) {
            void router.invalidate()
          }
          reset()
        }
      }}
    >
      <DialogTrigger asChild>
        <Button
          variant="primary"
          shape="pill"
          size={size}
          disabled={disabled}
          icon={<Plus aria-hidden strokeWidth={2.5} />}
        >
          {t('shell.nav.newTrip')}
        </Button>
      </DialogTrigger>

      <DialogContent size="md">
        <DialogHeader>
          <DialogTitle>{t('shell.newTrip.title')}</DialogTitle>
          <DialogDescription>
            {t('shell.newTrip.description')}
          </DialogDescription>
        </DialogHeader>

        <DialogBody>
          <form
            id="new-trip-form"
            className="flex flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault()
              if (form.canSave && notice === null) {
                void submit()
              }
            }}
          >
            {error === null ? null : (
              <Alert tone="danger" title={t('modules.form.saveError')}>
                {error}
              </Alert>
            )}

            {notice === null ? (
              <>
                <TripFormFields
                  form={form}
                  placeholders
                  coverProgress={coverProgress}
                />
                <fieldset disabled={form.saving} className="contents">
                  <TripPeopleField
                    value={people}
                    onChange={setPeople}
                    canInvite={canInviteToWorkspace(shell.role)}
                  />
                </fieldset>
              </>
            ) : (
              <Alert
                ref={noticeRef}
                role="group"
                aria-live="off"
                aria-label={noticeTitle(notice)}
                aria-describedby={noticeBodyId}
                tabIndex={-1}
                tone="warning"
                title={noticeTitle(notice)}
              >
                <div id={noticeBodyId} className="[overflow-wrap:anywhere]">
                  {notice.cover === null && notice.people.length === 0
                    ? t('shell.newTrip.createdBody')
                    : null}
                  {notice.cover === null ? null : (
                    <>
                      {t('shell.newTrip.coverFailed', {
                        name: notice.cover.filename,
                      })}
                      <span className="mt-1 block">{notice.cover.reason}</span>
                    </>
                  )}
                  {notice.people.length === 0 ? null : (
                    <ul className="mt-1 flex flex-col gap-1">
                      {notice.people.map((person) => (
                        <li key={person.userId} className="break-words">
                          {t(NOT_ADDED_COPY[person.reason], {
                            name: person.name,
                          })}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Alert>
            )}
          </form>
          <div aria-live="polite" aria-atomic="true" className="sr-only">
            {addingStatus}
          </div>
        </DialogBody>

        {notice === null ? (
          <DialogFooter key="create">
            <Button
              type="button"
              variant="ghost"
              shape="pill"
              disabled={saving}
              onClick={() => {
                setOpen(false)
                // Like every other way out: picks kept for the next opening would be submitted
                // even when that opening shows no picker (roster loading, failed or empty).
                reset()
              }}
            >
              {t('modules.action.cancel')}
            </Button>
            <Button
              type="submit"
              form="new-trip-form"
              variant="primary"
              shape="pill"
              disabled={!form.canSave}
              // A loading button hides its label, and the count has to be seen.
              loading={action === 'create' && adding === null}
              aria-busy={action === 'create' || undefined}
              icon={
                adding === null ? undefined : <Spinner size="sm" label={null} />
              }
              loadingLabel={
                coverProgress === null
                  ? t('shell.newTrip.creating')
                  : t('shell.newTrip.coverUploading')
              }
            >
              {adding === null
                ? t('shell.newTrip.submit')
                : addingLabel(adding)}
            </Button>
          </DialogFooter>
        ) : (
          <DialogFooter key="notice">
            {notice.cover === null ? null : (
              <Button
                type="button"
                variant="ghost"
                shape="pill"
                disabled={saving}
                loading={action === 'retry'}
                loadingLabel={
                  notice.cover.uploadedFileId === null
                    ? t('shell.newTrip.coverUploading')
                    : t('shell.editTrip.saving')
                }
                onClick={() => {
                  void retryCover()
                }}
              >
                {/* Beside a list of people the plain label would read as retrying them too. */}
                {notice.people.length === 0
                  ? t('shell.newTrip.coverRetry')
                  : t('shell.newTrip.coverRetryOnly')}
              </Button>
            )}
            <Button
              type="button"
              variant="primary"
              shape="pill"
              disabled={saving}
              loading={action === 'continue'}
              loadingLabel={proceedLabel(notice)}
              onClick={() => {
                setAction('continue')
                void finish(notice.tripId, notice.people.length > 0).finally(
                  () => {
                    setAction(null)
                  },
                )
              }}
            >
              {proceedLabel(notice)}
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  )
}
