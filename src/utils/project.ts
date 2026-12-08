export const github = 'https://github.com/Loo1015/VitaBridge';
export const guide = 'https://api.vitabridge.org/v1/health/guide';
export const issues = `${github}/issues`;
export const serverRepo = 'https://github.com/Loo1015/vitabridge-server';
export const starDisplayThreshold = 100;

export function visibleStarCount(count?: number) {
  return count !== undefined && count >= starDisplayThreshold
    ? count
    : undefined;
}

export const legalSlugs = [
  'privacy',
  'cloud-terms',
  'health-disclaimer',
  'data-deletion',
  'license',
  'trademarks',
] as const;
export const routeNames = [
  'features',
  'devices',
  'ai',
  'download',
  'download/thanks',
  'legal',
] as const;
