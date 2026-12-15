import type { Content } from './types';

// All site copy lives here. `grep -n 'TODO:' src/content.ts` lists what's left.
export const content: Content = {
  // Adds noindex while true. Set to false (and update tests/content.test.ts) when the copy is real.
  draft: true,
  name: 'Brian Derickson',
  tagline: 'TODO: one-line title or pitch',
  about: [
    'TODO: who you are.',
    'TODO: what you work on now.',
    'TODO: what you do outside work.',
  ],
  links: [
    { label: 'LinkedIn', href: '' }, // TODO: https://www.linkedin.com/in/<handle>
    { label: 'Resume', href: '' }, // TODO: '/resume.pdf' once public/resume.pdf exists
    { label: 'GitHub', href: 'https://github.com/bderickson' },
    { label: 'Email', href: '' }, // TODO: 'mailto:...' if you want one
  ],
  // repoUrl is added by each project's publishing PR (see docs/publishing/checklist.md).
  projects: [
    {
      name: 'Planet Wars',
      description: 'A space-strategy game that runs in the browser.',
      tech: ['Python', 'Pygame', 'Pygbag'],
      liveUrl: 'https://planet-wars.derickson.me',
    },
    {
      name: "Today's Excuses",
      description: 'Every cosmic and tech-folklore excuse that applies today, computed in your browser.',
      tech: ['TypeScript', 'Vite', 'astronomy-engine'],
      liveUrl: 'https://excuses.derickson.me',
    },
    {
      name: 'Would You Rather',
      description: 'A mobile-first streak game for family and friends.',
      tech: ['TypeScript', 'Vite', 'Supabase'],
      liveUrl: 'https://wyr.derickson.me',
    },
    {
      name: 'STL Seasons',
      description: 'A St. Louis take on nyc-seasons, built from historical weather data.',
      tech: ['JavaScript', 'Open-Meteo'],
      liveUrl: 'https://stl-seasons.derickson.me',
    },
    {
      name: 'Mana Tracker',
      description: 'TODO: description',
      tech: ['HTML', 'JavaScript'],
      liveUrl: 'https://mana.derickson.me',
    },
  ],
};
