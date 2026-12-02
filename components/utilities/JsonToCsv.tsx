"use client";

import { useId, useRef, useState } from "react";
import { type Delimiter, jsonToCsv } from "@/lib/engines/csv";
import { CopyButton, areaClass, fieldClass, panelClass, primaryButton, secondaryButton } from "./parts";

const MEGABYTE = 1024 * 1024;
const MAX_BYTES = 20 * MEGABYTE;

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

export default function JsonToCsv() {
  const [text, setText] = useState("");
  const [delimiter, setDelimiter] = useState<Delimiter>(",");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const inputId = useId();
  const separatorId = useId();
  const outputId = useId();

  async function loadFile(file: File | undefined) {
    if (!file) return;
    if (file.size > MAX_BYTES) {
      setError(`That file is ${(file.size / MEGABYTE).toFixed(1)} MB. This tool takes JSON files up to 20 MB.`);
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
      setError("Paste some JSON or choose a file first.");
      setOutput("");
      return;
    }
    const result = jsonToCsv(text, delimiter);
    if (!result.ok) {
      setError(result.message);
      setOutput("");
      return;
    }
    setError("");
    setOutput(result.csv);
  }

  return (
    <div className={panelClass}>
      <label htmlFor={inputId} className="block text-sm text-muted">
        Your JSON array
      </label>
      <textarea
        id={inputId}
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder={'[{"name": "Ada", "age": 36}, {"name": "Grace", "age": 45}]'}
        spellCheck={false}
        className={`${areaClass} font-mono text-sm`}
      />
      <div className="mt-3 flex flex-wrap gap-3">
        <button type="button" className={secondaryButton} onClick={() => fileRef.current?.click()}>
          Choose JSON file
        </button>
        <input
          ref={fileRef}
          type="file"
          accept=".json,application/json"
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
            value={delimiter}
            onChange={(event) => setDelimiter(event.target.value as Delimiter)}
            className={fieldClass}
          >
            <option value=",">Comma</option>
            <option value=";">Semicolon</option>
            <option value={"\t"}>Tab</option>
          </select>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-3">
        <button type="button" className={primaryButton} onClick={convert}>
          Convert to CSV
        </button>
      </div>
      <p role="status" className="mt-3 min-h-5 text-sm text-over">
        {error}
      </p>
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
        <CopyButton text={output} tool="json-to-csv" />
        <button
          type="button"
          className={secondaryButton}
          disabled={output === ""}
          onClick={() => download(`﻿${output}`, "data.csv", "text/csv;charset=utf-8")}
        >
          Download CSV
        </button>
      </div>
    </div>
  );
}
