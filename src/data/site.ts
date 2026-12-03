export const SITE = {
  name: 'Literary Hub',
  groupName: 'Digital Journal · Group 4',
  tagline: 'Reading the world, otherwise.',
  mission:
    'A student-run literary magazine that reads contemporary social issues through close reading, critical theory and the places literature comes from.',
  url: 'https://literary-hub.vercel.app',
  language: 'en',
  course: 'SSE 313 · Topics in Literary Studies',
  term: 'Gasal 2026',
  institution: 'Universitas — programme to be confirmed',
  citationStyle: 'MLA 9',
  featuredEditorial: 'reading-the-world-otherwise',
  demoMode: true,
  demoNotice:
    'Preview build. Names, student IDs and essays below are sample material for design review — replace them with the group’s approved submissions before the 18 December 2026 deadline.',
} as const;

export type Site = typeof SITE;
