/** The numbers and the name rule that the repository, server functions and screen share. */

export const MAX_LABELS_PER_COLLECTION = 30
export const MAX_LABELS_PER_PLACE = 16
export const MAX_LABEL_NAME_LENGTH = 40

/** Two names are the same label when they differ only by case, Unicode form or outer spaces. */
export function foldLabelName(name: string): string {
  return name.trim().normalize('NFC').toLowerCase().normalize('NFC')
}
