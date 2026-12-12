/**
 * "Start a collection". It follows the same contract as `NewTripDialog`: validate on the client for
 * feedback, validate again on the server for truth, invalidate the router on success, then navigate
 * into the thing that was just created.
 */
import { useState } from 'react'
import { useNavigate, useRouter } from '@tanstack/react-router'
import { Plus } from 'lucide-react'
import { toast } from 'sonner'

import { SwatchPicker } from '#/components/modules/shared'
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
  Textarea,
} from '#/components/ui'
import { creationError } from '#/lib/creation-error'
import { useTranslate } from '#/lib/i18n'
import { REQUIRED_DEFAULT, REQUIRED_SWATCHES } from '#/lib/swatches'
import { hasVisibleCharacter } from '#/lib/workspace-name'

export function NewCollectionDialog({
  create,
  size = 'sm',
}: {
  create: (input: {
    name: string
    description: string
    colour: string
  }) => Promise<{ readonly collectionId: string }>
  size?: 'sm' | 'md'
}) {
  const t = useTranslate()
  const router = useRouter()
  const navigate = useNavigate()

  const [open, setOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [colour, setColour] = useState(REQUIRED_DEFAULT)

  const canSave = hasVisibleCharacter(name) && !saving

  function reset(): void {
    setName('')
    setDescription('')
    setColour(REQUIRED_DEFAULT)
    setError(null)
  }

  async function submit(): Promise<void> {
    setSaving(true)
    setError(null)
    try {
      const { collectionId } = await create({
        name: name.trim(),
        description: description.trim(),
        colour,
      })
      await router.invalidate()
      setOpen(false)
      reset()
      toast.success(t('shell.newCollection.created'), {
        description: t('shell.newCollection.createdBody'),
      })
      await navigate({
        to: '/collections/$collectionId',
        params: { collectionId },
      })
    } catch (cause) {
      setError(creationError(cause, t('shell.newCollection.error')))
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
          variant="primary"
          shape="pill"
          size={size}
          icon={<Plus aria-hidden strokeWidth={2.5} />}
        >
          {t('shell.newCollection.trigger')}
        </Button>
      </DialogTrigger>

      <DialogContent size="md">
        <DialogHeader>
          <DialogTitle>{t('shell.newCollection.title')}</DialogTitle>
          <DialogDescription>
            {t('shell.newCollection.description')}
          </DialogDescription>
        </DialogHeader>

        <DialogBody>
          <form
            id="new-collection-form"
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
              label={t('modules.field.name')}
              required
              error={
                name !== '' && !hasVisibleCharacter(name)
                  ? t('shell.validation.visibleName')
                  : undefined
              }
            >
              <Input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder={t('shell.newCollection.namePlaceholder')}
                maxLength={120}
                autoComplete="off"
                required
              />
            </Field>

            <Field label={t('modules.files.field.description')}>
              <Textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder={t('shell.newCollection.descriptionHint')}
                maxLength={2000}
                rows={3}
              />
            </Field>

            <SwatchPicker
              value={colour}
              onChange={setColour}
              legend={t('modules.colour.legend')}
              /* `collections.colour` is `notNull`, so there is no "no colour"
                 to offer and the palette ends on the neutral instead. */
              swatches={REQUIRED_SWATCHES}
            />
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
            form="new-collection-form"
            variant="primary"
            shape="pill"
            disabled={!canSave}
            loading={saving}
            loadingLabel={t('shell.newCollection.creating')}
          >
            {t('shell.newCollection.submit')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
