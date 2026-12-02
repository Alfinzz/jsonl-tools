# JSONL Tools

A small command-line tool for checking and converting UTF-8 JSON Lines files. It uses Node.js 18+ and has no dependencies.

## Validate a file

```sh
node jsonl.mjs validate sample.jsonl
```

Pass `-` or omit the filename to read from standard input. Blank lines are ignored. If a record contains invalid JSON, the command prints its source line number and exits with status 1.

## Convert to a JSON array

```sh
node jsonl.mjs to-array sample.jsonl
```

The command validates every record before printing the array. It copies the original JSON values into the array, preserving number precision and escape sequences.

## Preview the first records

```sh
node jsonl.mjs preview 1 sample.jsonl
```

The preview validates the entire input and emits up to the requested number of records as JSONL, ready to pipe to another tool.
