/** localStorage can be blocked or full. Preferences are optional, so failures are ignored. */
export function readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

export function writeStorage(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // The app still works; the value is just not remembered.
  }
}
