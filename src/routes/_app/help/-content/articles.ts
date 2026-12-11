import type { HelpArticle } from './types'

/**
 * The articles in the order the contents show them. Every key is spelled as a
 * whole literal: the catalogue coverage test counts that as the key's reader.
 *
 * An article describes only what the product does today. An `anchor` is the slug
 * of the heading's English text, stored so a shared link survives translation.
 */
export const ARTICLES: ReadonlyArray<HelpArticle> = [
  {
    slug: 'getting-started',
    title: 'settings.help.article.getting-started.title',
    summary: 'settings.help.article.getting-started.summary',
    blocks: [
      {
        kind: 'paragraph',
        text: 'settings.help.article.getting-started.intro',
      },

      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.getting-started.workspace.heading',
        anchor: 'your-workspace-and-your-trips',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.getting-started.workspace.body',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.getting-started.workspace.switch',
      },

      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.getting-started.trip.heading',
        anchor: 'starting-a-trip',
      },
      {
        kind: 'steps',
        items: [
          {
            title: 'settings.help.article.getting-started.trip.open.title',
            detail: 'settings.help.article.getting-started.trip.open.detail',
          },
          {
            title: 'settings.help.article.getting-started.trip.new.title',
            detail: 'settings.help.article.getting-started.trip.new.detail',
          },
          {
            title: 'settings.help.article.getting-started.trip.create.title',
            detail: 'settings.help.article.getting-started.trip.create.detail',
          },
        ],
      },
      {
        kind: 'callout',
        tone: 'info',
        title: 'settings.help.article.getting-started.trip.undated.title',
        text: 'settings.help.article.getting-started.trip.undated.body',
      },

      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.getting-started.around.heading',
        anchor: 'finding-your-way-around',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.getting-started.around.body',
      },
      {
        kind: 'list',
        ordered: false,
        items: [
          'settings.help.article.getting-started.around.trips',
          'settings.help.article.getting-started.around.vacay',
          'settings.help.article.getting-started.around.atlas',
          'settings.help.article.getting-started.around.journey',
        ],
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.getting-started.around.tabs',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.getting-started.around.menu',
      },

      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.getting-started.next.heading',
        anchor: 'where-to-go-next',
      },
      {
        kind: 'link',
        to: { article: 'planning-a-trip-day-by-day' },
        label: 'settings.help.article.getting-started.next.planning.label',
        description:
          'settings.help.article.getting-started.next.planning.description',
      },
      {
        kind: 'link',
        to: { article: 'money-and-who-owes-what' },
        label: 'settings.help.article.getting-started.next.money.label',
        description:
          'settings.help.article.getting-started.next.money.description',
      },
      {
        kind: 'link',
        to: { article: 'packing-lists' },
        label: 'settings.help.article.getting-started.next.packing.label',
        description:
          'settings.help.article.getting-started.next.packing.description',
      },
      {
        kind: 'link',
        to: { article: 'sharing-a-trip' },
        label: 'settings.help.article.getting-started.next.sharing.label',
        description:
          'settings.help.article.getting-started.next.sharing.description',
      },
      {
        kind: 'link',
        to: { article: 'your-account-and-security' },
        label: 'settings.help.article.getting-started.next.account.label',
        description:
          'settings.help.article.getting-started.next.account.description',
      },
      {
        kind: 'link',
        to: { article: 'keyboard-shortcuts' },
        label: 'settings.help.article.getting-started.next.shortcuts.label',
        description:
          'settings.help.article.getting-started.next.shortcuts.description',
      },
      {
        kind: 'link',
        to: { article: 'plans-and-billing' },
        label: 'settings.help.article.getting-started.next.billing.label',
        description:
          'settings.help.article.getting-started.next.billing.description',
      },
      {
        kind: 'link',
        to: '/trips',
        label: 'settings.help.article.getting-started.next.trips.label',
        description:
          'settings.help.article.getting-started.next.trips.description',
      },
      {
        kind: 'link',
        to: '/settings',
        label: 'settings.help.article.getting-started.next.settings.label',
        description:
          'settings.help.article.getting-started.next.settings.description',
      },
    ],
  },
  {
    slug: 'planning-a-trip-day-by-day',
    title: 'settings.help.article.planning-a-trip-day-by-day.title',
    summary: 'settings.help.article.planning-a-trip-day-by-day.summary',
    blocks: [
      {
        kind: 'paragraph',
        text: 'settings.help.article.planning-a-trip-day-by-day.intro',
      },
      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.planning-a-trip-day-by-day.days.heading',
        anchor: 'days-and-stops',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.planning-a-trip-day-by-day.days.body',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.planning-a-trip-day-by-day.days.waiting',
      },
      {
        kind: 'callout',
        tone: 'info',
        title:
          'settings.help.article.planning-a-trip-day-by-day.days.roles.title',
        text: 'settings.help.article.planning-a-trip-day-by-day.days.roles.body',
      },
      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.planning-a-trip-day-by-day.add.heading',
        anchor: 'adding-a-place',
      },
      {
        kind: 'steps',
        items: [
          {
            title:
              'settings.help.article.planning-a-trip-day-by-day.add.open.title',
            detail:
              'settings.help.article.planning-a-trip-day-by-day.add.open.detail',
          },
          {
            title:
              'settings.help.article.planning-a-trip-day-by-day.add.name.title',
            detail:
              'settings.help.article.planning-a-trip-day-by-day.add.name.detail',
          },
          {
            title:
              'settings.help.article.planning-a-trip-day-by-day.add.day.title',
            detail:
              'settings.help.article.planning-a-trip-day-by-day.add.day.detail',
          },
        ],
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.planning-a-trip-day-by-day.add.map',
      },
      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.planning-a-trip-day-by-day.move.heading',
        anchor: 'moving-things-between-days',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.planning-a-trip-day-by-day.move.drag',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.planning-a-trip-day-by-day.move.once',
      },
      {
        kind: 'shortcut',
        keys: ['Space'],
        description:
          'settings.help.article.planning-a-trip-day-by-day.move.keys',
      },
      {
        kind: 'callout',
        tone: 'warning',
        title:
          'settings.help.article.planning-a-trip-day-by-day.move.timed.title',
        text: 'settings.help.article.planning-a-trip-day-by-day.move.timed.body',
      },
      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.planning-a-trip-day-by-day.notes.heading',
        anchor: 'notes',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.planning-a-trip-day-by-day.notes.body',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.planning-a-trip-day-by-day.notes.fields',
      },
      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.planning-a-trip-day-by-day.bookings.heading',
        anchor: 'reservations-and-transport-in-the-day',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.planning-a-trip-day-by-day.bookings.detail',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.planning-a-trip-day-by-day.bookings.transport',
      },
    ],
  },
  {
    slug: 'money-and-who-owes-what',
    title: 'settings.help.article.money-and-who-owes-what.title',
    summary: 'settings.help.article.money-and-who-owes-what.summary',
    blocks: [
      {
        kind: 'paragraph',
        text: 'settings.help.article.money-and-who-owes-what.intro',
      },
      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.money-and-who-owes-what.expense.heading',
        anchor: 'recording-an-expense',
      },
      {
        kind: 'steps',
        items: [
          {
            title:
              'settings.help.article.money-and-who-owes-what.expense.add.title',
            detail:
              'settings.help.article.money-and-who-owes-what.expense.add.detail',
          },
          {
            title:
              'settings.help.article.money-and-who-owes-what.expense.what.title',
            detail:
              'settings.help.article.money-and-who-owes-what.expense.what.detail',
          },
          {
            title:
              'settings.help.article.money-and-who-owes-what.expense.payer.title',
            detail:
              'settings.help.article.money-and-who-owes-what.expense.payer.detail',
          },
        ],
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.money-and-who-owes-what.expense.change',
      },
      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.money-and-who-owes-what.split.heading',
        anchor: 'splitting-it',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.money-and-who-owes-what.split.body',
      },
      {
        kind: 'list',
        ordered: false,
        items: [
          'settings.help.article.money-and-who-owes-what.split.equal',
          'settings.help.article.money-and-who-owes-what.split.exact',
          'settings.help.article.money-and-who-owes-what.split.shares',
          'settings.help.article.money-and-who-owes-what.split.percent',
        ],
      },
      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.money-and-who-owes-what.currency.heading',
        anchor: 'currencies',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.money-and-who-owes-what.currency.budget',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.money-and-who-owes-what.currency.receipt',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.money-and-who-owes-what.currency.display',
      },
      {
        kind: 'callout',
        tone: 'info',
        title:
          'settings.help.article.money-and-who-owes-what.currency.rebase.title',
        text: 'settings.help.article.money-and-who-owes-what.currency.rebase.body',
      },
      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.money-and-who-owes-what.settle.heading',
        anchor: 'settling-up',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.money-and-who-owes-what.settle.body',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.money-and-who-owes-what.settle.record',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.money-and-who-owes-what.settle.fix',
      },
      {
        kind: 'callout',
        tone: 'info',
        title:
          'settings.help.article.money-and-who-owes-what.settle.money.title',
        text: 'settings.help.article.money-and-who-owes-what.settle.money.body',
      },
      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.money-and-who-owes-what.roles.heading',
        anchor: 'who-can-change-costs',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.money-and-who-owes-what.roles.write',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.money-and-who-owes-what.roles.read',
      },
    ],
  },
  {
    slug: 'packing-lists',
    title: 'settings.help.article.packing-lists.title',
    summary: 'settings.help.article.packing-lists.summary',
    blocks: [
      { kind: 'paragraph', text: 'settings.help.article.packing-lists.intro' },
      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.packing-lists.packs.heading',
        anchor: 'packs-and-to-dos',
      },
      {
        kind: 'steps',
        items: [
          {
            title: 'settings.help.article.packing-lists.packs.add.title',
            detail: 'settings.help.article.packing-lists.packs.add.detail',
          },
          {
            title: 'settings.help.article.packing-lists.packs.shape.title',
            detail: 'settings.help.article.packing-lists.packs.shape.detail',
          },
          {
            title: 'settings.help.article.packing-lists.packs.items.title',
            detail: 'settings.help.article.packing-lists.packs.items.detail',
          },
        ],
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.packing-lists.packs.groups',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.packing-lists.packs.templates',
      },
      {
        kind: 'callout',
        tone: 'info',
        title: 'settings.help.article.packing-lists.packs.roles.title',
        text: 'settings.help.article.packing-lists.packs.roles.body',
      },
      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.packing-lists.ticking.heading',
        anchor: 'ticking-things-off',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.packing-lists.ticking.body',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.packing-lists.ticking.filters',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.packing-lists.ticking.all',
      },
      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.packing-lists.copy.heading',
        anchor: 'copying-a-trip',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.packing-lists.copy.body',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.packing-lists.copy.carries',
      },
      {
        kind: 'callout',
        tone: 'info',
        title: 'settings.help.article.packing-lists.copy.stays.title',
        text: 'settings.help.article.packing-lists.copy.stays.body',
      },
    ],
  },
  {
    slug: 'sharing-a-trip',
    title: 'settings.help.article.sharing-a-trip.title',
    summary: 'settings.help.article.sharing-a-trip.summary',
    blocks: [
      { kind: 'paragraph', text: 'settings.help.article.sharing-a-trip.intro' },
      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.sharing-a-trip.members.heading',
        anchor: 'trip-members-and-their-roles',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.sharing-a-trip.members.body',
      },
      {
        kind: 'list',
        ordered: false,
        items: [
          'settings.help.article.sharing-a-trip.members.owner',
          'settings.help.article.sharing-a-trip.members.editor',
          'settings.help.article.sharing-a-trip.members.viewer',
        ],
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.sharing-a-trip.members.add',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.sharing-a-trip.members.change',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.sharing-a-trip.members.link',
      },
      {
        kind: 'callout',
        tone: 'info',
        title: 'settings.help.article.sharing-a-trip.members.workspace.title',
        text: 'settings.help.article.sharing-a-trip.members.workspace.body',
      },
      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.sharing-a-trip.guests.heading',
        anchor: 'guests',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.sharing-a-trip.guests.body',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.sharing-a-trip.guests.add',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.sharing-a-trip.guests.manage',
      },
      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.sharing-a-trip.visibility.heading',
        anchor: 'who-can-see-a-trip',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.sharing-a-trip.visibility.private',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.sharing-a-trip.visibility.workspace',
      },
      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.sharing-a-trip.leaving.heading',
        anchor: 'leaving-a-trip',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.sharing-a-trip.leaving.body',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.sharing-a-trip.leaving.private',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.sharing-a-trip.leaving.costs',
      },
      {
        kind: 'callout',
        tone: 'warning',
        title: 'settings.help.article.sharing-a-trip.leaving.owner.title',
        text: 'settings.help.article.sharing-a-trip.leaving.owner.body',
      },
    ],
  },
  {
    slug: 'your-account-and-security',
    title: 'settings.help.article.your-account-and-security.title',
    summary: 'settings.help.article.your-account-and-security.summary',
    blocks: [
      {
        kind: 'paragraph',
        text: 'settings.help.article.your-account-and-security.intro',
      },
      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.your-account-and-security.profile.heading',
        anchor: 'your-profile',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.your-account-and-security.profile.body',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.your-account-and-security.profile.regional',
      },
      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.your-account-and-security.preferences.heading',
        anchor: 'language-appearance-and-notifications',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.your-account-and-security.preferences.language',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.your-account-and-security.preferences.appearance',
      },
      {
        kind: 'list',
        ordered: false,
        items: [
          'settings.help.article.your-account-and-security.preferences.theme',
          'settings.help.article.your-account-and-security.preferences.layout',
          'settings.help.article.your-account-and-security.preferences.motion',
          'settings.help.article.your-account-and-security.preferences.map',
          'settings.help.article.your-account-and-security.preferences.codes',
        ],
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.your-account-and-security.preferences.notifications',
      },
      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.your-account-and-security.security.heading',
        anchor: 'signing-in-and-security',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.your-account-and-security.security.body',
      },
      {
        kind: 'list',
        ordered: false,
        items: [
          'settings.help.article.your-account-and-security.security.password',
          'settings.help.article.your-account-and-security.security.two-factor',
          'settings.help.article.your-account-and-security.security.passkeys',
        ],
      },
      {
        kind: 'callout',
        tone: 'info',
        title:
          'settings.help.article.your-account-and-security.security.backup.title',
        text: 'settings.help.article.your-account-and-security.security.backup.body',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.your-account-and-security.security.sessions',
      },
      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.your-account-and-security.workspace.heading',
        anchor: 'your-workspace',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.your-account-and-security.workspace.body',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.your-account-and-security.workspace.settings',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.your-account-and-security.workspace.invite',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.your-account-and-security.workspace.leave',
      },
      {
        kind: 'callout',
        tone: 'warning',
        title:
          'settings.help.article.your-account-and-security.workspace.owner.title',
        text: 'settings.help.article.your-account-and-security.workspace.owner.body',
      },
    ],
  },
  {
    slug: 'keyboard-shortcuts',
    title: 'settings.help.article.keyboard-shortcuts.title',
    summary: 'settings.help.article.keyboard-shortcuts.summary',
    blocks: [
      {
        kind: 'paragraph',
        text: 'settings.help.article.keyboard-shortcuts.intro',
      },
      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.keyboard-shortcuts.conv.heading',
        anchor: 'writing-in-a-conversation',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.keyboard-shortcuts.conv.body',
      },
      {
        kind: 'shortcut',
        keys: ['Enter'],
        description: 'settings.help.article.keyboard-shortcuts.conv.send',
      },
      {
        kind: 'shortcut',
        keys: ['Shift', 'Enter'],
        description: 'settings.help.article.keyboard-shortcuts.conv.line',
      },
      {
        kind: 'shortcut',
        keys: ['Esc'],
        description: 'settings.help.article.keyboard-shortcuts.conv.cancel',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.keyboard-shortcuts.conv.touch',
      },
      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.keyboard-shortcuts.planner.heading',
        anchor: 'moving-things-in-the-planner',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.keyboard-shortcuts.planner.body',
      },
      {
        kind: 'shortcut',
        keys: ['Space'],
        description: 'settings.help.article.keyboard-shortcuts.planner.lift',
      },
      {
        kind: 'shortcut',
        keys: ['Arrow keys'],
        description: 'settings.help.article.keyboard-shortcuts.planner.move',
      },
      {
        kind: 'shortcut',
        keys: ['Esc'],
        description: 'settings.help.article.keyboard-shortcuts.planner.putback',
      },
      {
        kind: 'shortcut',
        keys: ['Esc'],
        description: 'settings.help.article.keyboard-shortcuts.planner.escape',
      },
      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.keyboard-shortcuts.map.heading',
        anchor: 'the-map-and-its-lists',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.keyboard-shortcuts.map.list',
      },
      {
        kind: 'shortcut',
        keys: ['Arrow keys'],
        description: 'settings.help.article.keyboard-shortcuts.map.arrows',
      },
      {
        kind: 'shortcut',
        keys: ['Page Up'],
        description: 'settings.help.article.keyboard-shortcuts.map.page',
      },
      {
        kind: 'shortcut',
        keys: ['Home'],
        description: 'settings.help.article.keyboard-shortcuts.map.home',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.keyboard-shortcuts.map.type',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.keyboard-shortcuts.map.bars',
      },
      {
        kind: 'shortcut',
        keys: ['Arrow keys'],
        description: 'settings.help.article.keyboard-shortcuts.map.bars.arrows',
      },
      {
        kind: 'shortcut',
        keys: ['Home'],
        description: 'settings.help.article.keyboard-shortcuts.map.bars.ends',
      },
    ],
  },
  {
    slug: 'plans-and-billing',
    title: 'settings.help.article.plans-and-billing.title',
    summary: 'settings.help.article.plans-and-billing.summary',
    blocks: [
      {
        kind: 'paragraph',
        text: 'settings.help.article.plans-and-billing.intro',
      },
      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.plans-and-billing.read.heading',
        anchor: 'reading-your-plan-and-its-limits',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.plans-and-billing.read.body',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.plans-and-billing.read.live',
      },
      {
        kind: 'callout',
        tone: 'info',
        title: 'settings.help.article.plans-and-billing.read.role.title',
        text: 'settings.help.article.plans-and-billing.read.role.body',
      },
      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.plans-and-billing.change.heading',
        anchor: 'changing-plan',
      },
      {
        kind: 'steps',
        items: [
          {
            title:
              'settings.help.article.plans-and-billing.change.interval.title',
            detail:
              'settings.help.article.plans-and-billing.change.interval.detail',
          },
          {
            title:
              'settings.help.article.plans-and-billing.change.members.title',
            detail:
              'settings.help.article.plans-and-billing.change.members.detail',
          },
          {
            title:
              'settings.help.article.plans-and-billing.change.choose.title',
            detail:
              'settings.help.article.plans-and-billing.change.choose.detail',
          },
        ],
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.plans-and-billing.change.confirm',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.plans-and-billing.change.code',
      },
      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.plans-and-billing.pay.heading',
        anchor: 'managing-payment',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.plans-and-billing.pay.body',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.plans-and-billing.pay.none',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.plans-and-billing.pay.orders',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.plans-and-billing.pay.failed',
      },
    ],
  },
]
