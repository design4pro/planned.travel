/**
 * Everything the settings module says, in the source locale.
 *
 * `docs/SPEC.md` §8 fixes the shape: one flat object of keys, default-exported,
 * at `messages/<locale>/<namespace>.ts`. A screen reads a key as
 * `t('settings.<key>')`, and `../../types.ts` derives the key union from this
 * file — so a typo here is a compile error at the call site rather than English
 * leaking onto a Polish screen (§8.2 bans the silent fallback outright).
 *
 * **What is here.** Every word the settings routes and the settings
 * section index put on the screen: headings, hints, option labels, badge text,
 * toast copy and the accessible names that only a screen reader hears. Nothing
 * in `src/routes/_app/settings/**` may hold an English literal, which is what
 * `__tests__/copy-rules.test.ts` reads off the shipped sources.
 *
 * **What is deliberately not here.**
 *
 * - *Identifiers.* An ISO currency code (`EUR`), an IANA zone's own city
 *   segment (`Europe/London` → `London`) and a BCP-47 tag are the same string in
 *   every language, and a key whose translation is byte-identical to English is
 *   what `__tests__/parity.test.ts` calls untranslated copy. They are derived in
 *   the route instead.
 * - *CLDR facts.* Month and weekday names come from `src/lib/format-tables.ts`,
 *   frozen against the workerd/WebKit divergence §8.5 calls a defect. The keys
 *   below never name a month, a weekday or a language.
 * - *A locale's own name.* §8 requires a language to be named in its own
 *   language and script, so all twenty-three come from the frozen registry in
 *   `src/lib/i18n/locales.ts` and none is ever spelled in English. That rule is
 *   why the two `LOCALES` lists this file replaced — eight and five
 *   region-tagged values labelled `English (United Kingdom)` — are gone rather
 *   than translated.
 * - *Plan prices and limits.* An amount, a seat ceiling and a storage quota are
 *   facts about the product and stay in `src/lib/plans.ts`; the billing screen
 *   reads them as data and formats them for the locale. The *words* — a plan's
 *   name, its tagline, its feature bullets — are `billing.plan.<id>.*` below,
 *   because English inside an Arabic shell is exactly what §8.6 forbids. The
 *   marketing pages and the Polar product description keep reading the English
 *   in `plans.ts`, where an operator's record is what is wanted.
 *
 * **Numbers.** §8's rule on numbers inside messages: `count` picks the CLDR
 * plural branch and is never rendered. A number a reader sees arrives as
 * `{value}` — already grouped for the locale by `src/lib/format.ts` — because a
 * raw substitution prints `1234` with no separator in all twenty-three.
 */

import type { NamespaceMessages } from '../../types'

const messages = {
  'nav.releases': 'Release history',
  'nav.releases.hint': 'See what has improved',
  'releases.title': 'Release history',
  'releases.description': 'Improvements and fixes shipped in planned.travel.',
  'releases.version': 'Version {version}',
  'releases.shipped': 'Released {date}',
  'releases.updated': 'Notes updated {date}',
  'releases.features': 'Improvements',
  'releases.fixes': 'Fixes',
  'releases.empty.title': 'No release notes yet',
  'releases.empty.body': 'Published improvements and fixes will appear here.',
  'releases.error': 'Release history could not be loaded. Try again.',
  'releases.olderError':
    'Older releases could not be loaded. Your current list is still here.',
  'releases.retry': 'Retry',
  'releases.loading': 'Loading release history…',
  'releases.older': 'Show older releases',
  'releases.fallback': 'These notes are available in English.',
  'releases.loaded': {
    one: '{value} older release loaded.',
    other: '{value} older releases loaded.',
  },

  'workspace.invite.invite': 'Invite',
  'workspace.invite.resend': 'Resend',
  'workspace.invite.revoke': 'Revoke',
  'workspace.invite.confirm': 'Revoke invitation',
  'workspace.invite.expired': 'Expired',
  'workspace.invite.by': 'Invited by {name}',
  'workspace.invite.sent': 'Invitation sent',
  'workspace.invite.revoked': 'Invitation revoked',
  'workspace.invite.delivery':
    'Invitation saved, but email delivery failed. Use Resend to try again.',
  'workspace.invite.duplicate':
    'A pending invitation already exists. Use Resend.',
  'workspace.invite.existing': 'This person is already a workspace member.',
  'workspace.invite.failed':
    'Invitation unavailable. Refresh the list and try again.',
  'workspace.invite.reload': 'Refresh invitations',

  /* ------------------------------------------------------------------ shell */
  /** The settings shell's page header, above the section index. */
  'page.eyebrow': 'Account',
  'page.title': 'Settings',
  'page.description':
    'Everything about you, your workspace and how planned.travel behaves',
  /** The shell's own error boundary — a section that failed to even mount. */
  'page.error': 'Settings did not load',

  /** Accessible name for the section index, which has no visible heading. */
  'nav.label': 'Settings sections',
  'nav.profile': 'Profile',
  'nav.profile.hint': 'You, and how dates and money read',
  'nav.language': 'Language',
  'nav.language.hint': 'The language every screen speaks',
  'nav.appearance': 'Appearance',
  'nav.appearance.hint': 'Theme, motion and the map',
  'nav.security': 'Security',
  'nav.security.hint': 'Password, two-factor, passkeys',
  'nav.notifications': 'Notifications',
  'nav.notifications.hint': 'Inbox, email and push',
  'nav.workspace': 'Workspace',
  'nav.workspace.hint': 'Members and shared defaults',
  'nav.admin': 'Workspace console',
  'nav.admin.hint': 'Members, invitations and recent activity',
  'nav.billing': 'Billing',
  'nav.billing.hint': 'Plan, seats and invoices',

  /* ----------------------------------------------------------------- shared */
  'action.save': 'Save changes',
  /** The second line of every "that did not save" toast in this module. */
  'error.retryBody': 'Nothing was lost. Check your connection and try again.',
  /**
   * The three membership roles, named. `member` also stands in for an
   * invitation that carries no role, which is what the server stores when the
   * inviter took the default.
   */
  'role.owner': 'Owner',
  'role.admin': 'Admin',
  'role.member': 'Member',

  /* -------------------------------------------------- regional option labels */
  /**
   * The follow-the-workspace option of every personal override. `{value}` is
   * the workspace's own setting, already rendered.
   */
  'regional.workspaceDefault': 'Workspace default — {value}',
  /** Currency names. The ISO code beside them is derived, not translated. */
  'regional.currency.AUD': 'Australian dollar',
  'regional.currency.CAD': 'Canadian dollar',
  'regional.currency.CHF': 'Swiss franc',
  'regional.currency.EUR': 'Euro',
  'regional.currency.GBP': 'Pound sterling',
  'regional.currency.JPY': 'Japanese yen',
  'regional.currency.PLN': 'Polish złoty',
  'regional.currency.SEK': 'Swedish krona',
  'regional.currency.USD': 'US dollar',
  'regional.distance.metric': 'Kilometres',
  'regional.distance.imperial': 'Miles',

  /* ---------------------------------------------------------------- profile */
  'profile.error': 'Your profile did not load',
  'profile.account.title': 'Your account',
  'profile.account.description':
    'Your name and email come from the account you sign in with.',
  'profile.email.verified': 'Email verified',
  'profile.email.unverified': 'Email not verified',
  'profile.twoFactor.on': 'Two-factor on',
  'profile.figure.workspace': 'Workspace',
  'profile.figure.role': 'Role',
  'profile.figure.joined': 'Member since',
  /** A membership row with no joined date — an account seeded before the column. */
  'profile.figure.joinedUnknown': 'Not recorded',
  'profile.regional.title': 'Dates, money and units',
  'profile.regional.description':
    'These override the workspace defaults for you alone. Leave one on the default and it follows the workspace.',
  'profile.regional.saving': 'Saving your preferences',
  'profile.regional.saved': 'Your preferences are saved',
  'profile.regional.saveFailed': 'Your preferences were not saved',
  /**
   * The language row is a signpost, not a control: the picker has its own
   * screen because a twenty-four-option wrapped grid cannot live in a settings
   * row's fixed control column.
   */
  'profile.language.label': 'Language',
  'profile.language.hint':
    'Chosen on its own screen, where every language is written in its own script.',
  'profile.language.action': 'Change',
  'profile.timezone.label': 'Time zone',
  'profile.timezone.hint':
    'Departure and arrival times are shown against this.',
  'profile.currency.label': 'Currency',
  'profile.currency.hint':
    'New trips start in this currency; each trip can override it.',
  'profile.dateFormat.label': 'Date format',
  'profile.weekStart.label': 'Week starts on',
  'profile.weekStart.hint':
    'Applies to every calendar, including the vacay year grid.',
  'profile.distance.label': 'Distance',

  /* --------------------------------------------------------------- language */
  'language.error': 'Your language settings did not load',
  'language.section.title': 'Language',
  'language.section.description':
    'Every screen, every button and every date reads in the language you pick here — twenty-three of them, each written in its own script.',
  /** The picker's own heading, passed in because the picker never calls `t()`. */
  'language.label': 'Choose a language',
  /** The picker's twenty-fourth option: clear the override, follow the workspace. */
  'language.followWorkspace': 'Follow the workspace',
  /** The state panel above the grid, which names the locale in force. */
  'language.state.yours': 'Your language',
  'language.state.workspace': 'Supplied by the workspace',
  'language.state.hint.override':
    'Your own choice. It applies to you alone, on every device you sign in from.',
  'language.state.hint.workspace':
    'You have no language of your own, so you read whatever the workspace is set to. An owner or an admin can change that under Workspace.',
  /** `{language}` is always the native name, never an English exonym. */
  'language.saved': 'planned.travel now speaks {language}',
  'language.saveFailed': 'Your language was not changed',
  'language.saveFailedBody':
    'Nothing was lost and you are still reading {language}. Check your connection, then pick again.',
  /**
   * The other failure: the row *was* written, and only the page turning round
   * behind it was not. Telling that reader "your language was not changed"
   * would contradict both the database and the chip they are looking at, so it
   * gets its own pair of sentences — saved, not switched, reload to read it.
   */
  'language.reload.title': 'Your language is saved',
  'language.reload.body':
    'This page could not finish switching to {language}. Reload it to read the product in your new language.',
  'language.sample.title': 'How dates and numbers will read',
  'language.sample.description':
    'The same three values, written the way this language writes them.',
  'language.sample.date': 'A date',
  'language.sample.number': 'A number',
  'language.sample.money': 'An amount',
  'language.legal':
    'The terms and the privacy notice are published in English only. Everything else in the product is translated.',

  /* ------------------------------------------------------------- appearance */
  'appearance.layout.title': 'Layout',
  'appearance.layout.label': 'Wide layout',
  'appearance.layout.hint':
    'Use the full app width and align dashboard widgets with the upcoming trip. Saved in this browser only.',
  'appearance.error': 'Appearance did not load',
  'appearance.theme.title': 'Theme',
  'appearance.theme.description':
    'Both themes are designed, not inverted. Pick the one you read most comfortably.',
  'appearance.theme.light': 'Light',
  'appearance.theme.lightHint': 'Warm paper, all day',
  'appearance.theme.dark': 'Dark',
  'appearance.theme.darkHint': 'Warm charcoal, never black',
  'appearance.theme.system': 'System',
  'appearance.theme.systemHint': 'Follow the device',
  /** `{palette}` is one of the two `appearance.palette.*` words. */
  'appearance.theme.showing': 'Currently showing the {palette} palette.',
  'appearance.theme.showingSystem':
    'Currently showing the {palette} palette, following your device.',
  'appearance.palette.light': 'light',
  'appearance.palette.dark': 'dark',
  'appearance.motion.title': 'Motion and maps',
  'appearance.motion.label': 'Reduce motion',
  'appearance.motion.hint':
    "Collapses entrance animations to a simple fade. Your operating system's own reduce-motion setting is always respected as well.",
  'appearance.map.label': 'Map style',
  'appearance.map.hint': 'The basemap used on the planner and the atlas.',
  'appearance.map.workspace': 'Follow the workspace',
  'appearance.map.workspaceHint': 'Whatever the workspace owner chose.',
  'appearance.map.auto': 'Automatic',
  'appearance.map.autoHint': 'Follows your light or dark theme.',
  'appearance.map.paper': 'Paper',
  'appearance.map.paperHint': 'Warm and light, whichever theme you are in.',
  'appearance.map.charcoal': 'Charcoal',
  'appearance.map.charcoalHint': 'Warm and dark, whichever theme you are in.',
  'appearance.map.quiet': 'Quiet',
  'appearance.map.quietHint': 'No road names, so your pins read first.',
  /* The shoulder-safety switch: the bookings desk and the transports tab both obey it. */
  'appearance.privacy.title': 'On a shared screen',
  'appearance.privacy.codesLabel': 'Hide confirmation codes until I ask',
  'appearance.privacy.codesHint':
    'Booking references and confirmation numbers stay masked on the bookings desk and on transports until you click or tap one, and mask again when you move on. Prices are never hidden.',
  'appearance.saveFailed': 'That change was not stored',
  'appearance.saveFailedBody':
    'It is showing here, but the next device you sign in from will not have it.',

  /* --------------------------------------------------------------- security */
  'security.error': 'Security did not load',
  'security.unverified.title': 'Your email address is not verified yet',
  'security.unverified.body':
    'Password resets and trip invitations are sent to {email}. Verifying it is what proves the address is yours.',
  'security.unverified.action': 'Send the link again',
  'security.signin.title': 'Sign-in',
  'security.signin.description':
    'How you prove it is you. Two-factor and passkeys are both stronger than a password alone.',
  'security.email.label': 'Email address',
  'security.email.verified': 'Verified',
  'security.email.unverified': 'Unverified',
  'security.password.label': 'Password',
  'security.password.hint':
    'Change it whenever you like — you will be sent a one-time link rather than asked for the old one.',
  'security.password.action': 'Change password',
  'security.twoFactor.label': 'Two-factor authentication',
  'security.twoFactor.onHint':
    'A code from your authenticator app is asked when you sign in with your email and password, unless you trusted that browser.',
  'security.twoFactor.offHint':
    'Add a six-digit code from an authenticator app on top of your password.',
  'security.twoFactor.on': 'On',
  'security.twoFactor.off': 'Off',
  'security.twoFactor.manage': 'Manage',
  'security.twoFactor.enable': 'Turn on',
  'security.passkeys.label': 'Passkeys',
  'security.passkeys.hint':
    'Sign in with your fingerprint, your face or a security key instead of typing anything.',
  'security.passkeys.action': 'Manage passkeys',
  'security.session.title': 'This session',
  'security.session.description': 'The browser you are reading this in.',
  'security.session.label': 'Signed in as',
  'security.session.expires': 'Expires {date}',
  'security.session.expiresSoon': 'soon',
  'security.session.noExpiry': 'No expiry recorded',
  'security.signOut.label': 'Sign out',
  'security.signOut.hint':
    'Ends this session and returns you to the sign-in page. Other devices stay signed in.',
  'security.signOut.pending': 'Signing out',
  'security.signOut.failed': 'You were not signed out',
  'security.signOut.failedBody': 'Check your connection and try again.',

  /* ---------------------------------------------------------- notifications */
  'notifications.error': 'Notification settings did not load',
  'notifications.title': 'Notifications',
  'notifications.description':
    'Every switch applies to you alone. Turning one off never stops the event from happening — it only stops us telling you about it.',
  /** The matrix's caption, read by a screen reader and hidden on screen. */
  'notifications.caption': 'Which notifications reach each channel',
  'notifications.event': 'Event',
  /** One switch's accessible name: the event it belongs to, then the channel. */
  'notifications.switch': '{event} — {channel}',
  'notifications.saveFailed': 'That preference was not saved',
  'notifications.saveFailedBody':
    'The switch has been put back. Check your connection and try again.',
  'notifications.channel.in_app': 'In app',
  'notifications.channel.in_app.hint': 'The bell in the top bar',
  'notifications.channel.email': 'Email',
  'notifications.channel.email.hint': 'Sent to your sign-in address',
  'notifications.channel.push': 'Push',
  'notifications.channel.push.hint': 'On devices where you allowed it',
  /**
   * One label and one description per switchable event. The event types are
   * the stored `notifications.event_type` values, so a row written a year ago
   * still finds its copy here.
   */
  'notifications.event.trip.invited': 'Trip invitations',
  'notifications.event.trip.invited.hint':
    'Someone adds you to a trip they are planning.',
  'notifications.event.trip.updated': 'Plan changes',
  'notifications.event.trip.updated.hint':
    'A day, a stop or a date moves on a trip you are on.',
  'notifications.event.trip.starting_soon': 'Departure reminders',
  'notifications.event.trip.starting_soon.hint':
    'A nudge in the days before a trip begins.',
  'notifications.event.reservation.reminder': 'Booking reminders',
  'notifications.event.reservation.reminder.hint':
    'A stay, a table or a ticket is coming up.',
  'notifications.event.expense.added': 'New expenses',
  'notifications.event.expense.added.hint':
    'Someone logs money spent on a shared trip.',
  'notifications.event.expense.settled': 'Settled balances',
  'notifications.event.expense.settled.hint':
    'A balance you were part of has been paid.',
  'notifications.event.list.assigned': 'Assigned items',
  'notifications.event.list.assigned.hint':
    'Something on a packing or to-do list becomes yours.',
  'notifications.event.collab.message': 'Trip conversation',
  'notifications.event.collab.message.hint':
    'New messages in a trip you are travelling on.',
  'notifications.event.organization.invited': 'Workspace invitations',
  'notifications.event.organization.invited.hint':
    'You are invited into a workspace.',

  'notifications.event.billing.plan_changed': 'Subscription changes',
  'notifications.event.billing.plan_changed.hint':
    'Your workspace moves to a different plan.',
  'notifications.event.billing.invoice_paid': 'Payment receipts',
  'notifications.event.billing.invoice_paid.hint':
    'An invoice for your workspace has been paid.',
  'notifications.event.billing.payment_failed': 'Payment problems',
  'notifications.event.billing.payment_failed.hint':
    'A charge for your workspace did not go through.',

  /* -------------------------------------------------------------- workspace */
  'workspace.error': 'The workspace did not load',
  /** `{plan}` is the catalogue plan's own name; `{date}` is already formatted. */
  'workspace.summary.description': '{plan} plan · created {date}',
  'workspace.summary.createdRecently': 'recently',
  'workspace.summary.billingAction': 'Plan and billing',
  'workspace.seats.label': 'Seats used',
  'workspace.seats.value': '{used} of {limit}',
  'workspace.seats.note':
    'Outstanding invitations count against your seats, so a workspace can never oversubscribe the plan it pays for.',
  'workspace.seatsFull.title': 'Every seat on this plan is taken',
  'workspace.seatsFull.body':
    '{members} and {invitations} fill all {limit} seats.',
  'workspace.seatsFull.action': 'Add seats',
  'workspace.members.count': {
    one: '{value} member',
    other: '{value} members',
  },
  'workspace.invitations.count': {
    one: '{value} pending invitation',
    other: '{value} pending invitations',
  },
  'workspace.members.title': 'Members',
  'workspace.members.description':
    'Everyone who can see the trips, the money and the files in this workspace.',
  'workspace.members.tableLabel': 'Members of this workspace',
  'workspace.members.person': 'Person',
  'workspace.members.role': 'Role',
  'workspace.members.joined': 'Joined',
  'workspace.invitations.title': 'Invitations',
  'workspace.invitations.description':
    'People who have been invited but have not joined yet.',
  'workspace.invitations.emptyTitle': 'No outstanding invitations',
  'workspace.invitations.emptyBody':
    'Everyone invited to this workspace has already joined.',
  'workspace.invitations.expires': 'Expires {date}',
  'workspace.invitations.expiresSoon': 'soon',
  'workspace.defaults.title': 'Shared defaults',
  'workspace.defaults.description':
    'What a new trip and a new member start with. Anyone can override these for themselves in their profile.',
  'workspace.defaults.readOnly': 'Read only',
  'workspace.defaults.saving': 'Saving the workspace defaults',
  'workspace.defaults.saved': 'The workspace defaults are saved',
  'workspace.defaults.saveFailed': 'The workspace defaults were not saved',
  'workspace.defaults.saveFailedBody':
    'Only an owner or an admin may change them. Check your connection, then try again.',
  'workspace.currency.label': 'Default currency',
  'workspace.currency.hint': 'New trips are budgeted in this.',
  'workspace.language.label': 'Language',
  'workspace.language.hint':
    'What a member who has not chosen a language of their own reads.',
  'workspace.timezone.label': 'Time zone',
  'workspace.dateFormat.label': 'Date format',
  'workspace.weekStart.label': 'Week starts on',
  'workspace.distance.label': 'Distance',

  /* ---------------------------------------------------------------- billing */
  'billing.error': 'Billing did not load',
  'billing.loading': 'Loading the plan and its receipts',
  /** The nine Polar subscription states, as a customer should read them. */
  'billing.status.none': 'No subscription',
  'billing.status.trialing': 'Trial',
  'billing.status.active': 'Active',
  'billing.status.past_due': 'Payment failed',
  'billing.status.unpaid': 'Unpaid',
  'billing.status.paused': 'Paused',
  'billing.status.canceled': 'Cancelled',
  'billing.status.incomplete': 'Incomplete',
  'billing.status.incomplete_expired': 'Expired',

  'billing.return.pending': 'Checking your plan change',
  'billing.return.checking': 'Checking billing status',
  'billing.return.confirmed': 'Plan confirmed',
  'billing.return.scheduled': 'Plan change scheduled',
  'billing.return.delayed': 'Confirmation is taking longer',
  'billing.return.body':
    'Refresh to check again. If the change remains unconfirmed, contact support.',
  'billing.return.scheduledBody':
    'Your change takes effect on {date}. Your current plan stays in force until then. This does not confirm changes to the number of seats.',

  'billing.checkout.cancelledTitle': 'Checkout cancelled',
  'billing.checkout.cancelledBody':
    'Nothing was charged and your plan has not changed.',
  'billing.portal.backTitle': 'Back from Polar',
  'billing.portal.backBody':
    'Anything you changed there lands here as soon as Polar confirms it.',
  'billing.refresh': 'Refresh',
  'billing.readOnly.title': 'You are a member of this workspace',
  'billing.readOnly.body':
    'Only an owner or an admin can change the subscription. Everything below is read-only for you.',

  'billing.hero.label': 'Current plan',
  'billing.hero.endsAtPeriod': 'Ends at period close',
  'billing.hero.perYear': '/ year',
  'billing.hero.perMonth': '/ month',
  /** The free plan's allowance line. `{trips}` is already formatted. */
  'billing.hero.freeAllowance': '{trips} trips, one traveller',
  'billing.hero.perSeatLine': '{seats} members × {price}',
  'billing.hero.singleTraveller': 'One traveller',
  'billing.price.free': 'Free',
  'billing.provider.opening': 'Opening Polar',
  /** The one line under the plan name that says what happens next, and when. */
  'billing.renewal.trialEndsToday':
    'Your trial ends today. The first charge follows unless you cancel before then.',
  'billing.renewal.trialEndsIn': {
    one: 'Your trial ends in {value} day, and the first charge follows unless you cancel before then.',
    other:
      'Your trial ends in {value} days, and the first charge follows unless you cancel before then.',
  },
  'billing.renewal.trialEnded': 'Your trial has ended.',
  'billing.renewal.endsNoDate': 'This plan is set to end and will not renew.',
  'billing.renewal.endsOn':
    'This plan ends on {date}. Nothing is deleted — the paid modules simply lock.',
  'billing.renewal.pastDue':
    'The last payment did not go through. Update your card to avoid losing the paid modules.',
  'billing.renewal.unpaid':
    'This subscription is unpaid and the paid modules are locked.',
  'billing.renewal.paused':
    'This subscription is paused. Resume it whenever you are ready to travel again.',
  'billing.renewal.lapsed':
    'Choose a plan below to unlock reservations and the journal again.',
  'billing.renewal.incomplete':
    'Polar is still waiting for this payment to be confirmed.',
  'billing.renewal.free':
    'Two trips at a time, on the house. Upgrade whenever you outgrow it.',
  'billing.renewal.auto': 'Renews automatically.',
  'billing.renewal.renewsOn': 'Renews on {date}.',

  'billing.usage.title': 'Usage',
  'billing.usage.description':
    'Counted live, so a meter is never stale. Limits follow the plan in force right now.',
  'billing.quota.seats': 'Members',
  'billing.quota.trips': 'Trips',
  'billing.quota.storageBytes': 'Storage',
  'billing.quota.unlimited': 'Unlimited',
  'billing.quota.places': 'Places',
  'billing.quota.placesHint': 'Across all trips in this workspace',
  'billing.quota.exhausted.places': 'The places allowance is used up',
  'billing.quota.over.places': 'Above the places limit by {value}',
  'billing.quota.noLimit': 'No limit on this plan',
  /** A usage meter's accessible name, including the places meter. */
  'billing.quota.used': '{quota} used',
  'billing.quota.value': '{used} of {limit}',
  /**
   * Being *over* a limit and being exactly *at* one are different situations. A
   * workspace that inherited members from a richer plan is genuinely over, and
   * telling it "you have used every seat" understates the problem.
   */
  'billing.quota.over.seats': {
    one: '{value} seat over the limit on this plan',
    other: '{value} seats over the limit on this plan',
  },
  'billing.quota.over.trips': {
    one: '{value} trip slot over the limit on this plan',
    other: '{value} trip slots over the limit on this plan',
  },
  'billing.quota.over.storage': '{value} over the limit on this plan',
  'billing.quota.exhausted.seats': 'Every seat on this plan is taken',
  'billing.quota.exhausted.trips': 'Every trip slot on this plan is in use',
  'billing.quota.exhausted.storage': 'The storage on this plan is full',
  'billing.quota.left': '{value} left',

  'billing.plans.title': 'Plans',
  'billing.plans.description':
    'Change plan whenever you like. Upgrades are prorated to the day; a downgrade waits until the period you have paid for is over.',
  'billing.interval.label': 'Billing interval',
  'billing.interval.monthly': 'Monthly',
  'billing.interval.yearly': 'Yearly',
  /** The saving badge on the yearly pill. `{value}` is already formatted. */
  /**
   * The three plans, named and described.
   *
   * `src/lib/plans.ts` carries an English `name`, `tagline` and `features` for
   * every plan, and keeps them: the marketing pages read them and Polar is sent
   * one as a product description, where English is the operator's record. On a
   * settings screen it is an untranslated string in the middle of translated
   * copy, which §8.6 does not admit. The mapping from a plan id to these keys is
   * `../../../plan-copy.ts`.
   *
   * A plan *name* is translated like every other word here, and this file used
   * to say the opposite — that it was a proper noun a translation could keep as
   * it stands. It cannot: `__tests__/parity.test.ts` reads a value byte-identical
   * to English as untranslated copy, its proper-noun allow-list is empty, and it
   * belongs to another item, so a translator told to leave `Free` alone was being
   * set an impossible task. What is stable across languages is the plan *id* —
   * `free`, `solo`, `crew` — which is what `src/lib/plans.ts`, Polar and the
   * invoice carry, and no reader ever sees. The word on the screen is a word:
   * `Gratis`, `無料`, and whatever each language calls travelling alone or in a
   * group.
   */
  'billing.plan.free.name': 'Free',
  'billing.plan.free.tagline': 'Plan your next two trips',
  'billing.plan.free.feature.trips': 'Two trips at a time and up to 150 places',
  'billing.plan.free.feature.itinerary': 'Day-by-day itinerary and map',
  'billing.plan.free.feature.lists': 'Packing lists and simple budgets',
  'billing.plan.free.feature.atlas':
    'The world map that tracks where you have been',
  'billing.plan.solo.name': 'Solo',
  'billing.plan.solo.tagline': 'For the traveller who plans everything',
  'billing.plan.solo.feature.trips': 'Unlimited trips and places',
  'billing.plan.solo.feature.modules':
    'Every planning module — reservations, journal, budgets, packing',
  'billing.plan.solo.feature.storage': '5 GB for photos and documents',
  'billing.plan.solo.feature.export': 'PDF and calendar export',
  'billing.plan.crew.name': 'Crew',
  'billing.plan.crew.tagline': 'For families, friends and small teams',
  'billing.plan.crew.feature.members': 'Up to ten members, billed per person',
  'billing.plan.crew.feature.realtime':
    'Real-time collaboration with live cursors',
  'billing.plan.crew.feature.everything':
    'Unlimited trips, places and every module',
  'billing.plan.crew.feature.storage':
    'Shared room for everyone’s photos and documents',

  'billing.plan.current': 'Current plan',
  'billing.plan.currentBadge': 'Current',
  'billing.plan.popular': 'Popular',
  'billing.plan.switchYearly': 'Switch to yearly',
  'billing.plan.switchMonthly': 'Switch to monthly',
  'billing.plan.upgradeTo': 'Upgrade to {plan}',
  'billing.plan.changeTo': 'Change to {plan}',
  'billing.plan.perMemberMonth': '/ member / month',
  'billing.plan.perMonth': '/ month',
  'billing.plan.alwaysFree': 'Always free, no card',
  'billing.plan.billedYearly': '{amount} billed yearly',
  'billing.plan.billedMonthly': '{amount} billed monthly',
  'billing.plan.members': 'Members',
  'billing.plan.membersHint': 'Change it any time — billing follows.',
  'billing.plan.seatOption': {
    one: '{value} member',
    other: '{value} members',
  },

  'billing.invoices.number': 'Invoice',
  'billing.invoices.date': 'Date',
  'billing.invoices.amount': 'Amount',
  'billing.invoices.status': 'Status',
  'billing.invoice.paid': 'Paid',
  'billing.invoice.draft': 'Draft',
  'billing.invoice.void': 'Void',
  /**
   * Polar's order vocabulary, and the actions around one order's document.
   *
   * An order is not an invoice: a draft order has no invoice at all, and an
   * order can be refunded or partly refunded. `billing.invoices.*` above was
   * written against the invoice model this replaced, so the words that describe
   * an order live here rather than being bent into that group.
   */
  'billing.provider.rejected':
    'The billing provider rejected that request. Try again in a moment.',
  'billing.failure.reference': 'Reference for support: {reference}',
  'billing.failure.forbidden':
    'Your role does not allow that for this workspace’s billing. Ask an owner or an admin.',
  'billing.failure.providerRefused':
    'Polar would not accept that change. Check the seat count against your members, then try again or use the billing portal.',
  'billing.failure.rateLimited':
    'Polar is busy right now. Nothing was changed. Try again in a minute.',
  'billing.failure.notConnected':
    'Billing is not connected on this deployment yet, so nothing was changed. Contact support.',
  'billing.failure.orderNotInvoiceable':
    'Polar cannot issue an invoice for this order. If it has no billing name or address, add them in the billing portal and try again; otherwise contact support.',
  'billing.discount.toggle': 'Have a promotion code?',
  'billing.discount.label': 'Promotion code',
  'billing.discount.hint': 'Applied to the plan you choose next.',
  'billing.discount.hintCurrent':
    'Apply it to your current plan, or choose a plan below.',
  'billing.discount.applyCurrent': 'Apply to current plan',
  'billing.discount.applying': 'Applying code…',
  'billing.discount.invalidFormat': 'Codes are 3 to 64 letters and digits.',
  'billing.discount.rejected.invalid':
    "That code isn't valid. Check it and try again.",
  'billing.discount.rejected.rateLimited':
    'Too many codes tried. Try again in an hour.',
  'billing.discount.rejected.notApplicable':
    "That code doesn't apply to this plan.",
  'billing.discount.rejected.busy':
    "Codes can't be checked right now. Try again in a minute.",
  'billing.discount.nextRenewal':
    'Your promotion code applies from your next renewal.',
  'billing.discount.appliedTitle': 'Promotion code applied',
  'billing.hero.manage': 'Manage billing',
  'billing.hero.manageHint':
    'Cards, billing address, VAT number, receipts and cancellation live with Polar, who issues the invoice.',
  'billing.hero.manageHintNone':
    'There is no billing profile yet. Choosing a paid plan below creates one, and the portal opens from then on.',
  'billing.portal.opening': 'Opening the billing portal',
  'billing.plan.notApplied': 'That change was not applied',
  'billing.plan.cancelInPortal': 'Cancel in the portal',
  'billing.plan.seatsOverMax': {
    one: 'This workspace has {members} members and {plan} bills at most {max}. Remove {value} member before switching.',
    other:
      'This workspace has {members} members and {plan} bills at most {max}. Remove {value} members before switching.',
  },
  'billing.plan.seatsBelowMembers':
    'You have {members} members. Choose at least that many seats — Polar rejects a subscription with fewer seats than assignments.',
  'billing.orders.title': 'Orders',
  'billing.orders.description': 'Every order for this workspace, newest first.',
  'billing.orders.receipts': 'All receipts',
  'billing.orders.unavailableTitle': 'Orders are not loading',
  'billing.orders.unavailableBody':
    'Polar did not answer in time for the history. Everything above is live — try again in a moment, or read the full record in the billing portal.',
  'billing.orders.emptyTitle': 'No orders yet',
  'billing.orders.emptyCustomer':
    'The first invoice appears here as soon as a billing period closes.',
  'billing.orders.emptyNoCustomer':
    'This workspace has never been charged. Choose a paid plan and the invoices collect here.',
  'billing.orders.tableLabel': 'Order history',
  'billing.orders.document': 'Document',
  'billing.orders.dateUnknown': 'Date unknown',
  'billing.order.pending': 'Pending',
  'billing.order.refunded': 'Refunded',
  'billing.order.partiallyRefunded': 'Part refunded',
  'billing.order.noInvoiceDraft': 'No invoice while this order is a draft',
  'billing.order.preparing': 'Preparing',
  'billing.order.renderingHint':
    'Polar is still rendering invoice {number}. The download returns in a few seconds.',
  'billing.order.fetching': 'Fetching the invoice',
  'billing.order.generating': 'Polar is preparing the invoice',
  'billing.order.pdfLabel': 'Invoice {number} as PDF',
  'billing.order.stillWritingTitle': 'Polar is still writing that invoice',
  'billing.order.stillWritingBody':
    'Invoice {number} is being rendered. The download comes back on its own in a few seconds.',
  'billing.order.openFailed': 'That invoice did not open',
  // 09-S1a: the passkeys screen. 09-S1b and 09-S1c append their keys below this line.
  'passkeys.page.eyebrow': 'Account',
  'passkeys.page.title': 'Passkeys',
  'passkeys.page.description':
    'A passkey lets you sign in with your fingerprint, your face or a security key instead of typing anything.',
  'passkeys.page.back': 'Back to security',
  'passkeys.list.label': 'Your passkeys',
  'passkeys.add.action': 'Add a passkey',
  'passkeys.add.loading': 'Waiting for your device',
  'passkeys.add.added': 'Passkey added',
  'passkeys.add.dismissed': 'No passkey was added',
  'passkeys.add.exists': 'This device already has a passkey for your account',
  'passkeys.add.failed': 'The passkey was not added. Try again.',
  'passkeys.add.stale':
    'For your safety, managing passkeys requires a recent sign-in. Choosing ‘Sign in again’ will sign you out first, then take you to the sign-in page.',
  'passkeys.error.sessionEnded':
    'Your session has ended. Sign in again to continue managing your passkeys.',
  'passkeys.signInAgain': 'Sign in again',
  'passkeys.add.limit':
    'You have reached the limit of {value} passkeys. Remove one to add another.',
  'passkeys.add.unsupported':
    'This browser cannot create passkeys. Try another browser or device.',
  'passkeys.empty.title': 'No passkeys yet',
  'passkeys.empty.body':
    'Add one and you can sign in with your fingerprint, your face or a security key instead of typing anything.',
  'passkeys.row.fallbackName': 'Passkey · added {date}',
  'passkeys.row.added': 'Added {date}',
  'passkeys.row.lastUsed': 'Last used {date}',
  'passkeys.row.neverUsed': 'Not used to sign in yet',
  'passkeys.badge.synced': 'Synced',
  'passkeys.badge.singleDevice': 'On one device only',
  'passkeys.error.title': 'Your passkeys did not load',
  'passkeys.error.retry': 'Try again',
  'passkeys.error.rateLimited':
    'Too many attempts. Try again in a few minutes.',
  'passkeys.error.generic': 'Check your connection and try again.',
  // 09-S1b: naming a passkey.
  'passkeys.rename.action': 'Rename {name}',
  'passkeys.rename.fieldLabel': 'Name this passkey',
  'passkeys.rename.placeholder': 'Name it, like Work phone',
  'passkeys.rename.saving': 'Saving the name',
  'passkeys.rename.saved': 'Name saved',
  'passkeys.rename.cancel': 'Cancel',
  'passkeys.rename.save': 'Save',
  'passkeys.rename.failed': 'The name was not saved. Try again.',
  'passkeys.rename.missing':
    'The name was not saved. Reload the page and check your passkey list.',
  'passkeys.rename.unknown':
    'The save could not be confirmed. Reload the page and check your passkey list.',
  'passkeys.rename.failedFor': '{name}: {detail}',
  'passkeys.delete.action': 'Remove {name}',
  'passkeys.delete.title': 'Remove this passkey?',
  'passkeys.delete.body':
    'You will no longer be able to sign in to this account with {name}.',
  'passkeys.delete.password': 'Password',
  'passkeys.delete.passwordHint': 'Enter your password to confirm.',
  'passkeys.delete.unnamed': 'this unnamed passkey',
  'passkeys.delete.savedEntry':
    'A saved entry may remain on your device or in your password manager.',
  'passkeys.delete.confirmOnly':
    'You can still use your other configured sign-in methods. Removing a passkey requires a recent sign-in. If your session is older, you’ll need to sign in again.',
  'passkeys.delete.impersonated':
    'You can’t remove a passkey while impersonating another account.',
  'passkeys.delete.refreshed':
    'That passkey was unavailable. The list was refreshed.',
  'passkeys.delete.unknown':
    'Removal could not be confirmed. The passkey list was refreshed.',
  'passkeys.delete.confirm': 'Remove passkey',
  'passkeys.delete.cancel': 'Cancel',
  'passkeys.delete.wrongPassword': 'That password is not right.',
  'passkeys.delete.stale':
    'For your safety, removing a passkey requires a recent sign-in. Choosing ‘Sign in again’ will sign you out first, then take you to the sign-in page.',
  'passkeys.delete.removed': 'Passkey removed',
  'passkeys.delete.failed': 'The passkey was not removed. Try again.',
  'passkeys.delete.removing': 'Removing the passkey',
  'passkeys.delete.passwordRequired':
    'Enter your password to remove this passkey.',
  'workspace.departure.leave': 'Leave workspace',
  'workspace.departure.remove': 'Remove member',
  'workspace.departure.title': 'End membership in {workspace}?',
  'workspace.departure.body':
    '{name} will lose access to {workspace}. Their account and retained trips and cost records will stay.',
  'workspace.departure.cancel': 'Cancel',
  'workspace.departure.pending': 'Ending membership…',
  'workspace.departure.lastOwner':
    'Make another member an owner before leaving or removing this owner.',
  'workspace.departure.notPermitted':
    'Your current role cannot remove this member. Refresh the member list before trying again.',
  'workspace.departure.notFound':
    'This person is no longer a member of this workspace.',
  'workspace.departure.impersonated':
    'Stop impersonating before changing workspace membership.',
  'workspace.departure.failed':
    'The result could not be confirmed. Reload the workspace before trying again.',
  'workspace.departure.removed': 'Member removed',
  'workspace.departure.reload': 'Reload workspace',
  'workspace.departure.activationFailed':
    'You left this workspace. Open your next workspace to continue.',
  'workspace.departure.recover': 'Open next workspace',
  'twoFactor.back': 'Back to security',
  'twoFactor.title': 'Two-factor authentication',
  'twoFactor.description':
    'Add a second step when you sign in with your email and password.',
  'twoFactor.error': 'We could not load your two-factor settings.',
  'twoFactor.steps.label': 'Set up two-factor',
  'twoFactor.steps.password': 'Confirm it is you',
  'twoFactor.steps.key': 'Add it to your authenticator',
  'twoFactor.steps.confirm': 'Enter a code',
  'twoFactor.steps.state.done': 'Done',
  'twoFactor.steps.state.current': 'Current step',
  'twoFactor.steps.state.todo': 'Not started',
  'twoFactor.password.label': 'Your password',
  'twoFactor.password.hint': 'We ask again before changing how you sign in.',
  'twoFactor.password.submit': 'Continue',
  'twoFactor.password.pending': 'Setting up',
  'twoFactor.password.invalid': 'That password is not right.',
  'twoFactor.key.intro':
    'Add this new key to your authenticator, then confirm a code. Your current sign-in method stays unchanged until confirmation.',
  'twoFactor.key.matrixLabel': 'Setup code. The same key is available as text',
  'twoFactor.key.matrixFailed':
    'We could not draw a code for this key. Enter the setup key in your app.',
  'twoFactor.key.label': 'Setup key',
  'twoFactor.key.copy': 'Copy key',
  'twoFactor.key.copied': 'Key copied',
  'twoFactor.key.copyFailed':
    'Your browser would not copy the key. Select it and copy it by hand.',
  'twoFactor.key.open': 'Open in your authenticator app',
  'twoFactor.key.startOver': 'Start over',
  'twoFactor.key.startOverHint':
    'Discarding this setup leaves your current sign-in method unchanged.',
  'twoFactor.key.next': 'I have added it',
  'twoFactor.code.label': 'Code from the app',
  'twoFactor.code.submit': 'Turn on two-factor',
  'twoFactor.code.pending': 'Checking',
  'twoFactor.code.invalid':
    'That code did not match. Check the time on your phone and enter the newest code the app shows.',
  'twoFactor.rateLimited.title': 'Too many tries in a short time',
  'twoFactor.rateLimited.password':
    'Wait until this action is available again, then retry. Nothing you typed was lost.',
  'twoFactor.rateLimited.code':
    'Wait until this action is available again, then retry. Nothing you typed was lost.',
  'twoFactor.codes.title': 'Your backup codes',
  'twoFactor.codes.body':
    'Each code works once if you lose your phone. They are shown only now, so keep them somewhere safe.',
  'twoFactor.codes.copyAll': 'Copy all',
  'twoFactor.codes.copied': 'Backup codes copied',
  'twoFactor.codes.download': 'Download as a text file',
  'twoFactor.codes.copyFailed':
    'Your browser would not copy them. Select the codes and copy them by hand.',
  'twoFactor.codes.stored': 'I have stored these backup codes',
  'twoFactor.codes.done': 'Done',
  'twoFactor.codes.gate': 'Tick the box to continue.',
  'twoFactor.codes.lost':
    'If you leave this page first you can make a new set from this screen, and the old one will stop working.',
  'twoFactor.codes.leave.title': 'Leave without keeping your codes?',
  'twoFactor.codes.leave.body':
    'Your backup codes are shown only once. If you leave now you can make a new set from this screen, and the old one will stop working.',
  'twoFactor.codes.leave.stay': 'Stay here',
  'twoFactor.codes.leave.go': 'Leave',
  'twoFactor.on.title': 'Two-factor is on',
  'twoFactor.codes.remaining': {
    one: '{value} backup code remaining',
    other: '{value} backup codes remaining',
  },
  'twoFactor.codes.none':
    'You have no backup codes left. Generate a new set while you can use your authenticator.',
  'twoFactor.codes.failed': "We couldn't check your backup codes. Try again.",
  'twoFactor.codes.checking': 'Checking your backup codes',
  'twoFactor.codes.generate': 'Generate new backup codes',
  'twoFactor.codes.stale':
    'Sign in again to see how many backup codes you have left.',
  'twoFactor.on.badge': 'On',
  'twoFactor.on.body':
    'We ask for a code from your authenticator app when you sign in with your email and password, unless you chose to trust that browser. Signing in with Google, Apple or a passkey does not ask for one.',
  'twoFactor.replace.action': 'Replace backup codes',
  'twoFactor.replace.title': 'Replace your backup codes?',
  'twoFactor.replace.body':
    'You will get a new set. The set you have now stops working as soon as you continue.',
  'twoFactor.replace.confirm': 'Replace',
  'twoFactor.replace.pending': 'Replacing',
  'twoFactor.nopassword.title': 'Set a password first',
  'twoFactor.nopassword.body':
    'Two-factor needs a password on this account. The next page asks for your email and sends a link to set one. Setting a password signs you out everywhere, so sign in again and come back here.',
  'twoFactor.nopassword.action': 'Set a password',
  'twoFactor.setup.pending': 'Checking',
  'twoFactor.off.action': 'Turn off two-factor',
  'twoFactor.off.title': 'Turn off two-factor?',
  'twoFactor.off.body':
    'Anyone with your password will be able to sign in without a code.',
  'twoFactor.off.confirm': 'Turn off',
  'twoFactor.off.pending': 'Turning off',
  'twoFactor.off.cancel': 'Keep it on',
  'security.other.label': 'Sign out other devices',
  'security.other.description':
    'Other devices must sign in again. Connections close asynchronously; trusted browsers, Google, Apple and passkeys remain available.',
  'security.other.committed':
    'Other devices are signed out. This device stays signed in.',
  'security.other.refused':
    'This operation made no changes. Sign in again, then confirm within five minutes.',
  'security.other.unknown':
    'The result is unknown. Check status before starting another operation.',
  'security.other.pending':
    'Other sessions are revoked. Connections may take longer to close.',
  'security.other.check': 'Check status',
  'twoFactor.security.effect':
    'This change signs out other devices and removes prior browser trust. This device receives a new session.',
  'twoFactor.security.currentStep':
    'Use the current authenticator code. Wait for a new code if you already used it for a security change.',
  'twoFactor.security.invalidProof':
    'This code is invalid or already used. Enter a new authenticator code or an unused backup code.',
  'twoFactor.security.replace': 'Replace authenticator',
  'twoFactor.security.codesLost':
    'The change completed, but the new backup codes cannot be shown again. Sign in again to check your settings.',
  'twoFactor.security.changed': 'Your security settings changed.',
  'twoFactor.security.fresh':
    'Sign in again, then confirm this security change within five minutes.',
  'twoFactor.security.expired':
    'This setup expired. Start again; your active authenticator is unchanged.',
  'twoFactor.security.stale':
    'Your security state changed. Reload it before starting another change.',
  'twoFactor.security.upgrade':
    'Refresh this page to use the updated security checks.',
  'twoFactor.security.unavailable':
    'Security changes are unavailable. Reload to check again.',
  'workspace.delete.email.deleted': 'Workspace deleted',
  'workspace.delete.email.receipt':
    '{name} has been permanently deleted. Your account remains active.',
  'workspace.delete.email.refused': 'Workspace deletion refused',
  'workspace.delete.email.refusal': '{name} could not be deleted. {reason}',
  'workspace.delete.email.billing-unavailable':
    'Billing could not be verified. Please try again.',
  'workspace.delete.email.live-subscription':
    'A live subscription prevents deletion.',
  'workspace.delete.email.has-other-members':
    'Other members still belong to this workspace.',
  'workspace.delete.email.footer': 'You requested deletion of this workspace.',

  'taxonomy.title': 'Place categories',
  'taxonomy.description': 'Organize the places in this workspace.',
  'taxonomy.addCategory': 'Add category',
  'taxonomy.readOnly': 'Workspace owners and admins can manage categories.',
  'taxonomy.empty': 'No categories yet. Places can stay uncategorized.',
  'taxonomy.placeCount': 'Places: {count}',
  'taxonomy.moveUp': 'Move {name} up',
  'taxonomy.moveDown': 'Move {name} down',
  'taxonomy.rename': 'Rename {name}',
  'taxonomy.delete': 'Delete {name}',
  'taxonomy.deleteTitle': 'Delete category {name}?',
  'taxonomy.deleteImpact': 'Places becoming uncategorized: {count}.',
  'taxonomy.deletePreserves':
    'Places will be kept. The affected count may change while others edit. Saved places using this category also become uncategorized.',
  'taxonomy.loadFailed': 'Categories could not be loaded. Try again.',
  'taxonomy.unknownOutcome': 'Checking whether your change was saved.',
  'taxonomy.reconcileFailed':
    'Could not confirm the saved state. Reload before trying again.',
  'taxonomy.stale':
    'Categories changed while you were editing. Review the latest list.',
  'taxonomy.permissionChanged':
    'Your workspace permission changed. You can still view categories.',
  'taxonomy.usage': '{used} of {limit} category and tag slots used',
  'taxonomy.unlimited': 'Category and tag slots used: {used}. No limit.',
  'taxonomy.limitReached':
    'Category and tag limit reached. Remove an unused entry before adding another.',
  'taxonomy.moved': 'Moved {name}.',
  'taxonomy.saved': 'Category saved.',
  'taxonomy.deleted': 'Category deleted. Places were kept.',
  'taxonomy.reload': 'Reload',
  'taxonomy.review':
    'Review the latest list before trying again. Your draft is kept.',
  'taxonomy.colourInvalid': 'Enter a hex color, such as #3b82f6.',
  'taxonomy.categoryRemoved':
    'This category was removed. Choose another category or leave the place uncategorized.',

  /* ---------------------------------------------------------------- handbook */
  'help.menu': 'Handbook',
  'help.eyebrow': 'Handbook',
  'help.title': 'Using planned.travel',
  'help.description': 'How the screens fit together, in plain words.',
  'help.search.label': 'Find an article by title',
  'help.search.placeholder': 'Search by title',
  'help.search.count': {
    one: '{count} article',
    other: '{count} articles',
  },
  'help.search.clear': 'Clear search',
  'help.empty.title': 'Nothing matches that',
  'help.empty.body':
    'Try a shorter word, or clear the search to see every article.',
  'help.contents': 'Contents',
  'help.contents.label': 'Handbook contents',
  'help.next': 'Next: {title}',
  'help.anchor.copy': 'Copy link to {section}',
  'help.anchor.copied': 'Link copied',
  'help.anchor.failed':
    'The link could not be copied. The address bar now points at this section.',
  'help.notFound.title': 'That article does not exist',
  'help.notFound.body':
    'The link may be old or mistyped. The handbook has the current list.',
  'help.notFound.back': 'Back to the handbook',
  'help.error': 'The handbook did not load',
  'help.article.getting-started.title': 'Getting started',
  'help.article.getting-started.summary':
    'Your workspace, your first trip and where everything is.',
  'help.article.getting-started.intro':
    'planned.travel keeps a trip in one place: the days, the reservations, the packing and the money.',
  'help.article.getting-started.workspace.heading':
    'Your workspace and your trips',
  'help.article.getting-started.workspace.body':
    'Everything you plan lives in a workspace, and each trip belongs to exactly one. A new trip is private to its members until its visibility is changed.',
  'help.article.getting-started.workspace.switch':
    'You work in one workspace at a time. The account menu lists the ones you belong to, so you can switch between them or create another.',
  'help.article.getting-started.trip.heading': 'Starting a trip',
  'help.article.getting-started.trip.open.title': 'Open your trips',
  'help.article.getting-started.trip.open.detail':
    'Choose My trips in the navigation, then All trips. If you have no trips yet, the first screen offers to start one.',
  'help.article.getting-started.trip.new.title': 'Choose New trip',
  'help.article.getting-started.trip.new.detail':
    'Give the trip a name. That is all it needs: the destination, dates and budget currency can wait.',
  'help.article.getting-started.trip.create.title': 'Create the trip',
  'help.article.getting-started.trip.create.detail':
    'Choose Create trip. If you entered dates, they build its day-by-day plan.',
  'help.article.getting-started.trip.undated.title': 'No dates yet?',
  'help.article.getting-started.trip.undated.body':
    'A trip without dates still has numbered days, so you can start planning before you book anything.',
  'help.article.getting-started.around.heading': 'Finding your way around',
  'help.article.getting-started.around.body':
    'Four sections are always in the navigation, along the top of a wide screen and along the foot of a phone:',
  'help.article.getting-started.around.trips':
    'My trips: what is coming up and every trip you are planning.',
  'help.article.getting-started.around.vacay':
    'Vacay: the days you are away, set against everyone else’s.',
  'help.article.getting-started.around.atlas':
    'Atlas: a map of the countries you have been to.',
  'help.article.getting-started.around.journey':
    'Journey: a travel journal made from your trips.',
  'help.article.getting-started.around.tabs':
    'Inside a trip, the tabs are Plan, Transports, Book, Lists, Costs, Files and Collab.',
  'help.article.getting-started.around.menu':
    'The account menu, behind your picture, holds Settings, Plan and billing, and this handbook.',
  'help.article.getting-started.next.heading': 'Where to go next',
  'help.article.getting-started.next.trips.label': 'Your trips',
  'help.article.getting-started.next.trips.description':
    'See every trip, or start a new one.',
  'help.article.getting-started.next.settings.label': 'Settings',
  'help.article.getting-started.next.settings.description':
    'Your profile, language, appearance and notifications.',
  'help.article.planning-a-trip-day-by-day.title': 'Planning a trip day by day',
  'help.article.planning-a-trip-day-by-day.summary':
    'Add places, give them a day, and keep notes and journeys alongside them.',
  'help.article.planning-a-trip-day-by-day.intro':
    'The Plan tab of a trip lays it out one day at a time, next to a map and a panel of the places you have collected.',
  'help.article.planning-a-trip-day-by-day.days.heading': 'Days and stops',
  'help.article.planning-a-trip-day-by-day.days.body':
    'Each day holds one list in the order you will follow it: stops, notes and journeys. A stop is a place you have put on a day.',
  'help.article.planning-a-trip-day-by-day.days.waiting':
    'A place without a day waits in the Places panel until you give it one.',
  'help.article.planning-a-trip-day-by-day.days.roles.title':
    'Who can change the plan',
  'help.article.planning-a-trip-day-by-day.days.roles.body':
    'The trip’s owner and editors can change it. Everyone else can read it, and an archived trip is read-only.',
  'help.article.planning-a-trip-day-by-day.add.heading': 'Adding a place',
  'help.article.planning-a-trip-day-by-day.add.open.title':
    'Choose Add a place',
  'help.article.planning-a-trip-day-by-day.add.open.detail':
    'It opens a form for the new place.',
  'help.article.planning-a-trip-day-by-day.add.name.title': 'Name it',
  'help.article.planning-a-trip-day-by-day.add.name.detail':
    'A name is enough to start. You can set its position later.',
  'help.article.planning-a-trip-day-by-day.add.day.title':
    'Pick a day, or leave it unplanned',
  'help.article.planning-a-trip-day-by-day.add.day.detail':
    'With a day it becomes a stop there. Without one it stays in the Places panel.',
  'help.article.planning-a-trip-day-by-day.add.map':
    'To start from the map instead, open the menu beside Add a place, choose Place it on the map and pick the spot.',
  'help.article.planning-a-trip-day-by-day.move.heading':
    'Moving things between days',
  'help.article.planning-a-trip-day-by-day.move.drag':
    'Drag a stop or a note by its handle to reorder it or to move it to another day. A stop’s menu also offers Move to day and Back to unplanned.',
  'help.article.planning-a-trip-day-by-day.move.once':
    'A place can appear only once on a day, and a note always belongs to a day.',
  'help.article.planning-a-trip-day-by-day.move.keys':
    'With a reorder handle focused: pick the item up, move it with the arrow keys, then press again to drop it. Escape puts it back.',
  'help.article.planning-a-trip-day-by-day.move.timed.title':
    'Stops with a time',
  'help.article.planning-a-trip-day-by-day.move.timed.body':
    'If a new position contradicts the time on an item, you are asked first. Moving it clears the time.',
  'help.article.planning-a-trip-day-by-day.notes.heading': 'Notes',
  'help.article.planning-a-trip-day-by-day.notes.body':
    'Choose Add a note on a day for anything that is not a place, such as a reminder to collect tickets.',
  'help.article.planning-a-trip-day-by-day.notes.fields':
    'The note’s one line is what the day shows. You can add longer details, a time and an icon.',
  'help.article.planning-a-trip-day-by-day.bookings.heading':
    'Reservations and transport in the day',
  'help.article.planning-a-trip-day-by-day.bookings.detail':
    'Select a day to see its stays, notes and reservations together. You can add a stay from there.',
  'help.article.planning-a-trip-day-by-day.bookings.transport':
    'Journeys you add on the Transports tab appear on the days they happen. A journey’s day comes from its dates, so change those on that tab.',
  'help.article.getting-started.next.planning.label':
    'Planning a trip day by day',
  'help.article.getting-started.next.planning.description':
    'Add places, order your days and keep notes.',
  'help.article.money-and-who-owes-what.title': 'Money and who owes what',
  'help.article.money-and-who-owes-what.summary':
    'Record what a trip costs, split it, and see who owes whom.',
  'help.article.money-and-who-owes-what.intro':
    'Open a trip and choose Costs. The trip’s expenses are listed there, with what each person owes and is owed.',
  'help.article.money-and-who-owes-what.expense.heading':
    'Recording an expense',
  'help.article.money-and-who-owes-what.expense.add.title':
    'Choose Add expense',
  'help.article.money-and-who-owes-what.expense.add.detail':
    'The button is at the top of the Costs tab.',
  'help.article.money-and-who-owes-what.expense.what.title':
    'Say what it was for',
  'help.article.money-and-who-owes-what.expense.what.detail':
    'Give it a name and an amount. You can also set the category and the date, and add a note.',
  'help.article.money-and-who-owes-what.expense.payer.title': 'Choose who paid',
  'help.article.money-and-who-owes-what.expense.payer.detail':
    'Paid by starts at Nobody yet. Pick the person who paid, so that the others owe them, then choose Add expense.',
  'help.article.money-and-who-owes-what.expense.change':
    'You can edit or delete an expense from its row. Deleting one cannot be undone.',
  'help.article.money-and-who-owes-what.split.heading': 'Splitting it',
  'help.article.money-and-who-owes-what.split.body':
    'A new expense is split equally between everyone on the trip. Untick anyone it does not concern, or choose another way to divide it.',
  'help.article.money-and-who-owes-what.split.equal':
    'Equally: everyone included pays the same.',
  'help.article.money-and-who-owes-what.split.exact':
    'Exact: you type what each person owes, and the amounts must add up to the total.',
  'help.article.money-and-who-owes-what.split.shares':
    'Shares: you weight the split, for example 2 shares for a couple and 1 for everyone else.',
  'help.article.money-and-who-owes-what.split.percent':
    'Percent: you give each person a percentage, and the percentages must add up to 100.',
  'help.article.money-and-who-owes-what.currency.heading': 'Currencies',
  'help.article.money-and-who-owes-what.currency.budget':
    'Every trip has a budget currency, chosen when the trip is made. Totals and balances are in that currency.',
  'help.article.money-and-who-owes-what.currency.receipt':
    'If you paid in another currency, choose it on the expense and enter what it came to in the budget currency on your statement. Both amounts are kept, and the rate between them does not move when exchange rates do. If the trip already has a rate for that currency, the form suggests an amount that you can change.',
  'help.article.money-and-who-owes-what.currency.display':
    'Display currency adds a second, approximate figure in a currency you choose, just for you. A figure with no recorded rate is marked Not converted.',
  'help.article.money-and-who-owes-what.currency.rebase.title':
    'Changing the budget currency',
  'help.article.money-and-who-owes-what.currency.rebase.body':
    'Only the trip’s owner can do it, from the Costs tab. The owner confirms one exchange rate, and the totals and balances are converted at it.',
  'help.article.money-and-who-owes-what.settle.heading': 'Settling up',
  'help.article.money-and-who-owes-what.settle.body':
    'Settle up suggests who should pay whom so that everyone is square. Balances shows where each person stands.',
  'help.article.money-and-who-owes-what.settle.record':
    'When someone has paid, choose Settle next to the suggestion, check the details and record the payment. For any other payment, choose Add payment.',
  'help.article.money-and-who-owes-what.settle.fix':
    'A payment cannot be edited. If one is wrong, delete it and record it again.',
  'help.article.money-and-who-owes-what.settle.money.title': 'No money moves',
  'help.article.money-and-who-owes-what.settle.money.body':
    'Recording a payment only updates the balances. You send the money yourself, for example by bank transfer or in cash.',
  'help.article.money-and-who-owes-what.roles.heading': 'Who can change costs',
  'help.article.money-and-who-owes-what.roles.write':
    'The trip’s owners and editors can add, edit and delete expenses and record payments.',
  'help.article.money-and-who-owes-what.roles.read':
    'Viewers, and workspace members who can see the trip without being on it, can read the costs but not change them. On an archived trip nobody can change them until it is restored.',
  'help.article.getting-started.next.money.label': 'Money and who owes what',
  'help.article.getting-started.next.money.description':
    'Record costs, split them and settle up.',
  'help.article.packing-lists.title': 'Packing lists',
  'help.article.packing-lists.summary':
    'Make packing lists and to-dos, tick things off and copy a trip.',
  'help.article.packing-lists.intro':
    'Open a trip and choose Lists. The trip’s packing lists and to-dos are there.',
  'help.article.packing-lists.packs.heading': 'Packs and to-dos',
  'help.article.packing-lists.packs.add.title': 'Choose New list',
  'help.article.packing-lists.packs.add.detail':
    'The button is at the top of the Lists tab.',
  'help.article.packing-lists.packs.shape.title': 'Say what the list is for',
  'help.article.packing-lists.packs.shape.detail':
    'Name it and pick its kind: Packing, To-do, Shopping or Documents. A packing list is also called a pack. Under Belongs to, keep Everyone on the trip or pick one person.',
  'help.article.packing-lists.packs.items.title': 'Add what goes on it',
  'help.article.packing-lists.packs.items.detail':
    'Type an item in the field under the list and press Enter. The button beside the field opens the full form, where you can set a weight, a group or an owner.',
  'help.article.packing-lists.packs.groups':
    'Choose Add a group to put items under headings such as Clothing. An empty packing list also offers Add the starter set, with common things to start from.',
  'help.article.packing-lists.packs.templates':
    'To use a list again, choose Save as template in its menu. Everyone in your workspace can see the template, and From a template adds a new list from it to a trip.',
  'help.article.packing-lists.packs.roles.title': 'Who can change lists',
  'help.article.packing-lists.packs.roles.body':
    'The trip’s owner and editors can change lists. Others who can see the trip can read them. On an archived trip nobody can change them until it is restored.',
  'help.article.packing-lists.ticking.heading': 'Ticking things off',
  'help.article.packing-lists.ticking.body':
    'Tick the box beside an item when it is packed or done. Everyone who opens the list sees the same tick, and the progress bar moves with it.',
  'help.article.packing-lists.ticking.filters':
    'Still to do and Done filter the items by their tick. Shared shows the lists for everyone on the trip, and Mine shows the ones that belong to you.',
  'help.article.packing-lists.ticking.all':
    'A list’s menu has Tick everything, Untick everything and Reset for the next trip, which keeps the items and removes their ticks.',
  'help.article.packing-lists.copy.heading': 'Copying a trip',
  'help.article.packing-lists.copy.body':
    'On My trips, open a trip’s menu and choose Copy. Name the copy, set its dates or choose Copy without dates, then choose Copy trip. Anyone who can see a trip can copy it, and the copy is theirs.',
  'help.article.packing-lists.copy.carries':
    'Days, places, notes and lists come across, except to-do lists. A copied list arrives with nothing ticked and nobody assigned.',
  'help.article.packing-lists.copy.stays.title': 'What stays behind',
  'help.article.packing-lists.copy.stays.body':
    'Reservations, transport, stays, expenses, files and the people on the trip are not copied.',
  'help.article.getting-started.next.packing.label': 'Packing lists',
  'help.article.getting-started.next.packing.description':
    'Pack, tick things off and copy a trip.',
  'help.article.sharing-a-trip.title': 'Sharing a trip',
  'help.article.sharing-a-trip.summary':
    'Add people to a trip, choose what they can do and decide who can see it.',
  'help.article.sharing-a-trip.intro':
    'Share, at the top of a trip, opens the People screen. It shows who is on the trip and who can find it.',
  'help.article.sharing-a-trip.members.heading': 'Trip members and their roles',
  'help.article.sharing-a-trip.members.body':
    'A trip member is a person with an account who is on the trip. Each member has one role.',
  'help.article.sharing-a-trip.members.owner':
    'Owner: does everything an editor does, and also changes the trip’s details, archives or deletes it, and manages its people.',
  'help.article.sharing-a-trip.members.editor':
    'Editor: changes the plan and the costs, and takes part in the trip’s conversation, notes and polls.',
  'help.article.sharing-a-trip.members.viewer':
    'Viewer: reads the trip, including its costs and conversation, but changes nothing.',
  'help.article.sharing-a-trip.members.add':
    'To add someone, an owner goes to Add somebody, finds a person in the workspace, chooses a role under They join as, then chooses Add to trip.',
  'help.article.sharing-a-trip.members.change':
    'An owner can change a member’s role or remove them from the list. A trip can have several owners.',
  'help.article.sharing-a-trip.members.link':
    'An owner can also create an Invite link. People in the workspace who open it can join as viewers or editors, never as owners. Replacing the link or switching it off stops copies already sent from working.',
  'help.article.sharing-a-trip.members.workspace.title':
    'Someone outside the workspace',
  'help.article.sharing-a-trip.members.workspace.body':
    'Only people in your workspace can become trip members. An owner or admin of the workspace invites someone new in Settings first.',
  'help.article.sharing-a-trip.guests.heading': 'Guests',
  'help.article.sharing-a-trip.guests.body':
    'A guest is someone travelling with you who has no account. A guest is only a name: they cannot sign in and get no notifications.',
  'help.article.sharing-a-trip.guests.add':
    'To add one, an owner types a name under Travelling with you, then chooses Add a guest. Two guests on a trip cannot share a name, and a trip holds up to 50 guests.',
  'help.article.sharing-a-trip.guests.manage':
    'An owner can rename or remove a guest. If the person later joins the trip as a member, an owner can merge the guest into that member. This cannot be undone.',
  'help.article.sharing-a-trip.visibility.heading': 'Who can see a trip',
  'help.article.sharing-a-trip.visibility.private':
    'A new trip is private: only its members can see it.',
  'help.article.sharing-a-trip.visibility.workspace':
    'Under Who can find this trip, an owner can turn on Visible to everyone in the workspace. Everyone there can then open and read the trip, but only its owners and editors can change the plan.',
  'help.article.sharing-a-trip.leaving.heading': 'Leaving a trip',
  'help.article.sharing-a-trip.leaving.body':
    'Any member can leave: on the People screen, choose Leave this trip beside your name and confirm.',
  'help.article.sharing-a-trip.leaving.private':
    'What you added stays on the trip. You can no longer open a private trip unless you are added again. If the trip is visible to the workspace, you can still read it.',
  'help.article.sharing-a-trip.leaving.costs':
    'Leaving does not erase your part in the costs: your shares are kept, and money not yet settled stays in the balances.',
  'help.article.sharing-a-trip.leaving.owner.title': 'The last owner',
  'help.article.sharing-a-trip.leaving.owner.body':
    'A trip always keeps at least one owner. If you are the only one, make someone else an owner before you leave.',
  'help.article.getting-started.next.sharing.label': 'Sharing a trip',
  'help.article.getting-started.next.sharing.description':
    'Add people, give them roles and choose who can see a trip.',
  'help.article.your-account-and-security.title': 'Your account and security',
  'help.article.your-account-and-security.summary':
    'Your profile, how the product looks and what it tells you, signing in and your workspace.',
  'help.article.your-account-and-security.intro':
    'Settings, in the account menu, holds the options for your account and your workspace.',
  'help.article.your-account-and-security.profile.heading': 'Your profile',
  'help.article.your-account-and-security.profile.body':
    'Profile shows your name, your email address and your role in the workspace. Your name and email come from the account you sign in with.',
  'help.article.your-account-and-security.profile.regional':
    'Under Dates, money and units you can choose your own time zone, currency, date format, first day of the week and distance unit. Each one left on the workspace default follows the workspace. Choose Save changes to keep your choices.',
  'help.article.your-account-and-security.preferences.heading':
    'Language, appearance and notifications',
  'help.article.your-account-and-security.preferences.language':
    'In Language, pick the language you read the product in. Your choice applies to you alone, on every device you sign in from. Follow the workspace takes you back to the workspace’s language.',
  'help.article.your-account-and-security.preferences.appearance':
    'In Appearance you can:',
  'help.article.your-account-and-security.preferences.theme':
    'Choose the Light, Dark or System theme. System follows your device.',
  'help.article.your-account-and-security.preferences.layout':
    'Turn on Wide layout to use the full width of the app. This is saved in this browser only.',
  'help.article.your-account-and-security.preferences.motion':
    'Turn on Reduce motion to tone down animations.',
  'help.article.your-account-and-security.preferences.map':
    'Pick a Map style for the planner and the atlas.',
  'help.article.your-account-and-security.preferences.codes':
    'Turn on Hide confirmation codes until I ask to keep confirmation codes on reservations and transports masked until you click or tap one.',
  'help.article.your-account-and-security.preferences.notifications':
    'In Notifications, each kind of event has its own switches, including In app and Email. They apply to you alone: turning one off changes what you are told, not what happens.',
  'help.article.your-account-and-security.security.heading':
    'Signing in and security',
  'help.article.your-account-and-security.security.body':
    'Security shows whether your email address is verified and how you sign in.',
  'help.article.your-account-and-security.security.password':
    'To set a new password, choose Change password, then Request a new link. You are sent a link by email that works once and expires after an hour.',
  'help.article.your-account-and-security.security.two-factor':
    'Two-factor authentication asks for a code from an authenticator app when you sign in with your email and password. Choose Turn on, confirm your password, add the setup key to the app and enter the code it shows.',
  'help.article.your-account-and-security.security.passkeys':
    'Manage passkeys is where you add, rename and remove passkeys, which let you sign in with your fingerprint, your face or a security key.',
  'help.article.your-account-and-security.security.backup.title':
    'Keep your backup codes',
  'help.article.your-account-and-security.security.backup.body':
    'When you turn on two-factor you are given backup codes, and they are shown only then. Each one works once if you cannot use your authenticator app.',
  'help.article.your-account-and-security.security.sessions':
    'Sign out ends the session in the browser you are using, and other devices stay signed in. To end those, choose Sign out other devices where it is offered.',
  'help.article.your-account-and-security.workspace.heading': 'Your workspace',
  'help.article.your-account-and-security.workspace.body':
    'A workspace holds its own trips, places and people. If you belong to more than one, switch between them in the account menu.',
  'help.article.your-account-and-security.workspace.settings':
    'Workspace, in Settings, shows the members and their roles, the seats used and the invitations still waiting. Under Shared defaults, an owner or admin of the workspace sets the currency, language, time zone, date format, first day of the week and distance unit that members start with.',
  'help.article.your-account-and-security.workspace.invite':
    'To invite someone, an owner or admin opens Admin in the account menu, then Members.',
  'help.article.your-account-and-security.workspace.leave':
    'To leave, choose Leave workspace beside your name in the list of members and confirm. You lose access to the workspace. Your account stays, and so do the workspace’s trips and cost records.',
  'help.article.your-account-and-security.workspace.owner.title':
    'The last owner',
  'help.article.your-account-and-security.workspace.owner.body':
    'A workspace always keeps at least one owner. If you are the only one, you cannot leave it.',
  'help.article.getting-started.next.account.label':
    'Your account and security',
  'help.article.getting-started.next.account.description':
    'Set your language and theme, manage how you sign in and see your workspace.',
  'help.article.keyboard-shortcuts.title': 'Keyboard shortcuts',
  'help.article.keyboard-shortcuts.summary':
    'The keys that work when you write in a conversation, move things in the planner, and use the map and its lists.',
  'help.article.keyboard-shortcuts.intro':
    'These are all the keyboard shortcuts the product has. None of them works everywhere: each applies only where it is described.',
  'help.article.keyboard-shortcuts.conv.heading': 'Writing in a conversation',
  'help.article.keyboard-shortcuts.conv.body':
    'In the message box of a conversation, on a device with a mouse or trackpad:',
  'help.article.keyboard-shortcuts.conv.send': 'Sends the message.',
  'help.article.keyboard-shortcuts.conv.line': 'Adds a new line.',
  'help.article.keyboard-shortcuts.conv.cancel':
    'Cancels while you are editing a message or replying to one.',
  'help.article.keyboard-shortcuts.conv.touch':
    'On a touchscreen, Enter adds a line. Use the send button to send.',
  'help.article.keyboard-shortcuts.planner.heading':
    'Moving things in the planner',
  'help.article.keyboard-shortcuts.planner.body':
    'Every stop, note and transport on a day has a reorder handle. With a handle focused:',
  'help.article.keyboard-shortcuts.planner.lift':
    'Picks up the item and, while it is held, drops it on the day it is over. Enter does the same.',
  'help.article.keyboard-shortcuts.planner.move':
    'Moves the held item up and down the itinerary and across days.',
  'help.article.keyboard-shortcuts.planner.putback':
    'Puts the held item back where it was.',
  'help.article.keyboard-shortcuts.planner.escape':
    'When nothing is held, first stops placing a pin on the map, then clears the selection.',
  'help.article.keyboard-shortcuts.map.heading': 'The map and its lists',
  'help.article.keyboard-shortcuts.map.list':
    'In the atlas, the list of countries is a single stop for Tab. With a country in the list focused:',
  'help.article.keyboard-shortcuts.map.arrows':
    'Moves up and down the list, one country at a time.',
  'help.article.keyboard-shortcuts.map.page':
    'Moves five countries up. Page Down moves five down.',
  'help.article.keyboard-shortcuts.map.home':
    'Goes to the first country. End goes to the last.',
  'help.article.keyboard-shortcuts.map.type':
    'Typing the start of a country’s name jumps to it.',
  'help.article.keyboard-shortcuts.map.bars':
    'The category filter above a map and the map’s controls are toolbars. With a button in one focused:',
  'help.article.keyboard-shortcuts.map.bars.arrows':
    'Moves between the buttons: along the filter, or up and down the controls.',
  'help.article.keyboard-shortcuts.map.bars.ends':
    'Goes to the first button. End goes to the last.',
  'help.article.getting-started.next.shortcuts.label': 'Keyboard shortcuts',
  'help.article.getting-started.next.shortcuts.description':
    'See which keys write, move and browse for you.',
  'help.article.plans-and-billing.title': 'Plans and billing',
  'help.article.plans-and-billing.summary':
    'Read your workspace’s plan and limits, change plan, and manage payment.',
  'help.article.plans-and-billing.intro':
    'A plan belongs to a workspace, not to a person. Everything here is on the Billing screen in Settings.',
  'help.article.plans-and-billing.read.heading':
    'Reading your plan and its limits',
  'help.article.plans-and-billing.read.body':
    'The top of the screen names the current plan and says whether it renews or ends. Usage below it shows how much of each limit the workspace has used: members, trips, storage and places.',
  'help.article.plans-and-billing.read.live':
    'Usage is counted live and follows the plan in force right now. A meter says when its limit is used up, and when the plan has no limit.',
  'help.article.plans-and-billing.read.role.title':
    'Only owners and admins can change anything',
  'help.article.plans-and-billing.read.role.body':
    'If you are a member of the workspace, you can read the Billing screen but not change it.',
  'help.article.plans-and-billing.change.heading': 'Changing plan',
  'help.article.plans-and-billing.change.interval.title':
    'Choose monthly or yearly',
  'help.article.plans-and-billing.change.interval.detail':
    'Use the Billing interval switch above the plans.',
  'help.article.plans-and-billing.change.members.title': 'Set the members',
  'help.article.plans-and-billing.change.members.detail':
    'On a plan that bills by member, pick the number of members first. It cannot be fewer than the people already in the workspace.',
  'help.article.plans-and-billing.change.choose.title': 'Choose the plan',
  'help.article.plans-and-billing.change.choose.detail':
    'Press the button on the plan you want. Depending on the change, you go to Polar to pay, or the change is applied and you come back here.',
  'help.article.plans-and-billing.change.confirm':
    'The screen then confirms the new plan, or says the change is scheduled and gives the date it takes effect. If it is still waiting, use Refresh.',
  'help.article.plans-and-billing.change.code':
    'Have a promotion code? Open “Have a promotion code?” above the plans and enter it. It applies from your next renewal.',
  'help.article.plans-and-billing.pay.heading': 'Managing payment',
  'help.article.plans-and-billing.pay.body':
    'Manage billing opens the billing portal of Polar, our payment provider. Your card, billing address and receipts are managed there, and so is cancelling.',
  'help.article.plans-and-billing.pay.none':
    'Until a workspace has chosen a paid plan it has no billing profile, and Manage billing is switched off. Choosing a paid plan creates one.',
  'help.article.plans-and-billing.pay.orders':
    'Orders, further down the screen, lists the workspace’s orders, newest first.',
  'help.article.plans-and-billing.pay.failed':
    'If the last payment did not go through, the plan block at the top says so. Update your card in the portal.',
  'help.article.getting-started.next.billing.label': 'Plans and billing',
  'help.article.getting-started.next.billing.description':
    'Read your plan and its limits, change plan and manage payment.',
} as const satisfies NamespaceMessages

export default messages
