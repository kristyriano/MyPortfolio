// Unit tests for the date helpers used by Projects and Education
import { describe, it, expect } from 'vitest'
import { toInputDate, formatMonthYear, sortByCompletion } from './dates.js'

describe('date helpers', () => {
  it('turns a MongoDB date into YYYY-MM-DD for a date field', () => {
    expect(toInputDate('2026-11-03T00:00:00.000Z')).toBe('2026-11-03')
    expect(toInputDate(null)).toBe('')
  })

  it('formats a date as month and year', () => {
    expect(formatMonthYear('2023-10-15T00:00:00.000Z')).toBe('Oct 2023')
    expect(formatMonthYear(undefined)).toBe('')
  })

  it('puts records in progress first, then the newest first', () => {
    const records = [
      { title: 'Old', completion: '2021-01-01' },
      { title: 'In progress' },
      { title: 'New', completion: '2025-06-01' },
    ]
    expect(sortByCompletion(records).map((record) => record.title)).toEqual(['In progress', 'New', 'Old'])
  })
})
