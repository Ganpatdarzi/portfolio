import { Mail } from 'lucide-react';
import { EMAIL, SOCIALS } from '../data/site';
import { useClipboard } from '../hooks/useClipboard';
import Button from '../components/design-system/Button';
import Container from '../components/design-system/Container';
import GlassPanel from '../components/design-system/GlassPanel';
import SocialLinks from '../components/design-system/SocialLinks';
import ContactForm from '../components/sections/ContactForm';
import PageHeader from '../components/ui/PageHeader';
import Reveal from '../components/ui/Reveal';
import usePageMeta from '../hooks/usePageMeta';
import { profile } from '../data/site';

export default function Contact() {
  usePageMeta(`Contact — ${profile.name}`, 'Have a project in mind? Feel free to reach out.');
  const { copied, error, copy } = useClipboard();

  return (
    <>
      <PageHeader
        eyebrow="Get in Touch"
        title="Contact"
        description="Have a project in mind? Feel free to reach out."
      />

      <section className="relative z-10 pb-24 px-5 sm:px-6 lg:px-8">
        <Container size="lg" className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8 items-start">
          <Reveal>
            <GlassPanel className="p-6 sm:p-8 space-y-8">
              <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-sm bg-primary/10 border border-primary/25 text-primary">
                  <Mail className="h-5 w-5" />
                </span>
                <h2 className="mt-6 font-display text-2xl font-semibold text-ink">Email</h2>
                <a
                  href={`mailto:${EMAIL}`}
                  className="focus-ring mt-2 inline-block rounded text-sm text-muted hover:text-primary transition-colors break-all"
                >
                  {EMAIL}
                </a>
                <div className="mt-4">
                  <Button variant="outline" size="sm" onClick={() => copy(EMAIL)}>
                    {copied ? 'Copied ✓' : error ? 'Copy failed' : 'Copy Email'}
                  </Button>
                </div>
              </div>

              <div className="pt-6 border-t surface-border">
                <h2 className="font-display text-lg font-semibold text-ink">Social Links</h2>
                <p className="mt-2 text-sm text-muted">Connect on LinkedIn or browse code on GitHub.</p>
                <div className="mt-4">
                  <SocialLinks compact />
                </div>
              </div>

              <div className="pt-6 border-t surface-border font-mono text-xs text-muted">
                <span>LinkedIn: {SOCIALS.linkedin.replace('https://', '')}</span>
              </div>
            </GlassPanel>
          </Reveal>

          <Reveal delay={0.08}>
            <ContactForm />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
