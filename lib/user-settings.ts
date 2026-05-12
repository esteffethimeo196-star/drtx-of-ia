export const USER_SETTINGS_STORAGE_KEY = 'scp-network-user-settings'

export type UserAppSettings = {
  /** Entrée envoie le message (champ texte sur une ligne) */
  enterSendsMessage: boolean
  /** Réduit les marges dans la zone de chat */
  compactChat: boolean
  /** Affiche le texte d’aide quand la conversation est vide */
  showEmptyChatHint: boolean
}

export const DEFAULT_USER_SETTINGS: UserAppSettings = {
  enterSendsMessage: true,
  compactChat: false,
  showEmptyChatHint: true,
}

export function parseUserSettings(raw: string | null): UserAppSettings {
  if (!raw) return DEFAULT_USER_SETTINGS
  try {
    const parsed = JSON.parse(raw) as Partial<UserAppSettings>
    return { ...DEFAULT_USER_SETTINGS, ...parsed }
  } catch {
    return DEFAULT_USER_SETTINGS
  }
}
