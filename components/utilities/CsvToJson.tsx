"use client";

import { useId, useRef, useState } from "react";
import { type Delimiter, csvToJson, detectDelimiter, parseCsv } from "@/lib/engines/csv";
import { CopyButton, areaClass, fieldClass, panelClass, primaryButton, secondaryButton } from "./parts";

const MEGABYTE = 1024 * 1024;
const MAX_BYTES = 20 * MEGABYTE;

type Separator = "auto" | Delimiter;

function download(content: string, filename: string, type: string) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export default function CsvToJson() {
  const [text, setText] = useState("");
  const [separator, setSeparator] = useState<Separator>("auto");
  const [header, setHeader] = useState(true);
  const [types, setTypes] = useState(false);
  const [output, setOutput] = useState("");
  const [warnings, setWarnings] = useState<string[]>([]);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const inputId = useId();
  const separatorId = useId();
  const headerId = useId();
  const typesId = useId();
  const outputId = useId();

  async function loadFile(file: File | undefined) {
    if (!file) return;
    if (file.size > MAX_BYTES) {
      setError(`That file is ${(file.size / MEGABYTE).toFixed(1)} MB. This tool takes CSV files up to 20 MB.`);
      return;
    }
    try {
      setText(await file.text());
      setError("");
    } catch {
      setError("That file could not be read. Try again or paste the text instead.");
    }
  }

  function convert() {
    if (text.trim() === "") {
      setError("Paste some CSV or choose a file first.");
      setOutput("");
      setWarnings([]);
      return;
    }
    const delimiter = separator === "auto" ? detectDelimiter(text) : separator;
    const parsed = parseCsv(text, delimiter);
    if (!parsed.ok) {
      setError(parsed.message);
      setOutput("");
      setWarnings([]);
      return;
    }
    const result = csvToJson(parsed.rows, { headers: header, types });
    setError("");
    setWarnings(result.warnings);
    setOutput(result.json);
  }

  return (
    <div className={panelClass}>
      <label htmlFor={inputId} className="block text-sm text-muted">
        Your CSV
      </label>
      <textarea
        id={inputId}
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder={"name,age\nAda,36\nGrace,45"}
        spellCheck={false}
        className={`${areaClass} font-mono text-sm`}
      />
      <div className="mt-3 flex flex-wrap gap-3">
        <button type="button" className={secondaryButton} onClick={() => fileRef.current?.click()}>
          Choose CSV file
        </button>
        <input
          ref={fileRef}
          type="file"
          accept=".csv,.tsv,.txt,text/csv"
          className="hidden"
          onChange={(event) => {
            const file = event.target.files?.[0];
            event.target.value = "";
            void loadFile(file);
          }}
        />
      </div>
      <div className="mt-3 flex flex-wrap items-end gap-x-4 gap-y-3">
        <div>
          <label htmlFor={separatorId} className="block text-sm text-muted">
            Separator
          </label>
          <select
            id={separatorId}
            value={separator}
            onChange={(event) => setSeparator(event.target.value as Separator)}
            className={fieldClass}
          >
            <option value="auto">Detect automatically</option>
            <option value=",">Comma</option>
            <option value=";">Semicolon</option>
            <option value={"\t"}>Tab</option>
          </select>
        </div>
        <label htmlFor={headerId} className="flex items-center gap-2 pb-2.5">
          <input
            id={headerId}
            type="checkbox"
            checked={header}
            onChange={(event) => setHeader(event.target.checked)}
            className="h-4 w-4 accent-[var(--accent)]"
          />
          First row is the header
        </label>
        <label htmlFor={typesId} className="flex items-center gap-2 pb-2.5">
          <input
            id={typesId}
            type="checkbox"
            checked={types}
            onChange={(event) => setTypes(event.target.checked)}
            className="h-4 w-4 accent-[var(--accent)]"
          />
          Turn numbers and true or false into values
        </label>
      </div>
      <div className="mt-3 flex flex-wrap gap-3">
        <button type="button" className={primaryButton} onClick={convert}>
          Convert to JSON
        </button>
      </div>
      <p role="status" className="mt-3 min-h-5 text-sm text-over">
        {error}
      </p>
      <div className="mt-2 min-h-5 text-sm text-muted">
        {warnings.map((warning) => (
          <p key={warning}>{warning}</p>
        ))}
      </div>
      <label htmlFor={outputId} className="mt-2 block text-sm text-muted">
        Result
      </label>
      <textarea
        id={outputId}
        value={output}
        readOnly
        spellCheck={false}
        className={`${areaClass} font-mono text-sm`}
      />
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <CopyButton text={output} tool="csv-to-json" />
        <button
          type="button"
          className={secondaryButton}
          disabled={output === ""}
          onClick={() => download(output, "data.json", "application/json;charset=utf-8")}
        >
          Download JSON
        </button>
      </div>
    </div>
  );
}
