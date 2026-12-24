import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Code2, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EASE, projectCardVariants } from '../../lib/motion';
import ImageZoom from '../ui/ImageZoom';
import Badge from './Badge';
import GlassPanel from './GlassPanel';

const CATEGORY_TINTS = {
  'Web App': 'from-primary/25 via-secondary/10 to-transparent',
  'Mobile App': 'from-secondary/25 via-primary/10 to-transparent',
  Backend: 'from-primary/30 via-elevated/20 to-transparent',
};

const CATEGORY_BADGE = {
  'Web App': 'primary',
  'Mobile App': 'secondary',
  Backend: 'outline',
};

export default function ProjectCard({ project, to = null }) {
  const reduced = useReducedMotion();
  const tint = CATEGORY_TINTS[project.type] || CATEGORY_TINTS['Web App'];
  const badgeVariant = CATEGORY_BADGE[project.type] || 'primary';

  return (
    <motion.div
      layout={reduced ? false : 'position'}
      variants={projectCardVariants(reduced)}
      whileHover="hover"
      className="h-full"
    >
      <GlassPanel interactive className="group h-full flex flex-col overflow-hidden">
        <div
          className={`relative h-48 bg-gradient-to-br ${tint} flex items-center justify-center overflow-hidden border-b surface-border`}
        >
          <div className="absolute inset-0 animated-grid opacity-60" aria-hidden="true" />

          {project.image ? (
            <ImageZoom
              src={project.image}
              alt={`${project.name} preview`}
              width={1918}
              height={950}
              loading="lazy"
              decoding="async"
              className="relative h-full w-full object-cover object-center"
            />
          ) : (
            <>
              <div
                className={`absolute -right-10 -top-10 h-44 w-44 rounded-full bg-gradient-to-br ${project.gradient} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20`}
                aria-hidden="true"
              />
              <motion.span
                variants={{
                  hidden: { scale: 1 },
                  visible: { scale: 1 },
                  exit: { scale: 1 },
                  hover: { scale: reduced ? 1 : 1.06 },
                }}
                transition={{ duration: reduced ? 0 : 0.6, ease: EASE }}
                className="relative font-display text-8xl font-bold text-ink/[0.08] group-hover:text-ink/[0.14] transition-colors select-none"
              >
                {project.name.charAt(0)}
              </motion.span>
            </>
          )}

          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/60 via-transparent to-canvas/25"
            aria-hidden="true"
          />
          <span className="absolute top-4 left-5 rounded-full bg-canvas/70 px-2 py-0.5 font-mono text-xs text-muted backdrop-blur-sm">
            {String(project.id).padStart(2, '0')}
          </span>
          <Badge variant={badgeVariant} className="absolute top-4 right-4 backdrop-blur-sm">
            {project.type}
          </Badge>
        </div>

        <div className="p-6 flex flex-col flex-1">
          <h3 className="font-display font-semibold text-lg mb-2 text-ink">
            {to ? (
              <Link to={to} className="focus-ring rounded-md hover:text-primary transition-colors">
                {project.name}
              </Link>
            ) : (
              project.name
            )}
          </h3>
          <p className="text-sm leading-relaxed text-muted mb-5 line-clamp-3">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech.map((tech) => (
              <Badge key={tech} size="sm">
                {tech}
              </Badge>
            ))}
          </div>

          <div className="mt-auto pt-5 border-t surface-border flex flex-wrap gap-5 text-sm font-medium">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex items-center gap-1.5 rounded-md text-primary hover:underline"
              >
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex items-center gap-1.5 rounded-md text-secondary hover:underline"
              >
                <Code2 className="h-4 w-4" />
                View Code
              </a>
            )}
            {to && (
              <Link
                to={to}
                className="focus-ring inline-flex items-center gap-1.5 rounded-md text-muted hover:text-ink transition-colors"
              >
                Details
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>
      </GlassPanel>
    </motion.div>
  );
}
