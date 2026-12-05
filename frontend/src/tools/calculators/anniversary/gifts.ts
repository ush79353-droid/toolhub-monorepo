/** Common English-language traditional / modern gift associations (illustrative). */

const GIFTS: Record<number, { traditional: string; modern: string }> = {
  1: { traditional: 'Paper', modern: 'Clocks' },
  2: { traditional: 'Cotton', modern: 'China' },
  3: { traditional: 'Leather', modern: 'Crystal or glass' },
  4: { traditional: 'Fruit or flowers', modern: 'Appliances' },
  5: { traditional: 'Wood', modern: 'Silverware' },
  6: { traditional: 'Iron', modern: 'Wood' },
  7: { traditional: 'Wool or copper', modern: 'Desk sets' },
  8: { traditional: 'Bronze', modern: 'Linens' },
  9: { traditional: 'Pottery', modern: 'Leather' },
  10: { traditional: 'Tin or aluminum', modern: 'Diamond jewelry' },
  11: { traditional: 'Steel', modern: 'Fashion jewelry' },
  12: { traditional: 'Silk or linen', modern: 'Pearls' },
  13: { traditional: 'Lace', modern: 'Textiles' },
  14: { traditional: 'Ivory (historical association)', modern: 'Gold jewelry' },
  15: { traditional: 'Crystal', modern: 'Watches' },
  20: { traditional: 'China', modern: 'Platinum' },
  25: { traditional: 'Silver', modern: 'Silver' },
  30: { traditional: 'Pearl', modern: 'Diamond' },
  35: { traditional: 'Coral', modern: 'Jade' },
  40: { traditional: 'Ruby', modern: 'Ruby' },
  45: { traditional: 'Sapphire', modern: 'Sapphire' },
  50: { traditional: 'Gold', modern: 'Gold' },
  55: { traditional: 'Emerald', modern: 'Emerald' },
  60: { traditional: 'Diamond', modern: 'Diamond' },
  65: { traditional: 'Blue sapphire', modern: 'Blue sapphire' },
  70: { traditional: 'Platinum', modern: 'Platinum' },
};

export function getTraditionalAnniversaryGift(yearNumber: number): string {
  return GIFTS[yearNumber]?.traditional ?? '—';
}

export function getModernAnniversaryGift(yearNumber: number): string {
  return GIFTS[yearNumber]?.modern ?? '—';
}

export function getAllGiftRows(): readonly {
  year: number;
  traditional: string;
  modern: string;
}[] {
  return Object.keys(GIFTS)
    .map(Number)
    .sort((a, b) => a - b)
    .map((year) => ({
      year,
      traditional: GIFTS[year]!.traditional,
      modern: GIFTS[year]!.modern,
    }));
}
