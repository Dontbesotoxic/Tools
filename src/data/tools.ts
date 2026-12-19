export interface ToolMeta {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  category: 'Encoding & Security' | 'Data & Converters' | 'Text & Scheduling';
  keywords: string[];
}

export const TOOLS: ToolMeta[] = [
  {
    slug: 'jwt-decoder',
    name: 'JWT Decoder & Inspector',
    shortName: 'JWT Decoder',
    description: 'Decode JSON Web Token headers, payloads, and inspect expiration timestamps locally.',
    category: 'Encoding & Security',
    keywords: ['jwt', 'token', 'bearer', 'auth', 'decode', 'jose', 'exp'],
  },
  {
    slug: 'json-to-yaml',
    name: 'JSON ↔ YAML Converter',
    shortName: 'JSON / YAML',
    description: 'Bidirectional JSON to YAML and YAML to JSON converter with instant syntax validation.',
    category: 'Data & Converters',
    keywords: ['json', 'yaml', 'yml', 'kubernetes', 'docker', 'config'],
  },
  {
    slug: 'json-to-typescript',
    name: 'JSON to TypeScript Interface',
    shortName: 'JSON → TS',
    description: 'Generate clean, strongly-typed TypeScript interfaces from raw JSON payloads.',
    category: 'Data & Converters',
    keywords: ['json', 'typescript', 'ts', 'interface', 'type', 'codegen'],
  },
  {
    slug: 'cron-parser',
    name: 'Cron Expression Parser',
    shortName: 'Cron Parser',
    description: 'Translate standard and Quartz cron expressions into plain-English schedules.',
    category: 'Text & Scheduling',
    keywords: ['cron', 'crontab', 'schedule', 'timer', 'linux', 'job'],
  },
  {
    slug: 'base64-codec',
    name: 'Base64 & URL Encoder/Decoder',
    shortName: 'Base64 / URL',
    description: 'Encode and decode UTF-8 text to Base64, Base64URL, or URL-safe components.',
    category: 'Encoding & Security',
    keywords: ['base64', 'url', 'encode', 'decode', 'uri', 'utf8'],
  },
  {
    slug: 'text-diff',
    name: 'Text & Code Diff Checker',
    shortName: 'Text Diff',
    description: 'Compare two blocks of text, JSON, or code side-by-side or inline to spot changes.',
    category: 'Text & Scheduling',
    keywords: ['diff', 'compare', 'merge', 'patch', 'text', 'code'],
  },
];
