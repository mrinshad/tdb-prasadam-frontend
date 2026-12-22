import { isCalendarDate, todayIst } from './dates'

export interface CollectionDetails {
  devoteeName: string
  phone: string
  counterId: string
  collectionDate: string
}

export type CollectionErrors = Partial<Record<keyof CollectionDetails, string>>

/** Drops spaces, hyphens and a leading +91, which phones often autofill. */
export function normalizePhone(phone: string): string {
  return phone.replace(/[\s-]/g, '').replace(/^\+91/, '')
}

/** Shared by the checkout form and the mock API so both apply the same rules. */
export function validateCollectionDetails(details: CollectionDetails): CollectionErrors {
  const errors: CollectionErrors = {}
  if (details.devoteeName.trim().length < 2) {
    errors.devoteeName = 'Enter the name of the person collecting the prasadam.'
  }
  if (!/^[6-9]\d{9}$/.test(normalizePhone(details.phone))) {
    errors.phone = 'Enter a 10-digit Indian mobile number, for example 98765 43210.'
  }
  if (!details.counterId) {
    errors.counterId = 'Choose the counter where you will collect.'
  }
  if (!isCalendarDate(details.collectionDate)) {
    errors.collectionDate = 'Choose a collection date.'
  } else if (details.collectionDate < todayIst()) {
    errors.collectionDate = 'This date has passed. Choose today or a later date.'
  }
  return errors
}
