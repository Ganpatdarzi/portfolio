import { skills, SKILL_CATEGORIES } from '../data/skills';
import Container from '../components/design-system/Container';
import SectionHeading from '../components/design-system/SectionHeading';
import SkillCard from '../components/design-system/SkillCard';
import PageHeader from '../components/ui/PageHeader';
import { Stagger } from '../components/ui/Stagger';
import usePageMeta from '../hooks/usePageMeta';
import { profile } from '../data/site';

const description = 'Technologies used across the projects in this portfolio.';

export default function Skills() {
  usePageMeta(`Skills & Stack — ${profile.name}`, description);
  const categories = SKILL_CATEGORIES.map((category) => ({
    ...category,
    items: skills.filter((skill) => skill.category === category.match),
  })).filter((category) => category.items.length > 0);

  return (
    <>
      <PageHeader
        eyebrow="Capabilities"
        title="Skills & Stack"
        description={description}
      />

      <section className="relative z-10 pb-24 px-5 sm:px-6 lg:px-8">
        <Container size="lg" className="space-y-16">
          {categories.map((category) => (
            <div key={category.id}>
              <SectionHeading title={category.title} />
              <Stagger className="grid md:grid-cols-2 gap-6" stagger={0.07}>
                {category.items.map((skill) => (
                  <SkillCard key={skill.name} skill={skill} />
                ))}
              </Stagger>
            </div>
          ))}
        </Container>
      </section>
    </>
  );
}
