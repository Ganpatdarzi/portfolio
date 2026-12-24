import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Code2, ExternalLink } from 'lucide-react';
import Badge from '../components/design-system/Badge';
import Button from '../components/design-system/Button';
import Container from '../components/design-system/Container';
import GlassPanel from '../components/design-system/GlassPanel';
import ImageZoom from '../components/ui/ImageZoom';
import Reveal from '../components/ui/Reveal';
import { Stagger, StaggerItem } from '../components/ui/Stagger';
import NotFound from './NotFound';
import { getProjectBySlug, projects } from '../data/projects';
import { profile } from '../data/site';
import usePageMeta from '../hooks/usePageMeta';

const DETAIL_BLOCKS = [
  { key: 'problem', title: 'Problem Statement' },
  { key: 'solution', title: 'Solution' },
  { key: 'features', title: 'Main Features', list: true },
  { key: 'architecture', title: 'Architecture' },
  { key: 'challenges', title: 'Challenges and Learnings', list: true },
];

function DetailBlock({ title, content, list }) {
  return (
    <GlassPanel className="p-6 sm:p-8">
      <h2 className="font-display text-xl font-semibold text-ink">{title}</h2>
      {list && Array.isArray(content) ? (
        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted list-disc pl-5">
          {content.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-sm leading-relaxed text-muted">{content}</p>
      )}
    </GlassPanel>
  );
}

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  usePageMeta(
    project ? `${project.name} — ${profile.name}` : `Page Not Found — ${profile.name}`,
    project?.description || "The page you are looking for doesn't exist or may have moved.",
  );

  if (!project) return <NotFound />;

  const index = projects.findIndex((item) => item.slug === project.slug);
  const previous = index > 0 ? projects[index - 1] : null;
  const next = index < projects.length - 1 ? projects[index + 1] : null;
  const screenshots = project.screenshots?.length
    ? project.screenshots
    : project.image
      ? [project.image]
      : [];

  return (
    <>
      <div className="relative z-10 pt-32 sm:pt-40 pb-10 px-5 sm:px-6 lg:px-8">
        <Container size="md">
          <Link
            to="/projects"
            className="focus-ring inline-flex items-center gap-2 rounded-md font-mono text-xs text-muted hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            All Projects
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Badge variant="primary">{project.type}</Badge>
            <span className="font-mono text-xs text-muted">
              {String(project.id).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </span>
          </div>

          <h1 className="mt-5 font-display text-4xl sm:text-5xl font-bold text-ink leading-tight">
            {project.name}
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-muted">
            {project.description}
          </p>
          <div className="h-1 w-20 mt-8 rounded-full accent-gradient" />

          <div className="mt-8 flex flex-wrap gap-3">
            {project.live && (
              <Button
                as="a"
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                rightIcon={<ExternalLink className="h-4 w-4" />}
              >
                Live Demo
              </Button>
            )}
            {project.github && (
              <Button
                as="a"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                leftIcon={<Code2 className="h-4 w-4" />}
              >
                View Code
              </Button>
            )}
          </div>
        </Container>
      </div>

      <section className="relative z-10 pb-24 px-5 sm:px-6 lg:px-8">
        <Container size="md" className="space-y-12">
          {screenshots.length > 0 && (
            <div className="space-y-6">
              <h2 className="font-display text-2xl font-semibold text-ink">Screenshots</h2>
              <Stagger className="space-y-6" stagger={0.08}>
                {screenshots.map((src, i) => (
                  <StaggerItem key={src}>
                    <motion.div initial="rest" whileHover="hover" className="overflow-hidden rounded-xl">
                      <GlassPanel className="p-2 sm:p-3 overflow-hidden">
                        <ImageZoom
                          src={src}
                          alt={`${project.name} screenshot ${i + 1}`}
                          width={1918}
                          height={950}
                          loading={i === 0 ? 'eager' : 'lazy'}
                          decoding="async"
                          className="w-full h-auto rounded-md border surface-border"
                        />
                      </GlassPanel>
                    </motion.div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          )}

          <Reveal>
            <GlassPanel className="p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-ink">Technology Stack</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
              </div>
            </GlassPanel>
          </Reveal>

          <Stagger className="space-y-12" stagger={0.07}>
            {DETAIL_BLOCKS.map((block) => {
              const content = project[block.key];
              if (!content || (Array.isArray(content) && content.length === 0)) return null;
              return (
                <StaggerItem key={block.key}>
                  <DetailBlock title={block.title} content={content} list={block.list} />
                </StaggerItem>
              );
            })}
          </Stagger>

          {(previous || next) && (
            <nav
              aria-label="Project navigation"
              className="pt-8 border-t surface-border flex flex-col sm:flex-row justify-between gap-4"
            >
              {previous ? (
                <Link
                  to={`/projects/${previous.slug}`}
                  className="focus-ring glass-panel hover-glow rounded-md px-5 py-4 flex items-center gap-3 text-sm"
                >
                  <ArrowLeft className="h-4 w-4 text-secondary shrink-0" />
                  <span>
                    <span className="block font-mono text-[11px] text-muted">Previous</span>
                    <span className="font-medium text-ink">{previous.name}</span>
                  </span>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link
                  to={`/projects/${next.slug}`}
                  className="focus-ring glass-panel hover-glow rounded-md px-5 py-4 flex items-center justify-end gap-3 text-sm text-right"
                >
                  <span>
                    <span className="block font-mono text-[11px] text-muted">Next</span>
                    <span className="font-medium text-ink">{next.name}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-secondary shrink-0" />
                </Link>
              )}
            </nav>
          )}
        </Container>
      </section>
    </>
  );
}
