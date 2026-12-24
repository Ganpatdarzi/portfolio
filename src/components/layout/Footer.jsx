import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { NAV_ITEMS, profile } from '../../data/site';
import SocialLinks from '../design-system/SocialLinks';
import Container from '../design-system/Container';

export default function Footer() {
  const backToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t surface-border py-12 px-5 sm:px-6 lg:px-8">
      <Container size="lg" className="flex flex-col items-center gap-7">
        <SocialLinks compact />

        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-mono text-muted">
          {NAV_ITEMS.map((item) => (
            <Link key={item.to} to={item.to} className="focus-ring rounded hover:text-primary transition-colors">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-muted text-center">
          <span>
            © {new Date().getFullYear()} {profile.name} • {profile.footerNote}
          </span>
          <button
            type="button"
            onClick={backToTop}
            className="focus-ring inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-mono text-primary hover:underline"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Back to top
          </button>
        </div>
      </Container>
    </footer>
  );
}
