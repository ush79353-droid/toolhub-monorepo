import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const WC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'wc-what', label: 'What is wind chill?' },
  { id: 'wc-how', label: 'How to calculate wind chill?' },
  { id: 'wc-sure', label: 'How can we be sure of the result?' },
  { id: 'wc-frostbite', label: 'Frostbites — freezing of the skin' },
  { id: 'wc-hypothermia', label: 'Hypothermia — reduced body temperature' },
  { id: 'wc-survive', label: 'What can I do to survive?' },
  { id: 'wc-faq', label: 'FAQs' },
];

export const WC_FAQS: readonly FAQItem[] = [
  {
    question: 'What is wind chill temperature?',
    answer:
      'Wind chill is an apparent temperature describing how cold air feels on exposed skin because wind increases convective heat loss. It is not the measured ambient air temperature.',
  },
  {
    question: 'How is wind chill calculated?',
    answer:
      'This calculator uses the North American NWS/Environment Canada equations: in °C with wind in km/h, or in °F with wind in mph. Inputs must be within the model’s validity range.',
  },
  {
    question: 'Does wind chill change the actual temperature?',
    answer:
      'No. The thermometer reading stays the same. Wind chill only describes the increased cooling effect of wind on exposed skin.',
  },
  {
    question: 'What is the difference between temperature and wind chill?',
    answer:
      'Air temperature is the measured ambient value. Wind chill is a feels-like index for cold + wind. Objects without metabolic heat (like a car) do not “cool below” air temperature because of wind chill.',
  },
  {
    question: 'Can wind chill be calculated in Fahrenheit?',
    answer:
      'Yes. Switch the temperature unit to °F; wind can be entered in mph, km/h, m/s, or knots and is converted for the matching equation.',
  },
  {
    question: 'Can wind chill be negative?',
    answer:
      'Yes. Wind chill can be below freezing even when air temperature is slightly above 0 °C / 32 °F, if wind is strong enough and conditions are within the model range.',
  },
  {
    question: 'Does wind chill affect frostbite risk?',
    answer:
      'Cold plus wind increases heat loss and can raise cold-injury risk for exposed skin. This tool does not predict an exact time to frostbite.',
  },
  {
    question: 'What is the lowest wind chill temperature?',
    answer:
      'There is no universal fixed minimum—extreme cold and high winds can produce very low wind chill values. Always follow official warnings for your area.',
  },
  {
    question: 'Does wind chill apply in warm weather?',
    answer:
      'The standard model is for air temperature ≤ 10 °C (50 °F) and wind > 4.8 km/h (3 mph). Outside that range the calculator does not extrapolate a wind chill value.',
  },
  {
    question: 'What is the difference between wind chill and heat index?',
    answer:
      'Wind chill describes cold-weather wind effects on perceived cold. Heat index describes how hot it feels based on temperature and humidity. They apply to different weather regimes.',
  },
];
