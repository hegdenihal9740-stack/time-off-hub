import { describe, expect, it } from 'vitest';
import { initialState, remaining, transitionRequest, validateRequest, workdays } from '../lib/leave-store';

describe('Example leave policies', () => {
  it('counts weekdays inclusively and skips weekends', () => { expect(workdays('2026-12-18', '2026-12-21')).toBe(2); });
  it('rejects reversed dates and weekend-only requests', () => { expect(workdays('2026-12-21', '2026-12-18')).toBe(0); expect(workdays('2026-12-19', '2026-12-20')).toBe(0); });
  it('deducts approved leave and reserves pending leave when validating', () => { expect(remaining(initialState, 'Annual leave')).toBe(18); expect(remaining(initialState, 'Annual leave', true)).toBe(15); });
  it('prevents overlapping active requests', () => { expect(validateRequest(initialState, { type: 'Annual leave', start: '2026-12-22', end: '2026-12-24', reason: 'Holiday' })).toContain('already'); });
  it('prevents requests exceeding the available balance', () => { expect(validateRequest(initialState, { type: 'Personal leave', start: '2026-12-01', end: '2026-12-04', reason: 'Holiday' })).toContain('exceeds'); });
  it('requires a reason', () => { expect(validateRequest(initialState, { type: 'Sick leave', start: '2026-12-01', end: '2026-12-01', reason: ' ' })).toContain('reason'); });
  it('allows a valid request', () => { expect(validateRequest(initialState, { type: 'Annual leave', start: '2026-12-28', end: '2026-12-29', reason: 'Family time' })).toBeNull(); });
  it('only lets manager and HR demo views approve a pending request', () => { const request = initialState.requests[0]!; expect(transitionRequest(request, 'Approved', 'Employee').status).toBe('Pending'); expect(transitionRequest(request, 'Approved', 'Manager').status).toBe('Approved'); expect(transitionRequest(request, 'Approved', 'HR').status).toBe('Approved'); });
  it('cannot re-review a finalized request', () => { const request = initialState.requests[3]!; expect(transitionRequest(request, 'Declined', 'Manager')).toEqual(request); });
  it('only lets employees cancel their own pending request', () => { expect(transitionRequest(initialState.requests[0]!, 'Cancelled', 'Employee').status).toBe('Cancelled'); expect(transitionRequest(initialState.requests[2]!, 'Cancelled', 'Employee').status).toBe('Pending'); });
});