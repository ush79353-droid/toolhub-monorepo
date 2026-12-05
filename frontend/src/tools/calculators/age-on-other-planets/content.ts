import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { PLANETS } from './types';

export const AOP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-age-works',
    label: 'How does age on other planets work?',
  },
  {
    id: 'how-to-calculate',
    label: 'How to calculate your age on other planets',
  },
  {
    id: 'age-on-each-planet',
    label: 'How old would you be on each planet?',
  },
  {
    id: 'planetary-years',
    label: 'Planetary years and orbital periods',
  },
  {
    id: 'planet-explanations',
    label: 'Individual planet explanations',
  },
  {
    id: 'age-comparison',
    label: 'Age comparison across planets',
  },
  { id: 'age-planets-faq', label: 'FAQs' },
];

export const AOP_FAQS: readonly FAQItem[] = [
  {
    question: 'How is age on other planets calculated?',
    answer:
      'Divide your Earth age in years by that planet’s orbital period in Earth years. For example, Mars takes about 1.88 Earth years to orbit the Sun, so a 30-year-old Earth age is about 30 ÷ 1.88 ≈ 15.95 Mars years.',
  },
  {
    question: 'What is a planetary year?',
    answer:
      'A planetary year is the time a planet needs to complete one orbit around the Sun (its orbital period). It is not the length of a day on that planet, which depends on rotation.',
  },
  {
    question: 'Why am I “older” on Mercury?',
    answer:
      'Mercury’s year is only about 0.24 Earth years, so many Mercury years fit into one Earth year. The same elapsed time therefore counts as a larger number of Mercury years.',
  },
  {
    question: 'Why am I “younger” on Neptune?',
    answer:
      'Neptune takes about 164.79 Earth years to orbit the Sun. A typical human lifespan is less than one Neptune year, so your numerical age in Neptune years is a small fraction.',
  },
  {
    question: 'Does the calculator use rotation (day length)?',
    answer:
      'No. Ages here use orbital periods only. A planet’s day (rotation) is a different measurement and is not used for planetary age in this tool.',
  },
  {
    question: 'Is date-of-birth age the same as typing my age?',
    answer:
      'Manual mode uses the years you enter. Date-of-birth mode converts exclusive elapsed calendar days into decimal Earth years using 365.2425 days per mean Gregorian year, which can differ slightly from a round birthday age.',
  },
  {
    question: 'Are the orbital periods exact?',
    answer:
      'The calculator uses widely cited approximate sidereal periods in Earth years (Mercury 0.2408467 through Neptune 164.79132). Real orbits vary slightly over time; values are for education, not ephemerides.',
  },
  {
    question: 'Which planets are included?',
    answer: `The eight major planets: ${PLANETS.map((p) => p.name).join(', ')}. Pluto and dwarf planets are not included.`,
  },
];
