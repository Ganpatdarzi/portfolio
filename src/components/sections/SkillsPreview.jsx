import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { skills } from '../../data/skills';
import Button from '../design-system/Button';
import Container from '../design-system/Container';
import SectionHeading from '../design-system/SectionHeading';
import SkillCard from '../design-system/SkillCard';
import { Stagger } from '../ui/Stagger';

export default function SkillsPreview() {
  return (
    <section className="relative z-10 py-20 sm:py-24 px-5 sm:px-6 lg:px-8">
      <Container size="lg">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <SectionHeading
            eyebrow="Technical Stack"
            title="Skills & Stack"
            className="[&>div:last-child]:mb-0"
          />
          <Button as={Link} to="/skills" variant="outline" rightIcon={<ArrowRight className="h-4 w-4" />}>
            All Skills
          </Button>
        </div>

        <Stagger className="mt-12 grid md:grid-cols-2 gap-6" stagger={0.07}>
          {skills.map((skill) => (
            <SkillCard key={skill.name} skill={skill} />
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
