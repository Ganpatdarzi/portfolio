import PageHeader from '../components/ui/PageHeader';
import Container from '../components/design-system/Container';
import ProjectGallery from '../components/sections/ProjectGallery';
import { projects } from '../data/projects';
import { profile } from '../data/site';
import usePageMeta from '../hooks/usePageMeta';

const description = `A collection of ${projects.length} web, mobile, and backend projects with real screenshots, technology stacks, and links to live demos and source code.`;

export default function Projects() {
  usePageMeta(`Projects — ${profile.name}`, description);

  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title="Projects"
        description={description}
      />
      <section className="relative z-10 pb-24 px-5 sm:px-6 lg:px-8">
        <Container size="lg">
          <ProjectGallery />
        </Container>
      </section>
    </>
  );
}
