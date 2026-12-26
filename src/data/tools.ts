export interface ToolMeta {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  category: string;
  keywords: string[];
}
export const TOOLS: ToolMeta[] = [
  { slug: 'jwt-decoder', name: 'JWT Reader', shortName: 'JWT', description: 'Inspect token claims locally.', category: 'Security', keywords: ['jwt', 'auth'] },
  { slug: 'json-to-yaml', name: 'JSON YAML Swap', shortName: 'YAML', description: 'Convert JSON and YAML offline.', category: 'Data', keywords: ['json', 'yaml'] },
  { slug: 'json-to-typescript', name: 'TS Interface Maker', shortName: 'JSON to TS', description: 'Infer TS types from JSON.', category: 'Data', keywords: ['ts', 'types', 'typescript'] },
  { slug: 'cron-parser', name: 'Cron Explainer', shortName: 'Cron', description: 'Read cron expressions in English.', category: 'Text', keywords: ['cron', 'time'] },
  { slug: 'base64-codec', name: 'Base64 & URI Codec', shortName: 'Base64', description: 'Convert UTF-8 Base64 and URIs.', category: 'Security', keywords: ['base64', 'uri'] },
  { slug: 'text-diff', name: 'Line Diff Check', shortName: 'Diff', description: 'Compare two snippets locally.', category: 'Text', keywords: ['diff', 'patch'] },
  { slug: 'uuid-generator', name: 'UUID v4 Batch', shortName: 'UUID', description: 'Create up to 100 random IDs.', category: 'Security', keywords: ['uuid', 'guid'] },
  { slug: 'regex-tester', name: 'Regex Lab', shortName: 'Regex', description: 'Test JS patterns and groups.', category: 'Text', keywords: ['regex', 'match'] },
  { slug: 'hash-generator', name: 'SHA Checksum', shortName: 'SHA', description: 'Compute SHA hex digests locally.', category: 'Security', keywords: ['sha', 'hash'] },
  { slug: 'hmac-verifier', name: 'HMAC Webhook Verifier', shortName: 'HMAC', description: 'Verify HMAC-SHA256 and SHA-512 webhook signatures locally.', category: 'Security', keywords: ['hmac', 'webhook', 'stripe', 'github', 'sha256'] },
];
