/**
 * Epoch Converter Service
 * Pure functions for epoch time conversion operations
 */

import type {
  EpochFormat,
  EpochToDateResult,
  DateToEpochResult,
  FormattedDateOutput,
  ValidationResult,
  TimezoneContext,
} from './types'

/**
 * Detects the epoch format based on digit count.
 * @param input - The raw user input string
 * @returns The detected format, or null if input is invalid
 */
export function detectEpochFormat(input: string): EpochFormat | null {
  // TODO: Implement in US2 (T021)
  const trimmed = input.trim()
  if (!trimmed) return null

  // Remove negative sign for digit counting
  const digits = trimmed.replace(/^-/, '')
  if (!/^\d+$/.test(digits)) return null

  const digitCount = digits.length
  if (digitCount <= 10) return 'seconds'
  if (digitCount === 13) return 'milliseconds'
  if (digitCount >= 14) return 'milliseconds' // Truncate high precision
  return 'ambiguous' // 11-12 digits
}

/**
 * Converts an epoch timestamp to a Date object.
 * @param input - The epoch timestamp as a string
 * @param format - The format of the input (seconds or milliseconds)
 * @returns The conversion result with date or error
 */
export function epochToDate(
  input: string,
  format: Exclude<EpochFormat, 'ambiguous'>
): EpochToDateResult {
  // TODO: Full implementation in US1 (T012)
  const value = parseInt(input.trim(), 10)

  if (isNaN(value)) {
    return { success: false, error: 'Please enter a valid number' }
  }

  const ms = format === 'seconds' ? value * 1000 : value
  const date = new Date(ms)

  // Validate reasonable range (year 1-9999)
  const year = date.getUTCFullYear()
  if (year < 1 || year > 9999 || isNaN(date.getTime())) {
    return { success: false, error: 'Value out of range (year 1-9999)' }
  }

  return { success: true, date, format }
}

/**
 * Formats a Date object for display in multiple formats.
 * @param date - The Date object to format
 * @returns Formatted output strings for UTC and local time
 */
export function formatDateForDisplay(date: Date): FormattedDateOutput {
  // TODO: Full implementation in US1 (T013)
  const timezone = getUserTimezone()

  // UTC ISO format
  const utcIso = date.toISOString()

  // UTC locale format
  const utcLocale = new Intl.DateTimeFormat('default', {
    dateStyle: 'full',
    timeStyle: 'long',
    timeZone: 'UTC',
  }).format(date)

  // Local ISO format with offset
  const localIso = formatLocalIso(date)

  // Local locale format with timezone name
  const localLocale = new Intl.DateTimeFormat('default', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZoneName: 'short',
  }).format(date)

  return {
    utcIso,
    utcLocale,
    localIso,
    localLocale,
    timezone,
  }
}

/**
 * Formats a date as ISO 8601 string with local timezone offset.
 * @param date - The Date object to format
 * @returns ISO 8601 string with timezone offset (e.g., "2021-01-01T02:00:00.000+02:00")
 */
function formatLocalIso(date: Date): string {
  const tzOffset = -date.getTimezoneOffset()
  const sign = tzOffset >= 0 ? '+' : '-'
  const hours = String(Math.floor(Math.abs(tzOffset) / 60)).padStart(2, '0')
  const minutes = String(Math.abs(tzOffset) % 60).padStart(2, '0')

  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hour = String(date.getHours()).padStart(2, '0')
  const minute = String(date.getMinutes()).padStart(2, '0')
  const second = String(date.getSeconds()).padStart(2, '0')
  const ms = String(date.getMilliseconds()).padStart(3, '0')

  return `${year}-${month}-${day}T${hour}:${minute}:${second}.${ms}${sign}${hours}:${minutes}`
}

/**
 * Converts a Date object to epoch timestamps.
 * @param dateTimeValue - The datetime-local input value
 * @param timezone - Whether to interpret input as UTC or local time
 * @returns The conversion result with seconds and milliseconds or error
 */
export function dateToEpoch(dateTimeValue: string, timezone: TimezoneContext): DateToEpochResult {
  // TODO: Full implementation in US4 (T027)
  if (!dateTimeValue) {
    return { success: false, error: 'Please enter a valid date and time' }
  }

  let date: Date
  if (timezone === 'utc') {
    // Treat input as UTC
    date = new Date(dateTimeValue + 'Z')
  } else {
    // Treat input as local time
    date = new Date(dateTimeValue)
  }

  if (isNaN(date.getTime())) {
    return { success: false, error: 'Please enter a valid date and time' }
  }

  const milliseconds = date.getTime()
  const seconds = Math.floor(milliseconds / 1000)

  return { success: true, seconds, milliseconds }
}

/**
 * Validates epoch input and returns the parsed value.
 * @param input - The raw user input string
 * @returns Validation result with parsed value or error message
 */
export function validateEpochInput(input: string): ValidationResult {
  // TODO: Full implementation in US3 (T034)
  const trimmed = input.trim()

  if (!trimmed) {
    return { valid: false, error: 'Please enter an epoch timestamp' }
  }

  // Allow negative values for pre-1970 dates
  if (!/^-?\d+$/.test(trimmed)) {
    return { valid: false, error: 'Please enter a valid number' }
  }

  const value = parseInt(trimmed, 10)

  if (isNaN(value)) {
    return { valid: false, error: 'Please enter a valid number' }
  }

  return { valid: true, value }
}

/**
 * Gets the user's timezone from the browser.
 * @returns The IANA timezone string (e.g., "Europe/Helsinki")
 */
export function getUserTimezone(): string {
  // TODO: Full implementation in US1 (T014)
  return Intl.DateTimeFormat().resolvedOptions().timeZone
}
