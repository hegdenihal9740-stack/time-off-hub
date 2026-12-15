export type LeaveType = 'Annual leave' | 'Sick leave' | 'Personal leave';
export type Status = 'Pending' | 'Approved' | 'Declined' | 'Cancelled';
export type DemoRole = 'Employee' | 'Manager' | 'HR';
export interface LeaveRequest { id: string; employee: string; initials: string; department: string; type: LeaveType; start: string; end: string; days: number; reason: string; status: Status; }
export interface Policy { annual: number; sick: number; personal: number; }
export interface LeaveState { requests: LeaveRequest[]; policy: Policy; }
export const currentEmployee = 'Alex Morgan';
export const initialState: LeaveState = {
  policy: { annual: 24, sick: 10, personal: 4 },
  requests: [
    { id: 'LF-1048', employee: currentEmployee, initials: 'AM', department: 'Design', type: 'Annual leave', start: '2026-12-21', end: '2026-12-23', days: 3, reason: 'Spending some time with family over the holidays.', status: 'Pending' },
    { id: 'LF-1047', employee: 'Jamie Chen', initials: 'JC', department: 'Engineering', type: 'Annual leave', start: '2026-12-17', end: '2026-12-18', days: 2, reason: 'A short winter getaway.', status: 'Approved' },
    { id: 'LF-1046', employee: 'Olivia Reed', initials: 'OR', department: 'Marketing', type: 'Personal leave', start: '2026-12-16', end: '2026-12-16', days: 1, reason: 'Personal appointment.', status: 'Pending' },
    { id: 'LF-1045', employee: currentEmployee, initials: 'AM', department: 'Design', type: 'Sick leave', start: '2026-11-12', end: '2026-11-13', days: 2, reason: 'Rest and recovery.', status: 'Approved' },
    { id: 'LF-1044', employee: currentEmployee, initials: 'AM', department: 'Design', type: 'Annual leave', start: '2026-10-05', end: '2026-10-12', days: 6, reason: 'Autumn holiday.', status: 'Approved' },
    { id: 'LF-1043', employee: currentEmployee, initials: 'AM', department: 'Design', type: 'Personal leave', start: '2026-09-18', end: '2026-09-18', days: 1, reason: 'Personal appointment.', status: 'Approved' },
    { id: 'LF-1042', employee: 'Sam Wilson', initials: 'SW', department: 'Design', type: 'Annual leave', start: '2026-12-22', end: '2026-12-24', days: 3, reason: 'Family holiday.', status: 'Approved' },
  ],
};
const key = 'leaveflow-demo-v1';
export function readState(): LeaveState {
  try { const raw = localStorage.getItem(key); if (!raw) return structuredClone(initialState); const parsed = JSON.parse(raw) as LeaveState; if (Array.isArray(parsed.requests) && typeof parsed.policy?.annual === 'number' && typeof parsed.policy.sick === 'number' && typeof parsed.policy.personal === 'number') return parsed; } catch { /* Fall back to the example workspace. */ }
  return structuredClone(initialState);
}
export function writeState(state: LeaveState) { localStorage.setItem(key, JSON.stringify(state)); }
export function workdays(start: string, end: string): number {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(start) || !/^\d{4}-\d{2}-\d{2}$/.test(end)) return 0;
  const first = new Date(`${start}T12:00:00Z`); const last = new Date(`${end}T12:00:00Z`);
  if (!Number.isFinite(+first) || !Number.isFinite(+last) || first > last || (+last - +first) / 86400000 > 366) return 0;
  let days = 0; for (const day = new Date(first); day <= last; day.setUTCDate(day.getUTCDate() + 1)) if (day.getUTCDay() !== 0 && day.getUTCDay() !== 6) days++;
  return days;
}
export function allowance(policy: Policy, type: LeaveType) { return type === 'Annual leave' ? policy.annual : type === 'Sick leave' ? policy.sick : policy.personal; }
export function remaining(state: LeaveState, type: LeaveType, reservePending = false) {
  return allowance(state.policy, type) - state.requests.filter(r => r.employee === currentEmployee && r.type === type && (r.status === 'Approved' || (reservePending && r.status === 'Pending'))).reduce((sum, r) => sum + r.days, 0);
}
export function validateRequest(state: LeaveState, input: { type: LeaveType; start: string; end: string; reason: string }): string | null {
  const days = workdays(input.start, input.end);
  if (!days) return 'Choose a valid date range with at least one working day (Monday–Friday), within one year.';
  if (!input.reason.trim()) return 'Please add a reason for your leave.';
  if (state.requests.some(r => r.employee === currentEmployee && (r.status === 'Pending' || r.status === 'Approved') && input.start <= r.end && input.end >= r.start)) return 'You already have a leave request for these dates.';
  if (days > remaining(state, input.type, true)) return 'This request exceeds your available balance, including pending requests.';
  return null;
}
export function transitionRequest(request: LeaveRequest, status: Status, role: DemoRole): LeaveRequest {
  if (request.status !== 'Pending') return request;
  if ((status === 'Approved' || status === 'Declined') && role !== 'Employee') return { ...request, status };
  if (status === 'Cancelled' && request.employee === currentEmployee) return { ...request, status };
  return request;
}
export function formatDate(date: string) { return new Date(`${date}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }); }
export function dateRange(request: LeaveRequest) { return request.start === request.end ? formatDate(request.start) : `${formatDate(request.start)} – ${formatDate(request.end)}`; }