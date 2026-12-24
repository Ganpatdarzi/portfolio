import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { featuredProjects } from '../../data/projects';
import Button from '../design-system/Button';
import Container from '../design-system/Container';
import ProjectCard from '../design-system/ProjectCard';
import SectionHeading from '../design-system/SectionHeading';
import { Stagger } from '../ui/Stagger';

export default function FeaturedProjects() {
  return (
    <section className="relative z-10 py-20 sm:py-24 px-5 sm:px-6 lg:px-8">
      <Container size="lg">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <SectionHeading
            eyebrow="Selected Work"
            title="Featured Projects"
            description="Real applications built across web, mobile, and backend engineering."
            className="[&>div:last-child]:mb-0"
          />
          <Button as={Link} to="/projects" variant="outline" rightIcon={<ArrowRight className="h-4 w-4" />}>
            All Projects
          </Button>
        </div>

        <Stagger className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6" stagger={0.08}>
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} to={`/projects/${project.slug}`} />
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
