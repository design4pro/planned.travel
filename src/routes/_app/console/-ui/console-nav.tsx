/**
 * The console's section index.
 *
 * Modelled on `src/routes/_app/-ui/settings-nav.tsx`, down to the `data-[status=active]` treatment,
 * so the two administrative shells in the product read as one design rather than two.
 *
 * **`to` is a local literal union, and that is deliberate.** The product's own navigation model in
 * `src/components/layout/nav-model.ts` declares a closed four-member destination union, and both the
 * segmented control in the top bar and the bottom bar on a phone consume it; widening that union to
 * fit a console section would widen what the product's own navigation accepts, for no product
 * reason. The union below is this file's, it type-checks against the generated route tree exactly as
 * the settings one does, and nothing outside this directory can be changed by editing it.
 *
 * **Sections a role cannot reach are absent rather than disabled.** `docs/ACCESS.md` §2.3 puts
 * `user:*` and `session:*` in the `admin` column alone, so a `curator` has no accounts surface at
 * all — not a greyed one. A disabled tab advertises a capability and then refuses it, which is the
 * shape of an upsell rather than of a permission model.
 */

import { Link } from '@tanstack/react-router'
import { Building2, Castle, Gauge, LayoutDashboard, Users } from 'lucide-react'

import { cn } from '#/lib/cn'
import { useTranslate } from '#/lib/i18n'

import type { ConsoleAccess } from '../-server/access'
import type { MessageKey } from '#/lib/i18n'
import type { LucideIcon } from 'lucide-react'

/** `to` is a param-free literal from the router's own path union. */
interface ConsoleSectionLink {
  readonly to:
    | '/console'
    | '/console/users'
    | '/console/sandcastle'
    | '/console/providers'
    | '/console/workspaces'
  readonly labelKey: MessageKey
  readonly descriptionKey: MessageKey
  readonly icon: LucideIcon
  /** Only the index entry must match exactly; the rest own their subtrees. */
  readonly exact?: boolean
  /**
   * Which standing this section needs, named as the capability flag itself rather than as a word
   * this file would then have to map onto one. A third section is what made that mapping a liability
   * — a two-way ternary silently sends every unrecognised value down its else branch.
   *
   * `Omit<ConsoleAccess, 'role'>` widens with every flag added there, which is why a fourth section
   * needed no change here beyond its own entry: a flag that exists is nameable, and one that does
   * not fails `tsc`.
   */
  readonly needs: keyof Omit<ConsoleAccess, 'role'>
}

const SECTIONS: ReadonlyArray<ConsoleSectionLink> = [
  {
    to: '/console',
    labelKey: 'console.nav.overview',
    descriptionKey: 'console.nav.overview.description',
    icon: LayoutDashboard,
    exact: true,
    needs: 'canCurate',
  },
  {
    to: '/console/users',
    labelKey: 'console.nav.accounts',
    descriptionKey: 'console.nav.accounts.description',
    icon: Users,
    needs: 'canManageUsers',
  },
  {
    to: '/console/sandcastle',
    labelKey: 'console.nav.runs',
    descriptionKey: 'console.nav.runs.description',
    icon: Castle,
    needs: 'canSeeRuns',
  },
  {
    to: '/console/providers',
    labelKey: 'console.nav.providers',
    descriptionKey: 'console.nav.providers.description',
    icon: Gauge,
    needs: 'canSeeProviders',
  },
  {
    to: '/console/workspaces',
    labelKey: 'console.nav.workspaces',
    descriptionKey: 'console.nav.workspaces.description',
    icon: Building2,
    needs: 'canSeeWorkspaces',
  },
]

const ITEM_CLASS = cn(
  'group flex items-center gap-2.5 rounded-lg px-3 py-2.5 whitespace-nowrap focus-ring',
  'transition-colors duration-base ease-out-quint',
  'text-ink-2 hover:bg-hover hover:text-ink',
  'data-[status=active]:bg-surface data-[status=active]:text-ink data-[status=active]:shadow-card',
  'lg:whitespace-normal',
)

const ICON_CLASS =
  'size-4 shrink-0 text-ink-4 transition-colors duration-base ease-out-quint group-data-[status=active]:text-brand'

export function ConsoleNav({ access }: { access: ConsoleAccess }) {
  const t = useTranslate()
  const visible = SECTIONS.filter((section) => access[section.needs])

  return (
    <nav aria-label={t('console.nav.label')} className="min-w-0">
      <ul className="scrollbar-none -mx-1 flex gap-2 overflow-x-auto px-1 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
        {visible.map((section) => (
          <li key={section.to} className="shrink-0 lg:min-w-0 lg:shrink">
            <Link
              to={section.to}
              activeOptions={{ exact: section.exact ?? false }}
              className={ITEM_CLASS}
            >
              <section.icon aria-hidden className={ICON_CLASS} />
              <span className="min-w-0">
                <span className="block truncate text-label font-semibold">
                  {t(section.labelKey)}
                </span>
                <span className="hidden truncate text-caption text-ink-3 lg:block">
                  {t(section.descriptionKey)}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
