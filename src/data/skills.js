export const skills = [
  { name: 'React', level: 90, category: 'Frontend' },
  { name: 'JavaScript', level: 90, category: 'Frontend' },
  { name: 'Tailwind CSS', level: 95, category: 'Frontend' },
  { name: 'Java', level: 85, category: 'Backend' },
  { name: 'Spring Boot', level: 85, category: 'Backend' },
  { name: 'REST APIs', level: 85, category: 'Backend' },
  { name: 'Flutter', level: 80, category: 'Mobile' },
  { name: 'Dart', level: 80, category: 'Mobile' },
];

/** Categories are only shown on the Skills page when real skills exist. */
export const SKILL_CATEGORIES = [
  { id: 'frontend', title: 'Frontend Technologies', match: 'Frontend' },
  { id: 'backend', title: 'Backend Technologies', match: 'Backend' },
  { id: 'databases', title: 'Databases', match: 'Databases' },
  { id: 'mobile', title: 'Mobile Development', match: 'Mobile' },
  { id: 'tools', title: 'Tools and Platforms', match: 'Tools' },
];
