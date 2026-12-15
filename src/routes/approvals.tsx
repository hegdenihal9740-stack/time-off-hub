import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { ApprovalsPage } from '../components/leave-workspace';
export const Route = createFileRoute('/approvals')({
  validateSearch: z.object({ filter: z.string().optional() }),
  head: () => ({ meta: [{ title: 'Leaveflow | Approvals' }, { name: 'description', content: 'Review employee leave requests.' }, { property: 'og:title', content: 'Leaveflow | Approvals' }, { property: 'og:description', content: 'Review employee leave requests.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }] }),
  component: Approvals,
});
function Approvals() { const { filter } = Route.useSearch(); const navigate = Route.useNavigate(); return <ApprovalsPage filter={['All', 'Pending', 'Approved', 'Declined', 'Cancelled'].includes(filter ?? '') ? filter! : 'Pending'} onFilter={value => navigate({ search: { filter: value } })} />; }