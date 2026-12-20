export type Theme = 'cobalt' | 'paper' | 'yellow' | 'green' | 'blue';

/** Themes with paper text: the header uses the paper wordmark on these. */
export const darkThemes: readonly Theme[] = ['cobalt', 'green'];

export const contact = {
  whatsapp: {
    href: 'https://wa.me/919116955257',
    display: '+91 91169 55257',
  },
  email: {
    href: 'mailto:info@jupiter-ai.co',
    display: 'info@jupiter-ai.co',
  },
} as const;

export interface ChapterMeta {
  id: string;
  number: number;
  label: string;
  theme: Theme;
  /** Text for the header menu. Omit to leave the chapter out of the menu. */
  nav?: string;
}

export const chapters: ChapterMeta[] = [
  { id: 'hero', number: 1, label: 'Hero', theme: 'cobalt' },
  { id: 'leak', number: 2, label: 'The Leak', theme: 'paper', nav: 'The Leak' },
  { id: 'proof', number: 3, label: 'The Proof', theme: 'yellow', nav: 'The Proof' },
  { id: 'plan', number: 4, label: 'The Plan', theme: 'green', nav: 'The Plan' },
  { id: 'pricing', number: 5, label: 'Pricing and FAQ', theme: 'paper', nav: 'Pricing' },
  { id: 'autopilot', number: 6, label: 'Autopilot', theme: 'blue', nav: 'Autopilot' },
  { id: 'final-cta', number: 7, label: 'Final CTA', theme: 'cobalt' },
];

export const navItems = chapters
  .filter((c): c is ChapterMeta & { nav: string } => Boolean(c.nav))
  .map((c) => ({ href: `#${c.id}`, label: c.nav }));

export function getChapter(id: string): ChapterMeta {
  const chapter = chapters.find((c) => c.id === id);
  if (!chapter) throw new Error(`Unknown chapter: ${id}`);
  return chapter;
}
