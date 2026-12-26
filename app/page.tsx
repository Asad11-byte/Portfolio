import { getProjects } from '@/lib/db';
import HomeClient from '@/components/HomeClient';

// Server component: reads the current project list at request time so the
// grid always reflects whatever was last saved from /admin.
export const dynamic = 'force-dynamic';

export default async function Home() {
  const projects = await getProjects();
  return <HomeClient projects={projects} />;
}
