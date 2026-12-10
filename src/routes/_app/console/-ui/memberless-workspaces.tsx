/** The list of memberless workspaces, and the one-at-a-time deletion of each. */
import { Building2, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'

import { Badge, Button, EmptyState, Field, Input } from '#/components/ui'
import { useI18n, useTranslate } from '#/lib/i18n'
import { deleteMemberlessWorkspaceFn } from '../-server/workspaces'
import { ConsoleActionDialog } from './action-dialog'
import { Panel, PanelRow } from '../../-ui/scaffold'

import type { MemberlessWorkspacesPage } from '../-server/workspaces'

type Workspace = MemberlessWorkspacesPage['workspaces'][number]

export function MemberlessWorkspaces({
  workspaces,
  canDelete,
  hasMore,
  onLoadMore,
  onDeleted,
}: {
  workspaces: ReadonlyArray<Workspace>
  canDelete: boolean
  hasMore: boolean
  onLoadMore: () => Promise<void>
  onDeleted: () => Promise<void>
}) {
  const t = useTranslate()
  const [loading, setLoading] = useState(false)
  const [failed, setFailed] = useState(false)

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <p className="text-caption text-ink-3">
        {t('console.workspaces.description')}
      </p>
      {workspaces.length === 0 ? (
        <EmptyState
          icon={<Building2 aria-hidden />}
          title={t('console.workspaces.empty.title')}
          description={t('console.workspaces.empty.body')}
        />
      ) : (
        <Panel
          label={t('console.workspaces.title')}
          flush
          footer={
            hasMore ? (
              <div className="flex flex-col items-start gap-2 px-5 py-3">
                <Button
                  type="button"
                  variant="secondary"
                  loading={loading}
                  loadingLabel={t('ui.status.loading')}
                  onClick={() => {
                    setLoading(true)
                    setFailed(false)
                    onLoadMore()
                      .catch(() => {
                        setFailed(true)
                      })
                      .finally(() => {
                        setLoading(false)
                      })
                  }}
                >
                  {t('console.workspaces.more')}
                </Button>
                {failed ? (
                  <p role="alert" className="text-caption text-danger">
                    {t('console.workspaces.error.title')}
                  </p>
                ) : null}
              </div>
            ) : undefined
          }
        >
          {workspaces.map((workspace) => (
            <WorkspaceRow
              key={workspace.organizationId}
              workspace={workspace}
              canDelete={canDelete}
              onDeleted={onDeleted}
            />
          ))}
        </Panel>
      )}
    </div>
  )
}

function WorkspaceRow({
  workspace,
  canDelete,
  onDeleted,
}: {
  workspace: Workspace
  canDelete: boolean
  onDeleted: () => Promise<void>
}) {
  const t = useTranslate()
  const { locale } = useI18n()
  const id = workspace.organizationId

  return (
    <PanelRow className="flex-wrap">
      <span className="flex min-w-0 flex-1 basis-56 flex-col gap-1">
        <bdi className="font-mono text-label text-ink [overflow-wrap:anywhere]">
          {id}
        </bdi>
        <span className="flex flex-wrap items-center gap-2 text-caption text-ink-3">
          {t('console.workspaces.created', {
            date: new Date(workspace.createdAt).toLocaleDateString(locale, {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
              timeZone: 'UTC',
            }),
          })}
          {workspace.plan === null ? (
            <span>{t('console.workspaces.subscription.none')}</span>
          ) : (
            // Stored codes, shown as the audit log records them.
            <Badge tone="neutral">
              <bdi>{`${workspace.plan} · ${workspace.status ?? ''}`}</bdi>
            </Badge>
          )}
        </span>
      </span>
      {canDelete ? (
        <DeleteWorkspaceDialog organizationId={id} onDeleted={onDeleted} />
      ) : null}
    </PanelRow>
  )
}

function DeleteWorkspaceDialog({
  organizationId,
  onDeleted,
}: {
  organizationId: string
  onDeleted: () => Promise<void>
}) {
  const t = useTranslate()
  const [open, setOpen] = useState(false)
  const [typed, setTyped] = useState('')
  const [requestRef, setRequestRef] = useState('')

  return (
    <>
      <Button
        type="button"
        variant="secondary"
        aria-label={t('console.workspaces.delete.label', {
          id: organizationId,
        })}
        onClick={() => {
          setTyped('')
          setRequestRef('')
          setOpen(true)
        }}
      >
        <Trash2 aria-hidden className="size-4" />
        {t('console.workspaces.delete')}
      </Button>
      <ConsoleActionDialog
        open={open}
        onOpenChange={setOpen}
        title={t('console.workspaces.delete.title')}
        description={t('console.workspaces.delete.body', {
          id: organizationId,
        })}
        confirmLabel={t('console.workspaces.delete.confirm')}
        confirmVariant="danger"
        confirmDisabled={
          typed.trim() !== organizationId || requestRef.trim() === ''
        }
        onConfirm={async () => {
          await deleteMemberlessWorkspaceFn({
            data: {
              organizationId,
              confirmOrganizationId: typed.trim(),
              requestRef: requestRef.trim(),
            },
          })
          toast.success(t('console.workspaces.delete.started'))
          await onDeleted()
        }}
      >
        <Field label={t('console.workspaces.delete.id')} required>
          <Input
            value={typed}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            dir="ltr"
            onChange={(event) => {
              setTyped(event.currentTarget.value)
            }}
          />
        </Field>
        <Field
          label={t('console.workspaces.delete.ref')}
          hint={t('console.workspaces.delete.ref.hint')}
          required
        >
          <Input
            value={requestRef}
            maxLength={280}
            autoComplete="off"
            onChange={(event) => {
              setRequestRef(event.currentTarget.value)
            }}
          />
        </Field>
      </ConsoleActionDialog>
    </>
  )
}
