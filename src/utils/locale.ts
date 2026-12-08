export const MARKETING_LOCALES = ['zh', 'en'] as const;
export type MarketingLocale = (typeof MARKETING_LOCALES)[number];
export const DEFAULT_LOCALE: MarketingLocale = 'zh';

export const LOCALE_INFO = {
  zh: { label: '简体中文', lang: 'zh-CN', ogLocale: 'zh_CN', intl: 'zh-CN' },
  en: { label: 'English', lang: 'en', ogLocale: 'en_US', intl: 'en-US' },
} satisfies Record<
  MarketingLocale,
  { label: string; lang: string; ogLocale: string; intl: string }
>;

export function splitLocale(pathname: string): {
  locale: MarketingLocale;
  path: string;
} {
  if (pathname === '/en') return { locale: 'en', path: '/' };
  if (pathname.startsWith('/en/'))
    return { locale: 'en', path: pathname.slice(3) };
  return { locale: DEFAULT_LOCALE, path: pathname };
}

export function resolveLocale(
  pathname: string,
  currentLocale?: string
): MarketingLocale {
  return currentLocale === 'en' ? 'en' : splitLocale(pathname).locale;
}

export function localePath(locale: MarketingLocale, path = '/'): string {
  return locale === DEFAULT_LOCALE ? path : `/en${path}`;
}

export function alternatePaths(
  pathname: string
): Record<MarketingLocale, string> {
  const { path } = splitLocale(pathname);
  return { zh: localePath('zh', path), en: localePath('en', path) };
}
