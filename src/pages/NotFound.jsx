import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import Button from '../components/design-system/Button';
import Container from '../components/design-system/Container';
import GlassPanel from '../components/design-system/GlassPanel';
import usePageMeta from '../hooks/usePageMeta';
import { profile } from '../data/site';

export default function NotFound() {
  usePageMeta(
    `Page Not Found — ${profile.name}`,
    "The page you are looking for doesn't exist or may have moved.",
  );

  return (
    <section className="relative z-10 min-h-[75vh] flex items-center px-5 sm:px-6 lg:px-8 pt-28 pb-20">
      <Container size="sm">
        <GlassPanel className="p-10 sm:p-14 text-center">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-md bg-primary/10 border border-primary/25 text-primary">
            <Compass className="h-6 w-6" />
          </span>
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.25em] text-secondary">
            Error 404
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-ink">
            Page Not Found
          </h1>
          <p className="mt-4 text-muted">
            The page you are looking for doesn't exist or may have moved.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button as={Link} to="/" leftIcon={<ArrowLeft className="h-4 w-4" />}>
              Back Home
            </Button>
            <Button as={Link} to="/projects" variant="outline">
              View Projects
            </Button>
          </div>
        </GlassPanel>
      </Container>
    </section>
  );
}
