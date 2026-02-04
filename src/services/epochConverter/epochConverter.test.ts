/**
 * Epoch Converter Service - Unit Tests
 */

import { describe, it, expect } from 'vitest'
import {
  detectEpochFormat,
  epochToDate,
  formatDateForDisplay,
  dateToEpoch,
  validateEpochInput,
  getUserTimezone,
} from './epochConverter'

// T009: Unit tests for epochToDate()
describe('epochToDate', () => {
  it('converts epoch seconds to Date', () => {
    const result = epochToDate('1609459200', 'seconds')
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.date.toISOString()).toBe('2021-01-01T00:00:00.000Z')
      expect(result.format).toBe('seconds')
    }
  })

  it('converts epoch milliseconds to Date', () => {
    const result = epochToDate('1609459200000', 'milliseconds')
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.date.toISOString()).toBe('2021-01-01T00:00:00.000Z')
      expect(result.format).toBe('milliseconds')
    }
  })

  it('converts epoch 0 to Unix epoch origin', () => {
    const result = epochToDate('0', 'seconds')
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.date.toISOString()).toBe('1970-01-01T00:00:00.000Z')
    }
  })

  it('converts negative epoch to pre-1970 date', () => {
    const result = epochToDate('-86400', 'seconds')
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.date.toISOString()).toBe('1969-12-31T00:00:00.000Z')
    }
  })

  it('returns error for invalid input', () => {
    const result = epochToDate('abc', 'seconds')
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error).toBe('Please enter a valid number')
    }
  })

  it('returns error for empty input', () => {
    const result = epochToDate('', 'seconds')
    expect(result.success).toBe(false)
  })

  it('handles whitespace in input', () => {
    const result = epochToDate('  1609459200  ', 'seconds')
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.date.toISOString()).toBe('2021-01-01T00:00:00.000Z')
    }
  })
})

// T010: Unit tests for formatDateForDisplay()
describe('formatDateForDisplay', () => {
  it('formats UTC ISO correctly', () => {
    const date = new Date('2021-01-01T00:00:00.000Z')
    const result = formatDateForDisplay(date)
    expect(result.utcIso).toBe('2021-01-01T00:00:00.000Z')
  })

  it('includes timezone information', () => {
    const date = new Date('2021-01-01T00:00:00.000Z')
    const result = formatDateForDisplay(date)
    expect(result.timezone).toBeTruthy()
    expect(typeof result.timezone).toBe('string')
  })

  it('provides locale-friendly UTC format', () => {
    const date = new Date('2021-01-01T00:00:00.000Z')
    const result = formatDateForDisplay(date)
    expect(result.utcLocale).toBeTruthy()
    expect(result.utcLocale).toContain('2021')
  })

  it('provides local ISO format with offset', () => {
    const date = new Date('2021-01-01T00:00:00.000Z')
    const result = formatDateForDisplay(date)
    expect(result.localIso).toBeTruthy()
    // Should contain offset like +00:00, +02:00, -05:00, etc.
    expect(result.localIso).toMatch(/[+-]\d{2}:\d{2}$/)
  })

  it('provides locale-friendly local format', () => {
    const date = new Date('2021-01-01T00:00:00.000Z')
    const result = formatDateForDisplay(date)
    expect(result.localLocale).toBeTruthy()
  })
})

// T011: Unit tests for getUserTimezone()
describe('getUserTimezone', () => {
  it('returns a valid IANA timezone string', () => {
    const timezone = getUserTimezone()
    expect(timezone).toBeTruthy()
    expect(typeof timezone).toBe('string')
    // IANA timezones contain a slash (e.g., Europe/Helsinki, America/New_York)
    // or are UTC
    expect(timezone.includes('/') || timezone === 'UTC').toBe(true)
  })
})

// T020: Unit tests for detectEpochFormat()
describe('detectEpochFormat', () => {
  it('detects 10-digit input as seconds', () => {
    expect(detectEpochFormat('1609459200')).toBe('seconds')
  })

  it('detects 9-digit input as seconds', () => {
    expect(detectEpochFormat('160945920')).toBe('seconds')
  })

  it('detects 13-digit input as milliseconds', () => {
    expect(detectEpochFormat('1609459200000')).toBe('milliseconds')
  })

  it('detects 11-digit input as ambiguous', () => {
    expect(detectEpochFormat('16094592000')).toBe('ambiguous')
  })

  it('detects 12-digit input as ambiguous', () => {
    expect(detectEpochFormat('160945920000')).toBe('ambiguous')
  })

  it('detects 14+ digit input as milliseconds (truncation)', () => {
    expect(detectEpochFormat('16094592000001')).toBe('milliseconds')
  })

  it('handles negative values for seconds', () => {
    expect(detectEpochFormat('-86400')).toBe('seconds')
  })

  it('handles negative values for milliseconds', () => {
    expect(detectEpochFormat('-1609459200000')).toBe('milliseconds')
  })

  it('returns null for non-numeric input', () => {
    expect(detectEpochFormat('abc')).toBe(null)
  })

  it('returns null for empty input', () => {
    expect(detectEpochFormat('')).toBe(null)
  })

  it('returns null for mixed alphanumeric', () => {
    expect(detectEpochFormat('123abc')).toBe(null)
  })

  it('handles whitespace', () => {
    expect(detectEpochFormat('  1609459200  ')).toBe('seconds')
  })
})

// T026: Unit tests for dateToEpoch()
describe('dateToEpoch', () => {
  it('converts UTC datetime to epoch', () => {
    const result = dateToEpoch('2021-01-01T00:00:00', 'utc')
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.seconds).toBe(1609459200)
      expect(result.milliseconds).toBe(1609459200000)
    }
  })

  it('converts local datetime to epoch', () => {
    const result = dateToEpoch('2021-01-01T00:00:00', 'local')
    expect(result.success).toBe(true)
    if (result.success) {
      // The actual value depends on the local timezone
      expect(typeof result.seconds).toBe('number')
      expect(typeof result.milliseconds).toBe('number')
      expect(result.milliseconds).toBe(result.seconds * 1000)
    }
  })

  it('returns error for empty input', () => {
    const result = dateToEpoch('', 'utc')
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error).toBe('Please enter a valid date and time')
    }
  })

  it('returns error for invalid date', () => {
    const result = dateToEpoch('not-a-date', 'utc')
    expect(result.success).toBe(false)
  })

  it('handles Unix epoch origin', () => {
    const result = dateToEpoch('1970-01-01T00:00:00', 'utc')
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.seconds).toBe(0)
      expect(result.milliseconds).toBe(0)
    }
  })
})

// T033: Unit tests for validateEpochInput()
describe('validateEpochInput', () => {
  it('validates numeric input', () => {
    const result = validateEpochInput('1609459200')
    expect(result.valid).toBe(true)
    if (result.valid) {
      expect(result.value).toBe(1609459200)
    }
  })

  it('validates negative numeric input', () => {
    const result = validateEpochInput('-86400')
    expect(result.valid).toBe(true)
    if (result.valid) {
      expect(result.value).toBe(-86400)
    }
  })

  it('validates zero', () => {
    const result = validateEpochInput('0')
    expect(result.valid).toBe(true)
    if (result.valid) {
      expect(result.value).toBe(0)
    }
  })

  it('rejects non-numeric input', () => {
    const result = validateEpochInput('abc')
    expect(result.valid).toBe(false)
    if (!result.valid) {
      expect(result.error).toBe('Please enter a valid number')
    }
  })

  it('rejects empty input', () => {
    const result = validateEpochInput('')
    expect(result.valid).toBe(false)
    if (!result.valid) {
      expect(result.error).toBe('Please enter an epoch timestamp')
    }
  })

  it('rejects whitespace-only input', () => {
    const result = validateEpochInput('   ')
    expect(result.valid).toBe(false)
  })

  it('handles input with whitespace padding', () => {
    const result = validateEpochInput('  1609459200  ')
    expect(result.valid).toBe(true)
    if (result.valid) {
      expect(result.value).toBe(1609459200)
    }
  })

  it('rejects decimal input', () => {
    const result = validateEpochInput('1609459200.5')
    expect(result.valid).toBe(false)
  })

  it('rejects mixed alphanumeric', () => {
    const result = validateEpochInput('1609459200abc')
    expect(result.valid).toBe(false)
  })
})

