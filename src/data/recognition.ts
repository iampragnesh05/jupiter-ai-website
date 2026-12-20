export type RecognitionType = 'support' | 'press' | 'jury';
export type RecognitionPlace = 'first-screen' | 'proof' | 'footer' | 'about';
export type RecognitionPlacement = RecognitionPlace | 'both' | RecognitionPlace[];

export interface RecognitionEntry {
  id: string;
  type: RecognitionType;
  name: string;
  detail?: string;
  logo?: string;
  logoAlt?: string;
  href?: string;
  showIn: RecognitionPlacement;
  visible?: boolean;
}

export const recognitionEntries: RecognitionEntry[] = [
  {
    id: 'google-for-startups',
    type: 'support',
    name: 'Google for Startups',
    showIn: ['proof', 'footer'],
    visible: true,
  },
  {
    id: 'istart-rajasthan',
    type: 'support',
    name: 'iStart Rajasthan',
    showIn: ['proof', 'footer'],
    visible: true,
  },
  {
    id: 'rajasthan-patrika',
    type: 'press',
    name: 'Rajasthan Patrika',
    detail: 'Featured twice in',
    showIn: ['proof', 'footer'],
    visible: true,
  },
  {
    id: 'seva-first-2026',
    type: 'jury',
    name: 'Seva First Innovation Challenge 2026',
    detail: 'Jury member. By DoIT&C Rajasthan and iStart.',
    showIn: 'about',
    visible: true,
  },
];

export function getRecognitionFor(placement: RecognitionPlace): RecognitionEntry[] {
  return recognitionEntries.filter((entry) => {
    if (entry.visible === false) return false;
    if (Array.isArray(entry.showIn)) return entry.showIn.includes(placement);
    if (entry.showIn === 'both') return placement === 'first-screen' || placement === 'about';
    return entry.showIn === placement;
  });
}
