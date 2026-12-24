import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { projects } from '../../data/projects';
import ProjectCard from '../design-system/ProjectCard';
import { Stagger } from '../ui/Stagger';
import ProjectFilter from './ProjectFilter';

export default function ProjectGallery({ items = projects }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const filtered =
    activeFilter === 'All' ? items : items.filter((project) => project.type === activeFilter);

  return (
    <div>
      <ProjectFilter activeFilter={activeFilter} onChange={setActiveFilter} />
      <Stagger className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" stagger={0.06} layout="position">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              to={`/projects/${project.slug}`}
            />
          ))}
        </AnimatePresence>
      </Stagger>
    </div>
  );
}
