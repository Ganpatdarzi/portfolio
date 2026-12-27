import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { about } from '../data/portfolio';
import { achievements, education } from '../data/experience';
import Badge from '../components/design-system/Badge';
import Button from '../components/design-system/Button';
import Container from '../components/design-system/Container';
import GlassPanel from '../components/design-system/GlassPanel';
import SectionHeading from '../components/design-system/SectionHeading';
import EmptyState from '../components/ui/EmptyState';
import PageHeader from '../components/ui/PageHeader';
import Reveal from '../components/ui/Reveal';
import { Stagger, StaggerItem } from '../components/ui/Stagger';
import usePageMeta from '../hooks/usePageMeta';
import { profile } from '../data/site';

export default function About() {
  usePageMeta(`About Me — ${profile.name}`, about.paragraphs[0]);

  return (
    <>
      <PageHeader
        eyebrow="Profile"
        title="About Me"
        description={about.paragraphs[0]}
      />

      <section className="relative z-10 pb-24 px-5 sm:px-6 lg:px-8">
        <Container size="lg" className="space-y-20">
          <div>
            <SectionHeading eyebrow="Introduction" title="Who I Am" />
            <Reveal className="max-w-3xl space-y-6 text-base leading-relaxed text-muted">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Reveal>
          </div>

          <div>
            <SectionHeading eyebrow="Background" title="Personal Development Journey" />
            <GlassPanel className="p-6 sm:p-8 max-w-3xl">
              <p className="text-base leading-relaxed text-muted">{about.paragraphs[1]}</p>
            </GlassPanel>
          </div>

          <div>
            <SectionHeading eyebrow="Approach" title={about.strengthsHeading} />
            <Stagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4" stagger={0.06}>
              {about.strengths.map((item, index) => (
                <StaggerItem key={item}>
                  <GlassPanel className="p-5 flex items-center justify-between gap-4">
                    <span className="font-medium text-ink">{item}</span>
                    <Badge variant="primary" size="sm">{String(index + 1).padStart(2, '0')}</Badge>
                  </GlassPanel>
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          {(education.length > 0 || achievements.length > 0) && (
            <div>
              <SectionHeading eyebrow="Credentials" title="Education & Achievements" />
              <div className="space-y-6">
                {education.map((entry) => (
                  <GlassPanel key={entry.title} className="p-6">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-ink">{entry.title}</h3>
                      {entry.period && <span className="font-mono text-xs text-secondary">{entry.period}</span>}
                    </div>
                    {entry.organization && <p className="mt-1 text-sm text-primary">{entry.organization}</p>}
                    {entry.description && <p className="mt-2 text-sm text-muted">{entry.description}</p>}
                  </GlassPanel>
                ))}
                {achievements.map((entry) => (
                  <GlassPanel key={entry.title} className="p-6">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-ink">{entry.title}</h3>
                      {entry.period && <span className="font-mono text-xs text-secondary">{entry.period}</span>}
                    </div>
                    {entry.organization && <p className="mt-1 text-sm text-primary">{entry.organization}</p>}
                    {entry.description && <p className="mt-2 text-sm text-muted">{entry.description}</p>}
                  </GlassPanel>
                ))}
              </div>
            </div>
          )}

          {education.length === 0 && achievements.length === 0 && (
            <EmptyState
              title="Education & Achievements"
              message="No verified education or achievement entries have been published yet."
            />
          )}

          <div className="flex flex-wrap gap-3">
            <Button as={Link} to="/projects" rightIcon={<ArrowRight className="h-4 w-4" />}>
              View Projects
            </Button>
            <Button as={Link} to="/contact" variant="outline">
              Get in Touch
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
