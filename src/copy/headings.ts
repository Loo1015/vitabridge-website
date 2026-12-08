export type HeadingCopy = string | readonly string[];

export function headingPhrases(
  first: string,
  second: string,
  ...rest: string[]
): HeadingCopy {
  return [first, second, ...rest];
}

export function headingText(copy: HeadingCopy): string {
  return typeof copy === 'string' ? copy : copy.join('');
}
