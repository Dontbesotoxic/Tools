type JsonObject = Record<string, unknown>;

function toPascalCase(value: string): string {
  const name = value
    .split(/[^a-zA-Z0-9]+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');
  return /^\d/.test(name) ? `Type${name}` : name || 'Item';
}

export function generateInterfaces(data: unknown, rootName = 'RootResponse'): string {
  const root = toPascalCase(rootName.trim() || 'RootResponse');
  const usedNames = new Set([root]);
  const declarations: string[] = [];

  function uniqueName(hint: string): string {
    const base = toPascalCase(hint);
    let name = base;
    for (let i = 2; usedNames.has(name); i++) name = `${base}${i}`;
    usedNames.add(name);
    return name;
  }

  function inferObject(objects: JsonObject[], name: string): string {
    const fields = new Map<string, unknown[]>();
    for (const object of objects) {
      for (const [key, value] of Object.entries(object)) {
        if (!fields.has(key)) fields.set(key, []);
        fields.get(key)!.push(value);
      }
    }
    if (!fields.size) return '{ [key: string]: unknown }';

    const lines = Array.from(fields, ([key, values]) => {
      const safeKey = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(key) ? key : JSON.stringify(key);
      const optional = values.length < objects.length ? '?' : '';
      return `  ${safeKey}${optional}: ${inferType(values, key)};`;
    });
    declarations.push(`export interface ${name} {\n${lines.join('\n')}\n}`);
    return name;
  }

  // Infer each property from all its samples before emitting a single declaration.
  function inferType(values: unknown[], hint: string): string {
    const types = new Set<string>();
    const objects: JsonObject[] = [];
    const items: unknown[] = [];
    let hasArray = false;
    for (const value of values) {
      if (Array.isArray(value)) {
        hasArray = true;
        for (const item of value) items.push(item);
      } else if (value === null) {
        types.add('null');
      } else if (typeof value === 'object') {
        objects.push(value as JsonObject);
      } else {
        types.add(typeof value);
      }
    }

    if (objects.length) types.add(inferObject(objects, uniqueName(hint)));
    if (hasArray) {
      const itemType = items.length ? inferType(items, `${hint}Item`) : 'unknown';
      types.add(itemType.includes(' | ') ? `(${itemType})[]` : `${itemType}[]`);
    }
    return [...types].join(' | ');
  }

  const topType = data !== null && typeof data === 'object' && !Array.isArray(data)
    ? inferObject([data as JsonObject], root)
    : inferType([data], root);
  if (topType !== root) declarations.push(`export type ${root} = ${topType};`);
  return declarations.reverse().join('\n\n');
}
