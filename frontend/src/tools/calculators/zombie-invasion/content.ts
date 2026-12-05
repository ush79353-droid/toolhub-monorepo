import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ZOMBIE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'zi-what', label: 'What are zombies?' },
  { id: 'zi-simulating', label: 'Simulating a zombie apocalypse' },
  { id: 'zi-how', label: 'How does the calculator work?' },
  { id: 'zi-model', label: 'The zombie invasion mathematical model' },
  { id: 'zi-growth', label: 'Zombie population growth' },
  { id: 'zi-survival', label: 'Human survival and population decline' },
  { id: 'zi-guide', label: 'The zombie survival guide' },
  { id: 'zi-real', label: 'Zombies in the real world' },
  { id: 'zi-facts', label: 'Interesting zombie apocalypse facts' },
  { id: 'zi-faq', label: 'FAQs' },
];

export const ZOMBIE_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a zombie invasion calculator?',
    answer:
      'A fictional population simulator that tracks susceptible, exposed, infectious, zombie, and resistant compartments day by day under your assumptions. It is entertainment and education—not a real forecast.',
  },
  {
    question: 'How does the zombie apocalypse simulation work?',
    answer:
      'Each day the engine computes new infections from zombie contacts × transmission × susceptible fraction × (1 − defense), moves exposed people through incubation into infectious, converts a fraction of infectious into zombies, optionally recovers some infectious to R, and removes a fraction of zombies to R.',
  },
  {
    question: 'How quickly can the zombie population grow?',
    answer:
      'It depends on contact rate, transmission probability, incubation, conversion rate, and available susceptibles. Growth cannot continue forever in a finite population—once S is depleted, new infections stop.',
  },
  {
    question: 'What determines the zombie infection rate?',
    answer:
      'Effective contacts per zombie per day (scaled by activity), transmission probability (scaled by infection efficiency), the share of living humans who are still susceptible, and the defense factor.',
  },
  {
    question: 'What is the incubation period in the simulation?',
    answer:
      'The mean number of days for exposed (E) people to become infectious (I). Each day about E/incubationDays move from E to I (capped at E).',
  },
  {
    question: 'Can humans become immune in the model?',
    answer:
      'Yes. An immunity percentage moves part of the initial population into R (resistant/removed). An optional recovery rate also moves infectious people into R each day.',
  },
  {
    question: 'How is the remaining human population calculated?',
    answer:
      'Humans = S + E + I (not including R or Z). Survivors decline when people convert to zombies; R tracks resistant/removed and zombie removals.',
  },
  {
    question: 'What happens when the zombie population exceeds the human population?',
    answer:
      'The zombie-to-human ratio rises above 1 and the fictional status may move toward rapid expansion or widespread infection. Charts continue using simulation data.',
  },
  {
    question: 'Can I change the starting zombie population?',
    answer:
      'Yes. Edit initial zombies (and humans/infected) or pick another scenario preset that fills those fields.',
  },
  {
    question: 'How does the simulation calculate daily infections?',
    answer:
      'NewInfections = min(S, Z × contactRate × transmissionProb × S/(S+E+I) × (1−defense)). No random numbers—identical inputs yield identical outputs.',
  },
  {
    question: 'What is the zombie-to-human ratio?',
    answer:
      'Zombies ÷ (S+E+I). If surviving humans reach zero, the ratio is shown as n/a instead of infinity.',
  },
  {
    question: 'Can I compare different zombie apocalypse scenarios?',
    answer:
      'Yes. The comparison table runs Slow, Classic, Fast, and Resistant presets for the same selected duration and lists final humans, zombies, and ratios.',
  },
  {
    question: 'Is the zombie invasion calculator scientifically accurate?',
    answer:
      'No. It is a simplified deterministic toy model inspired by compartment epidemic ideas. It is not validated epidemiology and must not be used as a real outbreak forecast.',
  },
  {
    question: 'Can the simulation run for 365 days?',
    answer:
      'Yes. Choose the 365-day preset or a custom duration up to 3650 days.',
  },
  {
    question: 'What happens when the human population reaches zero?',
    answer:
      'S, E, and I are zero; new infections stop; ratio is undefined (n/a); status may read Population Collapse. Values stay non-negative with no NaN.',
  },
];
