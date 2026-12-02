# JSONL Tools

A small command-line tool for checking UTF-8 JSON Lines files. It uses Node.js 18+ and has no dependencies.

## Validate a file

```sh
node jsonl.mjs validate sample.jsonl
```

Pass `-` or omit the filename to read from standard input. Blank lines are ignored. If a record contains invalid JSON, the command prints its source line number and exits with status 1.
