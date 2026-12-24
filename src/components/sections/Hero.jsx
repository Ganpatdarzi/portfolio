import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profile } from '../../data/site';
import { EASE } from '../../lib/motion';
import Badge from '../design-system/Badge';
import Button from '../design-system/Button';
import Container from '../design-system/Container';
import SocialLinks from '../design-system/SocialLinks';
import ResumeButton from '../ui/ResumeButton';
import { Stagger, StaggerItem } from '../ui/Stagger';
import TextReveal from '../ui/TextReveal';

export default function Hero() {
  const reduced = useReducedMotion();

  return (
    <section className="relative z-10 min-h-screen flex items-center pt-28 pb-20 px-5 sm:px-6 lg:px-8">
      <Container size="lg" className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center">
        <Stagger animateOnView={false} stagger={0.09} className="text-center lg:text-left">
          <StaggerItem>
            <Badge variant="status" dot>{profile.availability}</Badge>
          </StaggerItem>

          <TextReveal
            as="h1"
            text={profile.name}
            stagger={0.07}
            delay={0.12}
            className="mt-7 font-display text-5xl sm:text-6xl lg:text-display-lg font-bold leading-[1.05] text-ink"
          />

          <TextReveal
            as="p"
            text={profile.role}
            stagger={0.045}
            delay={0.22}
            className="mt-4 text-xl sm:text-2xl font-medium text-muted"
          />

          <StaggerItem>
            <p className="mt-5 max-w-xl mx-auto lg:mx-0 text-base leading-relaxed text-muted">
              {profile.tagline}
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="mt-9 flex flex-wrap justify-center lg:justify-start gap-3">
              <Button as={Link} to="/projects" rightIcon={<ArrowRight className="h-4 w-4" />}>
                View Projects
              </Button>
              <ResumeButton />
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="mt-12">
              <SocialLinks />
            </div>
          </StaggerItem>
        </Stagger>

        <motion.div
          initial={{ opacity: 0, scale: reduced ? 1 : 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : 0.15, ease: EASE }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div
            className="absolute -inset-6 rounded-xl blur-3xl"
            style={{ background: 'radial-gradient(circle, rgb(var(--accent) / 0.12), transparent 70%)' }}
            aria-hidden="true"
          />
          <div className="relative glass-panel rounded-xl p-3">
            <div className="relative overflow-hidden rounded-md">
              <img
                src={profile.image}
                alt={profile.name}
                width={480}
                height={640}
                loading="eager"
                className="w-full aspect-[3/4] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-canvas/40 via-transparent to-transparent" aria-hidden="true" />
            </div>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 glass-panel rounded-full px-4 py-1.5 font-mono text-[11px] text-secondary whitespace-nowrap">
              Web · Mobile · Backend
            </div>
          </div>
          <span className="absolute -top-3 -left-3 h-8 w-8 rounded-tl-xl border-l-2 border-t-2 border-primary/60" aria-hidden="true" />
          <span className="absolute -bottom-3 -right-3 h-8 w-8 rounded-br-xl border-b-2 border-r-2 border-secondary/60" aria-hidden="true" />
        </motion.div>
      </Container>
    </section>
  );
}
