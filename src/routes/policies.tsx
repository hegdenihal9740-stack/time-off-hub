import { createFileRoute } from '@tanstack/react-router';
import { PoliciesPage } from '../components/leave-workspace';
export const Route = createFileRoute('/policies')({
  head: () => ({ meta: [{ title: 'Leaveflow | Leave policies' }, { name: 'description', content: 'Understand and manage company leave allowances.' }, { property: 'og:title', content: 'Leaveflow | Leave policies' }, { property: 'og:description', content: 'Understand and manage company leave allowances.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }] }),
  component: PoliciesPage,
});