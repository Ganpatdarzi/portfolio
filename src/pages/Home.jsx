import Hero from '../components/sections/Hero';
import FeaturedProjects from '../components/sections/FeaturedProjects';
import SkillsPreview from '../components/sections/SkillsPreview';
import AboutPreview from '../components/sections/AboutPreview';
import ContactCTA from '../components/sections/ContactCTA';
import usePageMeta, { DEFAULT_TITLE } from '../hooks/usePageMeta';

export default function Home() {
  usePageMeta(DEFAULT_TITLE);

  return (
    <>
      <Hero />
      <FeaturedProjects />
      <SkillsPreview />
      <AboutPreview />
      <ContactCTA />
    </>
  );
}
