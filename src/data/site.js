export const EMAIL = 'ganpatrai112@gmail.com';
export const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID || 'mdajollo';

export const profile = {
  name: 'Ganpat Rai',
  role: 'Full-Stack Web & Mobile Developer',
  tagline: 'I turn ideas into fast, clean, and scalable web and mobile applications.',
  availability: 'Open to Opportunities',
  image: '/images/profile.jpg',
  footerNote: 'Crafted with passion in Sindh, Pakistan',
};

export const SOCIALS = {
  email: EMAIL,
  linkedin: 'https://www.linkedin.com/in/ganpat-rai-9013a2335',
  github: 'https://github.com/Ganpatdarzi',
};

/** Real resume file in public/ — renders the Download Resume button. */
export const resume = '/Resumee.pdf';

export const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Skills', to: '/skills' },
  { label: 'Experience', to: '/experience' },
  { label: 'Contact', to: '/contact' },
];
