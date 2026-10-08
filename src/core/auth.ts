export function authorization(accessKeyId: string, secretKey: string): string {
  return `Bearer ${accessKeyId}:${secretKey}`;
}

// Sanitize untrusted server text before it reaches errors or diagnostic hooks.
export function redactor(
  accessKeyId: string,
  secretKey: string,
): (value: unknown) => unknown {
  const clean = (value: unknown): unknown => {
    if (typeof value === 'string') {
      let text = value.replace(
        /(?:Authorization\s*:\s*)?Bearer\s+[^\s"',;]+/gi,
        '[REDACTED]',
      );
      for (const secret of [secretKey, accessKeyId])
        if (secret) text = text.replaceAll(secret, '[REDACTED]');
      return text;
    }
    if (Array.isArray(value)) return value.map(clean);
    if (value && typeof value === 'object')
      return Object.fromEntries(
        Object.entries(value).map(([key, item]) => [
          key,
          key.toLowerCase() === 'authorization' ? '[REDACTED]' : clean(item),
        ]),
      );
    return value;
  };
  return clean;
}
