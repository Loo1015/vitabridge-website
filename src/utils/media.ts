import type { ImageMetadata } from 'astro';
import type { MarketingLocale } from './locale';

const assets = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/media/*/*.{png,svg}',
  { eager: true }
);

export function themedMedia(
  locale: MarketingLocale,
  subject: string,
  extension = 'png'
) {
  return {
    light:
      assets[`../assets/media/${locale}/${subject}-light.${extension}`].default,
    dark: assets[`../assets/media/${locale}/${subject}-dark.${extension}`]
      .default,
  };
}
