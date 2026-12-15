import { createFileRoute } from "@tanstack/react-router";
import { Overview } from "../components/leave-workspace";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: 'Leaveflow | Overview' }, { name: 'description', content: 'Request time off, track your leave balance, and stay in sync with your team.' }, { property: 'og:title', content: 'Leaveflow | Overview' }, { property: 'og:description', content: 'A calmer company leave workspace.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }] }),
  component: Overview,
});

// IMPORTANT: Replace this placeholder. See ./README.md for routing conventions.
