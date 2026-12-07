/**
 * Contrast Ratio Calculator — WCAG relative luminance & contrast.
 */

export type DisplayMode = 'color-codes' | 'relative-luminance';

export type AccessibilityFocus =
  | 'normal-text'
  | 'large-text'
  | 'ui-components';

export const DISPLAY_MODE_OPTIONS: readonly {
  id: DisplayMode;
  label: string;
}[] = [
  { id: 'color-codes', label: 'Show the color codes' },
  { id: 'relative-luminance', label: 'Show the relative luminance' },
];

export const ACCESSIBILITY_FOCUS_OPTIONS: readonly {
  id: AccessibilityFocus;
  label: string;
}[] = [
  { id: 'normal-text', label: 'Normal text' },
  { id: 'large-text', label: 'Large text' },
  { id: 'ui-components', label: 'UI components / graphical objects' },
];

/** WCAG 2.x thresholds (contrast ratio). */
export const WCAG = {
  aaNormal: 4.5,
  aaaNormal: 7,
  aaLarge: 3,
  aaaLarge: 4.5,
  aaUi: 3,
} as const;

export const MODEL_NOTE =
  'Relative luminance uses WCAG sRGB → linear RGB with weights 0.2126/0.7152/0.0722. Contrast = (Llighter+0.05)/(Ldarker+0.05). Large text = ≥18pt regular or ≥14pt bold per WCAG.';

export const DISCLAIMER =
  'Educational WCAG 1.4.3 / 1.4.11 checker. Color contrast alone does not guarantee full accessibility. Context, exceptions, and other criteria may apply.';

export const GUIDANCE_NOTE =
  'Pick foreground and background via HEX, RGB, or color picker. Review the contrast ratio and WCAG AA/AAA results for normal text, large text, and UI components.';

export interface ColorChannels {
  hex: string;
  r: string;
  g: string;
  b: string;
}

export interface ContrastRatioInput {
  displayMode: DisplayMode;
  accessibilityFocus: AccessibilityFocus;
  color1: ColorChannels;
  color2: ColorChannels;
  label1: string;
  label2: string;
}

export interface WcagPassFail {
  aaNormal: boolean;
  aaaNormal: boolean;
  aaLarge: boolean;
  aaaLarge: boolean;
  aaUi: boolean;
}

export interface ContrastRatioResult {
  hex1: string;
  hex2: string;
  rgb1: { r: number; g: number; b: number };
  rgb2: { r: number; g: number; b: number };
  luminance1: number;
  luminance2: number;
  contrastRatio: number;
  contrastLabel: string;
  passes: WcagPassFail;
  focus: AccessibilityFocus;
  focusMessage: string;
  summaryText: string;
}

export interface ContrastRatioFieldErrors {
  form?: string;
  color1?: string;
  color2?: string;
  r1?: string;
  g1?: string;
  b1?: string;
  r2?: string;
  g2?: string;
  b2?: string;
  hex1?: string;
  hex2?: string;
}

export function createDefaultInput(): ContrastRatioInput {
  return {
    displayMode: 'color-codes',
    accessibilityFocus: 'normal-text',
    label1: 'Foreground',
    label2: 'Background',
    color1: { hex: '#000000', r: '0', g: '0', b: '0' },
    color2: { hex: '#FFFFFF', r: '255', g: '255', b: '255' },
  };
}

export function createEmptyInput(): ContrastRatioInput {
  return createDefaultInput();
}

export function createBlankInput(): ContrastRatioInput {
  return {
    displayMode: 'color-codes',
    accessibilityFocus: 'normal-text',
    label1: 'Foreground',
    label2: 'Background',
    color1: { hex: '', r: '', g: '', b: '' },
    color2: { hex: '', r: '', g: '', b: '' },
  };
}
