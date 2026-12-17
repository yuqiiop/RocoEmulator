#!/usr/bin/env node
// Run the engine regression suite (or a coverage exporter) in the same order
// as the original browser bundle. No dependencies are required.
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const engineFiles = [
  'data.js', 'leaders.js', 'gear.js', 'effects.js', 'items.js',
  'skills.js', 'mechanics.js', 'engine.js',
];
const requested = process.argv[2] || 'test.js';
const testFile = path.isAbsolute(requested)
  ? requested
  : path.join(repo, 'tests', requested);

const source = [
  ...engineFiles.map((name) => readFileSync(path.join(repo, name), 'utf8')),
  readFileSync(testFile, 'utf8'),
].join('\n');

const result = spawnSync(process.execPath, [], {
  input: source,
  stdio: ['pipe', 'inherit', 'inherit'],
  maxBuffer: 64 * 1024 * 1024,
});
if (result.error) throw result.error;
process.exit(result.status ?? 1);
