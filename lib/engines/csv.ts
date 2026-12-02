// CSV and JSON table helpers. Pure functions with no React and no browser
// APIs, so they can be checked from a script.

export type Delimiter = "," | ";" | "\t";

export type ParseResult =
  | { ok: true; rows: string[][] }
  | { ok: false; message: string };

export type JsonToCsvResult =
  | { ok: true; csv: string }
  | { ok: false; message: string };

const BOM = "﻿";
const NUMBER_PATTERN = /^-?(0|[1-9]\d*)(\.\d+)?([eE][+-]?\d+)?$/;

// RFC 4180 parser. Quoted fields may hold the delimiter and line breaks, and
// a doubled quote inside quotes is one quote character.
export function parseCsv(input: string, delimiter: Delimiter): ParseResult {
  const text = input.startsWith(BOM) ? input.slice(1) : input;
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;
  let quoteLine = 1;
  let line = 1;
  let i = 0;

  while (i < text.length) {
    const ch = text[i];

    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 2;
          continue;
        }
        inQuotes = false;
        i += 1;
        continue;
      }
      if (ch === "\n" || (ch === "\r" && text[i + 1] !== "\n")) line += 1;
      field += ch;
      i += 1;
      continue;
    }

    if (ch === '"' && field === "") {
      inQuotes = true;
      quoteLine = line;
      i += 1;
      continue;
    }

    if (ch === delimiter) {
      row.push(field);
      field = "";
      i += 1;
      continue;
    }

    if (ch === "\r" || ch === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
      if (ch === "\r" && text[i + 1] === "\n") i += 1;
      line += 1;
      i += 1;
      continue;
    }

    field += ch;
    i += 1;
  }

  if (inQuotes) {
    return { ok: false, message: `A quote that starts on line ${quoteLine} is never closed.` };
  }

  if (field !== "" || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  // Ignore one trailing empty line.
  const last = rows[rows.length - 1];
  if (last !== undefined && last.length === 1 && last[0] === "") rows.pop();

  return { ok: true, rows };
}

// Counts each candidate outside quotes on the first line. Ties go to comma.
export function detectDelimiter(text: string): Delimiter {
  const counts = { ",": 0, ";": 0, "\t": 0 };
  let inQuotes = false;
  for (const ch of text) {
    if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (!inQuotes && (ch === "\n" || ch === "\r")) {
      break;
    } else if (!inQuotes && (ch === "," || ch === ";" || ch === "\t")) {
      counts[ch] += 1;
    }
  }
  let best: Delimiter = ",";
  for (const candidate of [";", "\t"] as const) {
    if (counts[candidate] > counts[best]) best = candidate;
  }
  return best;
}

function convertValue(field: string, types: boolean): unknown {
  if (!types) return field;
  if (field === "") return "";
  if (field === "true") return true;
  if (field === "false") return false;
  if (field === "null") return null;
  if (NUMBER_PATTERN.test(field)) {
    const value = Number(field);
    if (Number.isFinite(value)) return value;
  }
  return field;
}

// Header names. An empty header becomes column_N and a repeated one gets _2, _3.
function headerKeys(header: string[]): string[] {
  const used = new Set<string>();
  return header.map((raw, index) => {
    const base = raw.trim() === "" ? `column_${index + 1}` : raw;
    let name = base;
    for (let n = 2; used.has(name); n++) name = `${base}_${n}`;
    used.add(name);
    return name;
  });
}

export function csvToJson(
  rows: string[][],
  options: { headers: boolean; types: boolean },
): { json: string; warnings: string[] } {
  const warnings: string[] = [];
  let value: unknown;

  if (options.headers) {
    const [headerRow = [], ...dataRows] = rows;
    const keys = headerKeys(headerRow);
    let mismatched = 0;
    const objects = dataRows.map((fields, index) => {
      if (fields.length !== keys.length) {
        mismatched += 1;
        if (mismatched <= 5) {
          warnings.push(`Row ${index + 2} has ${fields.length} fields, the header has ${keys.length}.`);
        }
      }
      const width = Math.max(keys.length, fields.length);
      const entries: [string, unknown][] = [];
      for (let j = 0; j < width; j++) {
        const key = j < keys.length ? keys[j] : `column_${j + 1}`;
        entries.push([key, j < fields.length ? convertValue(fields[j], options.types) : ""]);
      }
      return Object.fromEntries(entries);
    });
    if (mismatched > 5) {
      warnings.push(`And ${mismatched - 5} more rows with a different number of fields.`);
    }
    value = objects;
  } else {
    value = rows.map((fields) => fields.map((field) => convertValue(field, options.types)));
  }

  return { json: JSON.stringify(value, null, 2), warnings };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function toCell(value: unknown): string {
  if (value === null || value === undefined) return "";
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return JSON.stringify(value);
}

function escapeField(value: string, delimiter: Delimiter): string {
  const needsQuotes = value.includes(delimiter) || /["\r\n]/.test(value) || /^ | $/.test(value);
  return needsQuotes ? `"${value.replace(/"/g, '""')}"` : value;
}

export function jsonToCsv(text: string, delimiter: Delimiter): JsonToCsvResult {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch (caught) {
    const reason = caught instanceof Error ? caught.message : "Unknown error.";
    return { ok: false, message: `Not valid JSON. ${reason}` };
  }

  if (!Array.isArray(data)) {
    return { ok: false, message: 'Paste a JSON array, like [{"name": "Ada", "age": 36}].' };
  }
  if (data.length === 0) {
    return { ok: false, message: "The array is empty, so there is nothing to convert." };
  }

  const items = data as unknown[];
  let table: string[][];

  if (items.every(isRecord)) {
    const columns: string[] = [];
    const seen = new Set<string>();
    for (const item of items) {
      for (const key of Object.keys(item)) {
        if (!seen.has(key)) {
          seen.add(key);
          columns.push(key);
        }
      }
    }
    table = [
      columns,
      ...items.map((item) =>
        columns.map((column) =>
          toCell(Object.prototype.hasOwnProperty.call(item, column) ? item[column] : undefined),
        ),
      ),
    ];
  } else if (items.every((item) => Array.isArray(item))) {
    table = items.map((item) => (item as unknown[]).map((cell) => toCell(cell)));
  } else {
    table = [["value"], ...items.map((item) => [toCell(item)])];
  }

  const lines = table.map((cells) => cells.map((cell) => escapeField(cell, delimiter)).join(delimiter));
  return { ok: true, csv: lines.join("\r\n") };
}
