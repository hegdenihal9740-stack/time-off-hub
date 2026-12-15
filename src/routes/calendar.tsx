import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { TeamCalendarPage } from '../components/leave-workspace';
export const Route = createFileRoute('/calendar')({
  validateSearch: z.object({ month: z.number().optional() }),
  head: () => ({ meta: [{ title: 'Leaveflow | Team calendar' }, { name: 'description', content: 'Plan time off alongside your team.' }, { property: 'og:title', content: 'Leaveflow | Team calendar' }, { property: 'og:description', content: 'Plan time off alongside your team.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }] }),
  component: Calendar,
});
function Calendar() { const { month } = Route.useSearch(); const navigate = Route.useNavigate(); return <TeamCalendarPage month={Number.isFinite(month) ? Math.floor(month ?? 11) : 11} onMonth={value => navigate({ search: { month: value } })} />; }