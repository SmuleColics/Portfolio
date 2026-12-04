import { useSearchParams } from 'react-router-dom';
import { projects } from '../data.js';
import { PageHeader, ProjectCard, ProjectModal, useDocumentTitle } from '../components/ui.jsx';

export default function Projects() {
  useDocumentTitle('Projects');
  // The open project lives in the URL (?project=slug), so search results can link straight to a project.
  const [params, setParams] = useSearchParams();
  const open = projects.find((p) => p.slug === params.get('project')) ?? null;
  const setOpen = (p) => setParams(p ? { project: p.slug } : {}, { replace: true });

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Projects" intro="A collection of my web development work. Select a project to see the full details." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard key={p.title} project={p} onOpen={setOpen} />
        ))}
      </div>
      {open && <ProjectModal project={open} onClose={() => setOpen(null)} />}
    </div>
  );
}
