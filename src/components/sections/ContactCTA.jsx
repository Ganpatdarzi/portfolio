import { Link } from 'react-router-dom';
import { ArrowRight, Mail } from 'lucide-react';
import { EMAIL } from '../../data/site';
import Button from '../design-system/Button';
import Container from '../design-system/Container';
import GlassPanel from '../design-system/GlassPanel';
import Reveal from '../ui/Reveal';

export default function ContactCTA() {
  return (
    <section className="relative z-10 py-20 sm:py-24 px-5 sm:px-6 lg:px-8">
      <Container size="md">
        <Reveal>
          <GlassPanel className="p-8 sm:p-12 text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-sm bg-primary/10 border border-primary/25 text-primary">
              <Mail className="h-5 w-5" />
            </span>
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.22em] text-secondary">
              Get in touch
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-ink">
              Let's Work Together
            </h2>
            <p className="mt-4 max-w-xl mx-auto text-muted">
              Have a project in mind? Feel free to reach out at{' '}
              <a href={`mailto:${EMAIL}`} className="text-primary hover:underline">
                {EMAIL}
              </a>
              .
            </p>
            <div className="mt-8 flex justify-center">
              <Button as={Link} to="/contact" rightIcon={<ArrowRight className="h-4 w-4" />}>
                Contact Me
              </Button>
            </div>
          </GlassPanel>
        </Reveal>
      </Container>
    </section>
  );
}
