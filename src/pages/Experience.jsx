import { achievements, education, experience } from '../data/experience';
import GlassPanel from '../components/design-system/GlassPanel';
import Container from '../components/design-system/Container';
import SectionHeading from '../components/design-system/SectionHeading';
import EmptyState from '../components/ui/EmptyState';
import PageHeader from '../components/ui/PageHeader';
import { Stagger, StaggerItem } from '../components/ui/Stagger';
import usePageMeta from '../hooks/usePageMeta';
import { profile } from '../data/site';

function EntryList({ entries }) {
  return (
    <Stagger className="space-y-5" stagger={0.07}>
      {entries.map((entry) => (
        <StaggerItem key={`${entry.title}-${entry.period || ''}`}>
          <GlassPanel className="p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
              <h3 className="font-display text-lg font-semibold text-ink">{entry.title}</h3>
              {entry.period && <span className="font-mono text-xs text-secondary">{entry.period}</span>}
            </div>
            {entry.organization && <p className="mt-1 text-sm text-primary">{entry.organization}</p>}
            {entry.description && <p className="mt-3 text-sm leading-relaxed text-muted">{entry.description}</p>}
            {entry.tech?.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {entry.tech.map((tech) => (
                  <span key={tech} className="font-mono text-xs px-3 py-1 rounded-full bg-elevated/80 border surface-border text-muted">
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </GlassPanel>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export default function Experience() {
  usePageMeta(`Experience — ${profile.name}`, 'Professional experience, education, and achievements.');
  const sections = [
    { title: 'Professional Experience & Internships', entries: experience },
    { title: 'Education', entries: education },
    { title: 'Relevant Achievements', entries: achievements },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Journey"
        title="Experience"
        description="Professional experience, education, and achievements."
      />

      <section className="relative z-10 pb-24 px-5 sm:px-6 lg:px-8">
        <Container size="md" className="space-y-16">
          {sections.map((section) => (
            <div key={section.title}>
              <SectionHeading title={section.title} />
              {section.entries.length > 0 ? (
                <EntryList entries={section.entries} />
              ) : (
                <EmptyState
                  title={section.title}
                  message="No verified entries have been published yet."
                />
              )}
            </div>
          ))}
        </Container>
      </section>
    </>
  );
}
