const istDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Kolkata',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

/** The calendar date in India as YYYY-MM-DD, whatever the device time zone. */
export function toIstDate(date: Date): string {
  return istDate.format(date)
}

export function todayIst(): string {
  return toIstDate(new Date())
}

export function addDays(isoDate: string, days: number): string {
  const date = new Date(`${isoDate}T00:00:00Z`)
  date.setUTCDate(date.getUTCDate() + days)
  return date.toISOString().slice(0, 10)
}

export function isCalendarDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = new Date(`${value}T00:00:00Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value)
}

const longDateMl = new Intl.DateTimeFormat('ml-IN', { dateStyle: 'full', timeZone: 'UTC' })
const longDate = new Intl.DateTimeFormat('en-IN', { dateStyle: 'full', timeZone: 'UTC' })

/** For example "Tuesday, 22 December 2026". */
export function formatDate(isoDate: string, ml = false): string {
  return (ml ? longDateMl : longDate).format(new Date(`${isoDate}T00:00:00Z`))
}

const shortDateMl = new Intl.DateTimeFormat('ml-IN', { dateStyle: 'medium', timeZone: 'UTC' })
const shortDate = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeZone: 'UTC' })

/** For example "22 Dec 2026". */
export function formatShortDate(isoDate: string, ml = false): string {
  return (ml ? shortDateMl : shortDate).format(new Date(`${isoDate}T00:00:00Z`))
}
