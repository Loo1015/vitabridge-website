import type { MarketingLocale } from '@utils/locale';
import { zh } from './zh';
import { en } from './en';

export type Copy = typeof zh;
const tables: Record<MarketingLocale, Copy> = { zh, en };

export function getCopy(locale: MarketingLocale): Copy {
  return tables[locale];
}
