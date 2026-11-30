import {
  SYSTEM_THEME_PREFERENCE,
  normalizeThemePreference,
  type ThemePreference
} from '@sealdrop/components'

const KEY = 'sealdrop.theme.preference'

export function getSavedThemePreference(): ThemePreference {
  try {
    return normalizeThemePreference(window.localStorage.getItem(KEY))
  } catch {
    return SYSTEM_THEME_PREFERENCE
  }
}

export function setSavedThemePreference(preference: ThemePreference): void {
  try {
    window.localStorage.setItem(KEY, preference)
  } catch (error) {
    console.warn('Failed to save theme preference', error)
  }
}
