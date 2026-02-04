/**
 * Epoch Converter Service - Type Definitions
 * Pure type definitions for epoch conversion operations
 */

/**
 * Detected epoch format based on digit count.
 */
export type EpochFormat = 'seconds' | 'milliseconds' | 'ambiguous'

/**
 * Timezone context for reverse conversion.
 */
export type TimezoneContext = 'utc' | 'local'

/**
 * Result of epoch to date conversion.
 */
export type EpochToDateResult =
  | {
      success: true
      date: Date
      format: Exclude<EpochFormat, 'ambiguous'>
    }
  | {
      success: false
      error: string
      format?: 'ambiguous'
    }

/**
 * Result of date to epoch conversion.
 */
export type DateToEpochResult =
  | {
      success: true
      seconds: number
      milliseconds: number
    }
  | {
      success: false
      error: string
    }

/**
 * Formatted date output for display.
 */
export interface FormattedDateOutput {
  /** UTC time in ISO 8601 format (e.g., "2021-01-01T00:00:00.000Z") */
  utcIso: string
  /** UTC time in locale-friendly format (e.g., "January 1, 2021 at 12:00:00 AM UTC") */
  utcLocale: string
  /** Local time in ISO 8601 format with offset (e.g., "2021-01-01T02:00:00.000+02:00") */
  localIso: string
  /** Local time in locale-friendly format (e.g., "January 1, 2021 at 2:00:00 AM EET") */
  localLocale: string
  /** User's detected timezone (e.g., "Europe/Helsinki") */
  timezone: string
}

/**
 * Result of input validation.
 */
export type ValidationResult =
  | {
      valid: true
      value: number
    }
  | {
      valid: false
      error: string
    }
