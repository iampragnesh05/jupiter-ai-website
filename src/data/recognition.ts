export type RecognitionType = 'support' | 'press' | 'jury';
export type RecognitionPlacement = 'first-screen' | 'about' | 'both';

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
    showIn: 'first-screen',
    visible: true,
  },
  {
    id: 'istart-rajasthan',
    type: 'support',
    name: 'iStart Rajasthan',
    showIn: 'first-screen',
    visible: true,
  },
  {
    id: 'rajasthan-patrika',
    type: 'press',
    name: 'Rajasthan Patrika',
    detail: 'Featured twice in',
    showIn: 'first-screen',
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

export function getRecognitionFor(placement: 'first-screen' | 'about'): RecognitionEntry[] {
  return recognitionEntries.filter(
    (entry) => entry.visible !== false && (entry.showIn === placement || entry.showIn === 'both'),
  );
}
