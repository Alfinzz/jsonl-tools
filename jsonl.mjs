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

const [command, source = '-', ...extra] = process.argv.slice(2);
const commands = new Map([
  ['validate', (records) => `Valid JSONL (${records.length} records).`],
  ['to-array', (records) => records.length ? `[\n  ${records.join(',\n  ')}\n]` : '[]'],
]);

if (!commands.has(command) || extra.length > 0) {
  console.error('Usage: node jsonl.mjs <validate|to-array> [file|-]');
  process.exitCode = 2;
} else {
  try {
    const records = readRecords(source);
    console.log(commands.get(command)(records));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
