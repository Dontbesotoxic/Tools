import assert from 'node:assert/strict';
import test from 'node:test';
import { generateInterfaces } from '../src/lib/json-to-typescript.ts';

test('preserves the simple object output and the default name', () => {
  assert.equal(generateInterfaces({ cutroomExample: 42 }, '  '),
    'export interface RootResponse {\n  cutroomExample: number;\n}');
});

test('merges array objects, including missing fields, nulls and mixed types', () => {
  const sample = { users: [{ id: 1, name: 'Ada' }, { id: '2', email: null }] };
  assert.equal(generateInterfaces(sample), `export interface RootResponse {
  users: UsersItem[];
}

export interface UsersItem {
  id: number | string;
  name?: string;
  email?: null;
}`);
});

test('exports a named root array and merges nested fields across items', () => {
  const sample = [
    { details: { active: true }, tags: ['a'] },
    { details: { count: 1 }, tags: [2, null] },
    {},
  ];
  const output = generateInterfaces(sample, 'api response');
  assert.match(output, /^export type ApiResponse = ApiResponseItem\[\];/);
  assert.match(output, /details\?: Details;/);
  assert.match(output, /active\?: boolean;/);
  assert.match(output, /count\?: number;/);
  assert.match(output, /tags\?: \(string \| number \| null\)\[\];/);
});

test('keeps same-named objects in separate branches and protects the root name', () => {
  const output = generateInterfaces({ left: { user: { id: 1 } }, right: { user: { name: 'Ada' } } }, 'User');
  assert.match(output, /export interface User \{\n  left: Left;\n  right: Right;/);
  assert.match(output, /interface Left \{\n  user: User2;/);
  assert.match(output, /interface User2 \{\n  id: number;/);
  assert.match(output, /interface Right \{\n  user: User3;/);
  assert.match(output, /interface User3 \{\n  name: string;/);
});

test('supports empty arrays and objects, primitives and mixed root arrays', () => {
  assert.equal(generateInterfaces([]), 'export type RootResponse = unknown[];');
  assert.equal(generateInterfaces(null), 'export type RootResponse = null;');
  assert.equal(generateInterfaces({}), 'export type RootResponse = { [key: string]: unknown };');
  assert.match(generateInterfaces([{}, { id: 1 }, false]), /id\?: number;/);
  assert.match(generateInterfaces([{}, { id: 1 }, false]), /RootResponse = \(boolean \| RootResponseItem\)\[\];/);
});

test('quotes unusual property keys and produces valid identifiers for numeric names', () => {
  const output = generateInterfaces({ '1st': { 'display name': 'Ada' } }, '123');
  assert.match(output, /^export interface Type123 \{/);
  assert.match(output, /"1st": Type1st;/);
  assert.match(output, /"display name": string;/);
});
