import assert from "node:assert/strict";
import { csvToJson, detectDelimiter, jsonToCsv, parseCsv } from "../lib/engines/csv";

function mustParse(text: string, delimiter: "," | ";" | "\t") {
  const parsed = parseCsv(text, delimiter);
  if (!parsed.ok) throw new Error(parsed.message);
  return parsed.rows;
}

const sample = 'a,b\n1,"x,y"\n2,"he said ""hi"""';
assert.deepEqual(mustParse(sample, ","), [
  ["a", "b"],
  ["1", "x,y"],
  ["2", 'he said "hi"'],
]);

assert.deepEqual(mustParse('a,b\n"line one\nline two",2\r\n', ","), [
  ["a", "b"],
  ["line one\nline two", "2"],
]);

assert.deepEqual(parseCsv('a,b\n1,"oops\n2,3', ","), {
  ok: false,
  message: "A quote that starts on line 2 is never closed.",
});

const typed = csvToJson(
  [
    ["count", "ok", "note"],
    ["1", "true", "x"],
  ],
  { headers: true, types: true },
);
assert.deepEqual(JSON.parse(typed.json), [{ count: 1, ok: true, note: "x" }]);

const rows = mustParse(sample, ",");
const converted = csvToJson(rows, { headers: true, types: false });
assert.deepEqual(jsonToCsv(converted.json, ","), {
  ok: true,
  csv: 'a,b\r\n1,"x,y"\r\n2,"he said ""hi"""',
});

assert.equal(detectDelimiter("a;b;c\n1;2;3"), ";");

assert.deepEqual(jsonToCsv('{"a": 1}', ","), {
  ok: false,
  message: 'Paste a JSON array, like [{"name": "Ada", "age": 36}].',
});

console.log("csv ok");
