import { describe, expect, it } from 'vitest'

import De from '../messages/de/modules'
import Es from '../messages/es/modules'
import It from '../messages/it/modules'
import Nl from '../messages/nl/modules'
import Pl from '../messages/pl/modules'
import { namespaceTranslate } from './namespace-translate'

/**
 * The deleted-Transport recovery copy names the Transport with the same noun as the dialog around
 * it (#1860). Whole sentences, so that articles and adjective endings are held too.
 */
describe('the deleted-transport recovery copy', () => {
  it.each([
    {
      locale: 'pl',
      messages: Pl,
      noun: /przejazd/i,
      gone: 'Ten przejazd został usunięty, gdy to okno było otwarte. Zapisz szkic jako nowy przejazd lub zamknij okno, aby zobaczyć aktualną listę.',
      saveAsNew: 'Zapisz jako nowy przejazd',
    },
    {
      locale: 'de',
      messages: De,
      noun: /Transfer/,
      gone: 'Dieser Transfer wurde gelöscht, während dieses Fenster geöffnet war. Speichere deinen Entwurf als neuen Transfer oder schließe das Fenster, um die aktuelle Liste zu sehen.',
      saveAsNew: 'Als neuen Transfer speichern',
    },
    {
      locale: 'es',
      messages: Es,
      noun: /trayecto/i,
      gone: 'Este trayecto se eliminó mientras esta ventana estaba abierta. Guarda el borrador como un nuevo trayecto o cierra esta ventana para ver la lista actualizada.',
      saveAsNew: 'Guardar como nuevo trayecto',
    },
    {
      locale: 'it',
      messages: It,
      noun: /spostamento/i,
      gone: 'Questo spostamento è stato eliminato mentre la finestra era aperta. Salva la bozza come nuovo spostamento o chiudi la finestra per vedere l’elenco aggiornato.',
      saveAsNew: 'Salva come nuovo spostamento',
    },
    {
      locale: 'nl',
      messages: Nl,
      noun: /traject/i,
      gone: 'Dit traject is verwijderd terwijl dit venster openstond. Sla je concept op als nieuw traject of sluit dit venster om de bijgewerkte lijst te zien.',
      saveAsNew: 'Opslaan als nieuw traject',
    },
  ])(
    'uses the dialog noun in $locale',
    ({ messages, noun, gone, saveAsNew }) => {
      const t = namespaceTranslate('modules', messages)

      expect(t('modules.transports.refusal.gone')).toBe(gone)
      expect(t('modules.transports.action.saveAsNew')).toBe(saveAsNew)
      expect(t('modules.transports.refusal.goneTitle')).toMatch(noun)
      expect(t('modules.transports.dialog.editTitle')).toMatch(noun)
    },
  )
})
