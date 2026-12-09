import { useEffect, useState } from 'react'
import { Button, Skeleton } from '#/components/ui'
import { authRequestFailure, backupCodeCount } from '#/lib/auth/client'
import { useLocale, useTranslate } from '#/lib/i18n'
import { formatNumber } from '../../-lib/format'
import { TwoFactorPasswordDialog } from './two-factor-password-dialog'
import type { AuthFailure, FactorProof } from '#/lib/auth/client'

type BackupCount =
  | { status: 'loading' }
  | { status: 'ready'; remaining: number }
  | { status: 'failed' }
  | { status: 'stale' }

/**
 * The remaining count lives in this component's state alone: never in a query cache, storage or a
 * URL, so it disappears with the screen. A failed or expired read is never shown as zero.
 */
function useBackupCount() {
  const [state, setState] = useState<BackupCount>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    let active = true
    backupCodeCount().then(
      (remaining) => {
        if (active) setState({ status: 'ready', remaining })
      },
      (cause: unknown) => {
        if (!active) return
        const failure = authRequestFailure(cause)
        setState({
          status:
            failure.code === 'FACTOR_FRESH_SESSION_REQUIRED' ||
            failure.status === 401
              ? 'stale'
              : 'failed',
        })
      },
    )
    return () => {
      active = false
    }
  }, [attempt])
  // Freshness is five minutes from sign-in and is never renewed, so a count read near its end must
  // not outlive it: re-read quietly and clear on expiry; other failures keep the last good count.
  const ready = state.status === 'ready'
  useEffect(() => {
    if (!ready) return
    let active = true
    const timer = window.setInterval(() => {
      backupCodeCount().then(
        (remaining) => {
          if (active) setState({ status: 'ready', remaining })
        },
        (cause: unknown) => {
          const failure = authRequestFailure(cause)
          if (
            active &&
            (failure.code === 'FACTOR_FRESH_SESSION_REQUIRED' ||
              failure.status === 401)
          )
            setState({ status: 'stale' })
        },
      )
    }, 30000)
    return () => {
      active = false
      window.clearInterval(timer)
    }
  }, [ready])
  return {
    state,
    retry() {
      setState({ status: 'loading' })
      setAttempt((value) => value + 1)
    },
  }
}

/** How many backup codes remain, and the possession-gated way to replace them. */
export function TwoFactorBackupCodes({
  onConfirm,
  focusReplacement,
  onSignIn,
  signingIn,
}: {
  onConfirm: (
    password: string,
    proof: FactorProof,
  ) => Promise<AuthFailure | null>
  focusReplacement: () => void
  onSignIn: () => void
  signingIn: boolean
}) {
  const t = useTranslate()
  const locale = useLocale()
  const { state, retry } = useBackupCount()
  const empty = state.status === 'ready' && state.remaining === 0
  let message = ''
  if (state.status === 'loading')
    message = t('settings.twoFactor.codes.checking')
  if (state.status === 'failed') message = t('settings.twoFactor.codes.failed')
  if (state.status === 'stale') message = t('settings.twoFactor.codes.stale')
  if (state.status === 'ready')
    message = empty
      ? t('settings.twoFactor.codes.none')
      : t('settings.twoFactor.codes.remaining', {
          count: state.remaining,
          value: formatNumber(state.remaining, locale),
        })
  return (
    <div className="flex flex-col gap-3">
      <div role="status" aria-busy={state.status === 'loading'}>
        {state.status === 'loading' ? (
          <>
            <Skeleton className="h-6 w-56 max-w-full" />
            <span className="sr-only">{message}</span>
          </>
        ) : (
          <p>{message}</p>
        )}
      </div>
      {state.status === 'failed' ? (
        <Button variant="secondary" className="self-start" onClick={retry}>
          {t('settings.passkeys.error.retry')}
        </Button>
      ) : null}
      {state.status === 'stale' ? (
        <Button className="self-start" loading={signingIn} onClick={onSignIn}>
          {t('auth.login.submit')}
        </Button>
      ) : null}
      {state.status === 'stale' ? null : (
        <TwoFactorPasswordDialog
          action={t(
            empty
              ? 'settings.twoFactor.codes.generate'
              : 'settings.twoFactor.replace.action',
          )}
          emphasis={empty}
          title={t('settings.twoFactor.replace.title')}
          body={t('settings.twoFactor.replace.body')}
          confirm={t('settings.twoFactor.replace.confirm')}
          pending={t('settings.twoFactor.replace.pending')}
          onConfirm={onConfirm}
          focusReplacement={focusReplacement}
        />
      )}
    </div>
  )
}
