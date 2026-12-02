import { readFileSync } from 'node:fs';

function readRecords(source) {
  const input = readFileSync(source === '-' ? 0 : source);
  const text = new TextDecoder('utf-8', { fatal: true }).decode(input);
  const records = [];

  for (const [index, line] of text.split(/\r?\n/).entries()) {
    const record = line.replace(/^[\t\r ]+|[\t\r ]+$/g, '');
    if (record === '') continue;

    try {
      JSON.parse(record);
    } catch {
      throw new Error(`Invalid JSON on line ${index + 1}.`);
    }

    records.push(record);
  }

  return records;
}

const commands = new Map([
  ['validate', (records) => `Valid JSONL (${records.length} records).\n`],
  ['to-array', (records) => records.length ? `[\n  ${records.join(',\n  ')}\n]\n` : '[]\n'],
  ['preview', (records, count) => records.slice(0, count).map((record) => `${record}\n`).join('')],
]);

const [command, ...args] = process.argv.slice(2);
const countText = command === 'preview' ? args.shift() : undefined;
const count = Number(countText);
const [source = '-', ...extra] = args;

if (!commands.has(command) || extra.length > 0) {
  console.error('Usage: node jsonl.mjs <validate|to-array> [file|-]\n       node jsonl.mjs preview <count> [file|-]');
  process.exitCode = 2;
} else if (command === 'preview' && (!/^\d+$/.test(countText) || !Number.isSafeInteger(count))) {
  console.error('Preview count must be a non-negative integer.');
  process.exitCode = 2;
} else {
  try {
    const records = readRecords(source);
    process.stdout.write(commands.get(command)(records, count));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
