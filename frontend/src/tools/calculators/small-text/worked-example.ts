/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hello World in small text styles',
  inputs: {
    text: 'Hello World',
  },
  outputs: {
    smallCaps: 'ʜᴇʟʟᴏ ᴡᴏʀʟᴅ',
    superscript: 'ᴴᵉˡˡᵒ ᵂᵒʳˡᵈ',
    subscript: 'Hₑₗₗₒ Wₒᵣₗd',
  },
  prose:
    'The text “Hello World” converts to small caps “ʜᴇʟʟᴏ ᴡᴏʀʟᴅ”, superscript “ᴴᵉˡˡᵒ ᵂᵒʳˡᵈ”, and subscript “Hₑₗₗₒ Wₒᵣₗd”.',
} as const;
