import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const EQ_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'eq-richter', label: 'Richter scale' },
  { id: 'eq-mw', label: 'Moment magnitude scale' },
  { id: 'eq-mmi', label: 'Modified Mercalli intensity scale' },
  { id: 'eq-energy', label: 'Earthquake magnitude and energy' },
  { id: 'eq-powerful', label: 'Most powerful earthquakes' },
  { id: 'eq-safety', label: 'Earthquake safety and warnings' },
  { id: 'eq-faq', label: 'FAQs' },
];

export const MMI_ROWS: readonly { level: string; title: string; description: string }[] = [
  { level: 'I', title: 'Not felt', description: 'Not felt except by a very few under especially favorable conditions.' },
  { level: 'II', title: 'Weak', description: 'Felt only by a few persons at rest, especially on upper floors.' },
  { level: 'III', title: 'Weak', description: 'Felt quite noticeably indoors; standing motor cars may rock slightly.' },
  { level: 'IV', title: 'Light', description: 'Felt indoors by many; windows, doors, and dishes disturbed.' },
  { level: 'V', title: 'Moderate', description: 'Felt by nearly everyone; some dishes and windows broken.' },
  { level: 'VI', title: 'Strong', description: 'Felt by all; many frightened; slight damage to poorly built structures.' },
  { level: 'VII', title: 'Very strong', description: 'Damage negligible in well-designed buildings; considerable in poorly built ones.' },
  { level: 'VIII', title: 'Severe', description: 'Slight damage in specially designed structures; considerable elsewhere; chimneys fall.' },
  { level: 'IX', title: 'Violent', description: 'Damage considerable in specially designed structures; buildings shifted off foundations.' },
  { level: 'X', title: 'Extreme', description: 'Some well-built wooden structures destroyed; rails bent.' },
  { level: 'XI', title: 'Extreme', description: 'Few, if any, masonry structures remain standing; bridges destroyed.' },
  { level: 'XII', title: 'Extreme', description: 'Damage total; waves seen on ground surfaces; objects thrown into the air.' },
];

/** Verified historical moment magnitudes (USGS / accepted catalogs). */
export const HISTORICAL_QUAKES: readonly {
  name: string;
  year: number;
  location: string;
  magnitude: string;
}[] = [
  { name: 'Valdivia', year: 1960, location: 'Chile', magnitude: 'Mw 9.5' },
  { name: 'Great Alaska', year: 1964, location: 'Alaska, USA', magnitude: 'Mw 9.2' },
  { name: 'Sumatra–Andaman', year: 2004, location: 'Indian Ocean', magnitude: 'Mw 9.1' },
  { name: 'Tōhoku', year: 2011, location: 'Japan', magnitude: 'Mw 9.1' },
  { name: 'Kamchatka', year: 1952, location: 'Russia', magnitude: 'Mw 9.0' },
  { name: 'Ecuador–Colombia', year: 1906, location: 'Ecuador / Colombia', magnitude: 'Mw ≈8.8' },
  { name: 'Maule', year: 2010, location: 'Chile', magnitude: 'Mw 8.8' },
  { name: 'Assam–Tibet', year: 1950, location: 'India / China', magnitude: 'Mw 8.6' },
];

export const EQ_FAQS: readonly FAQItem[] = [
  {
    question:
      'What is the difference between earthquake magnitude and intensity?',
    answer:
      'Magnitude describes the overall size of the earthquake (energy/moment related). Intensity (for example MMI) describes observed shaking and effects at a particular place—so one earthquake can have many intensity values.',
  },
  {
    question: 'What is the Richter scale?',
    answer:
      'The original Richter (local) magnitude ML estimates size from seismic-wave amplitude and distance with a logarithmic scale. It is not ideal for the largest earthquakes; modern catalogs often report moment magnitude Mw instead.',
  },
  {
    question: 'What is the moment magnitude scale?',
    answer:
      'Mw is based on seismic moment M₀ (related to fault area, slip, and rock rigidity): Mw = (2/3)(log₁₀ M₀ − 9.1) with M₀ in N·m. It is widely used for reporting large earthquakes.',
  },
  {
    question:
      'How much stronger is a magnitude 6 earthquake than a magnitude 5 earthquake?',
    answer:
      'Under the usual logarithmic interpretations, wave amplitude is about 10× larger for +1 magnitude, while approximate radiated energy increases by about 10^1.5 ≈ 31.6×. Those ratios are not the same thing.',
  },
  {
    question: 'How is earthquake energy calculated?',
    answer:
      'This tool uses the empirical radiated-energy relation log₁₀(E)=1.5M+4.8 (E in joules). It estimates radiated seismic energy for educational comparison—not total tectonic energy release.',
  },
  {
    question: 'What is the Modified Mercalli intensity scale?',
    answer:
      'MMI ranks observed shaking from I (not felt) to XII (extreme destruction). It is an intensity scale based on effects, not a magnitude formula.',
  },
  {
    question: 'Can earthquakes be predicted?',
    answer:
      'Reliable short-term prediction of exact time, place, and magnitude is not currently possible. Long-term hazard assessment estimates probabilities over years to decades—not day-to-day forecasts.',
  },
  {
    question: 'What is the strongest earthquake ever recorded?',
    answer:
      'The 1960 Valdivia, Chile earthquake is the largest instrumentally recorded event, about Mw 9.5.',
  },
  {
    question: 'Do larger earthquakes always cause more damage?',
    answer:
      'Not necessarily. Depth, distance, local geology, building quality, population density, and secondary hazards (tsunami, fire, landslides) strongly affect damage.',
  },
  {
    question: 'Can this calculator predict earthquakes?',
    answer:
      'No. It calculates educational relationships among magnitude, approximate radiated energy, and seismic moment. It does not predict when or where earthquakes will occur.',
  },
];
