import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { RequestsPage } from '../components/leave-workspace';
export const Route = createFileRoute('/requests')({
  validateSearch: z.object({ filter: z.string().optional() }),
  head: () => ({ meta: [{ title: 'Leaveflow | My requests' }, { name: 'description', content: 'Track your leave requests and balances.' }, { property: 'og:title', content: 'Leaveflow | My requests' }, { property: 'og:description', content: 'Track your leave requests and balances.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }] }),
  component: Requests,
});
function Requests() { const { filter } = Route.useSearch(); const navigate = Route.useNavigate(); return <RequestsPage filter={['All', 'Pending', 'Approved', 'Declined', 'Cancelled'].includes(filter ?? '') ? filter! : 'All'} onFilter={value => navigate({ search: { filter: value } })} />; }