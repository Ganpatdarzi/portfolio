import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { about } from '../../data/portfolio';
import Button from '../design-system/Button';
import Container from '../design-system/Container';
import GlassPanel from '../design-system/GlassPanel';
import SectionHeading from '../design-system/SectionHeading';
import Reveal from '../ui/Reveal';
import Chip from '../ui/Chip';
import { Stagger, StaggerItem } from '../ui/Stagger';

export default function AboutPreview() {
  return (
    <section className="relative z-10 py-20 sm:py-24 px-5 sm:px-6 lg:px-8">
      <Container size="lg">
        <SectionHeading eyebrow="Introduction" title="About Me" />

        <div className="grid md:grid-cols-2 gap-10 lg:gap-14">
          <Reveal className="space-y-6 text-base leading-relaxed text-muted">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="pt-2">
              <Button as={Link} to="/about" variant="outline" rightIcon={<ArrowRight className="h-4 w-4" />}>
                More About Me
              </Button>
            </div>
          </Reveal>

          <GlassPanel className="p-6 sm:p-8">
            <h3 className="font-mono text-sm uppercase tracking-wider text-secondary mb-5">
              {about.strengthsHeading}
            </h3>
            <Stagger className="space-y-3" stagger={0.05}>
              {about.strengths.map((item) => (
                <StaggerItem key={item}>
                  <Chip variant="feature" className="w-full justify-between rounded-2xl">
                    <span>{item}</span>
                  </Chip>
                </StaggerItem>
              ))}
            </Stagger>
          </GlassPanel>
        </div>
      </Container>
    </section>
  );
}
