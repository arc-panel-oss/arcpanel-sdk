// Request examples derived from the document, shared by contract coverage.
export interface Schema {
  $ref?: string;
  type?: string | string[];
  required?: string[];
  properties?: Record<string, Schema>;
  items?: Schema;
  enum?: unknown[];
  anyOf?: Schema[];
  oneOf?: Schema[];
  default?: unknown;
  example?: unknown;
  format?: string;
  pattern?: string;
  minimum?: number;
  minItems?: number;
  minLength?: number;
}
export interface Document {
  components: { schemas: Record<string, Schema> };
  paths: Record<
    string,
    Record<
      string,
      {
        operationId: string;
        parameters?: {
          name: string;
          in: string;
          required?: boolean;
          schema: Schema;
        }[];
        requestBody?: {
          required?: boolean;
          content: Record<string, { schema: Schema }>;
        };
        responses: Record<string, unknown>;
      }
    >
  >;
}
export function example(
  schema: Schema,
  document: Document,
  name = '',
): unknown {
  if (schema.$ref)
    return example(
      document.components.schemas[schema.$ref.split('/').at(-1)!]!,
      document,
      name,
    );
  if (schema.example !== undefined) return schema.example;
  if (schema.enum) return schema.enum[0];
  if (schema.default !== undefined && schema.default !== null)
    return schema.default;
  const alternatives = schema.oneOf ?? schema.anyOf;
  if (alternatives)
    return example(
      alternatives.find((item) => item.type !== 'null')!,
      document,
      name,
    );
  const type = Array.isArray(schema.type)
    ? schema.type.find((item) => item !== 'null')
    : schema.type;
  if (type === 'object' || schema.properties)
    return Object.fromEntries(
      (schema.required ?? []).map((key) => [
        key,
        example(schema.properties![key]!, document, key),
      ]),
    );
  if (type === 'array')
    return Array.from({ length: schema.minItems ?? 1 }, () =>
      example(schema.items!, document, name),
    );
  if (type === 'integer' || type === 'number')
    return Math.max(schema.minimum ?? 1, 1);
  if (type === 'boolean') return false;
  if (schema.format === 'email') return 'alice@example.test';
  if (schema.format === 'ipv4' || /^(ip|address)$/.test(name))
    return '192.0.2.1';
  if (schema.format === 'date-time') return '2026-10-08T00:00:00Z';
  if (schema.format === 'uri') return 'https://example.test';
  if (name === 'netmask') return '255.255.255.0';
  if (name === 'range') return '8080';
  if (schema.pattern === '^\\d\\.\\d$') return '8.5';
  if (name === 'cpus') return '1.0';
  if (schema.pattern?.includes('zip')) return 'archive.zip';
  if (schema.pattern?.includes('lts')) return 'lts';
  if (schema.pattern?.includes('ssh-rsa'))
    return 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIGZha2VmaXh0dXJlZmFrZWZpeHR1cmVmYWtlZml4dHVyZQ== contract';
  if (schema.pattern === '^\\d+$' || /port/.test(name)) return '8080';
  if (schema.pattern?.includes('[0-7]')) return '0644';
  if (schema.pattern?.includes('[a-f0-9]')) return 'a'.repeat(64);
  // Secret names are paths (E38): /shop/db_password
  if (schema.pattern?.startsWith('^(\\/')) return '/shop/db_password';
  if (/password/.test(name)) return 'Synthetic123';
  if (schema.format === 'binary') return new Uint8Array([1, 2, 3]);
  if (/domain|hostname|nameserver/.test(name)) return 'example.test';
  if (/email/.test(name)) return 'alice@example.test';
  if (/key/.test(name) && schema.minLength && schema.minLength > 50)
    return 'a'.repeat(schema.minLength);
  return 'alice'.padEnd(schema.minLength ?? 0, 'a');
}
