export const github = 'https://github.com/Loo1015/VitaBridge';
export const apiBase = 'https://api.vitabridge.org';
export const guide = `${apiBase}/v1/health/guide`;
export const issues = `${github}/issues`;
export const serverRepo = 'https://github.com/Loo1015/vitabridge-server';
export const apkSigningCertSha256 =
  'F8:57:9E:EB:B8:69:68:EB:89:78:67:83:E5:35:67:04:90:9B:FF:AB:DC:E8:5C:56:E3:9D:AC:7D:59:3A:5C:9D';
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
  'dashboard',
  'download',
  'download/thanks',
  'legal',
] as const;
