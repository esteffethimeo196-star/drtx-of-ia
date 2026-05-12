'use client'

import {
  DEFAULT_USER_SETTINGS,
  parseUserSettings,
  USER_SETTINGS_STORAGE_KEY,
  type UserAppSettings,
} from '@/lib/user-settings'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

type UserSettingsContextValue = {
  settings: UserAppSettings
  /** true après hydratation depuis localStorage */
  ready: boolean
  setSettings: (patch: Partial<UserAppSettings>) => void
  resetSettings: () => void
}

const UserSettingsContext = createContext<UserSettingsContextValue | null>(
  null,
)

export function UserSettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettingsState] =
    useState<UserAppSettings>(DEFAULT_USER_SETTINGS)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setSettingsState(parseUserSettings(localStorage.getItem(USER_SETTINGS_STORAGE_KEY)))
    setReady(true)
  }, [])

  const setSettings = useCallback((patch: Partial<UserAppSettings>) => {
    setSettingsState((prev) => {
      const next = { ...prev, ...patch }
      try {
        localStorage.setItem(USER_SETTINGS_STORAGE_KEY, JSON.stringify(next))
      } catch {
        /* quota / mode privé */
      }
      return next
    })
  }, [])

  const resetSettings = useCallback(() => {
    try {
      localStorage.removeItem(USER_SETTINGS_STORAGE_KEY)
    } catch {
      /* ignore */
    }
    setSettingsState(DEFAULT_USER_SETTINGS)
  }, [])

  const value = useMemo(
    () => ({ settings, ready, setSettings, resetSettings }),
    [settings, ready, setSettings, resetSettings],
  )

  return (
    <UserSettingsContext.Provider value={value}>
      {children}
    </UserSettingsContext.Provider>
  )
}

export function useUserSettings() {
  const ctx = useContext(UserSettingsContext)
  if (!ctx) {
    throw new Error('useUserSettings doit être utilisé dans UserSettingsProvider')
  }
  return ctx
}
