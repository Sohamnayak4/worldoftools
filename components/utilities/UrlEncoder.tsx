"use client";

import { useId, useState } from "react";
import { CopyButton, areaClass, fieldClass, panelClass, primaryButton, secondaryButton } from "./parts";

type Mode = "component" | "full";

const EMPTY_MESSAGE = "Type or paste some text first.";
const DECODE_MESSAGE =
  "This text has a % that is not followed by two hex digits, so it cannot be decoded.";
const ENCODE_MESSAGE =
  "This text has a broken character that cannot be encoded. Remove it and try again.";

export default function UrlEncoder() {
  const [text, setText] = useState("");
  const [mode, setMode] = useState<Mode>("component");
  const [plusAsSpace, setPlusAsSpace] = useState(true);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const inputId = useId();
  const modeId = useId();
  const plusId = useId();
  const outputId = useId();

  function encode() {
    if (text === "") {
      setError(EMPTY_MESSAGE);
      setOutput("");
      return;
    }
    try {
      setOutput(mode === "component" ? encodeURIComponent(text) : encodeURI(text));
      setError("");
    } catch {
      setError(ENCODE_MESSAGE);
      setOutput("");
    }
  }

  function decode() {
    if (text === "") {
      setError(EMPTY_MESSAGE);
      setOutput("");
      return;
    }
    const source = plusAsSpace ? text.replace(/\+/g, " ") : text;
    try {
      setOutput(mode === "component" ? decodeURIComponent(source) : decodeURI(source));
      setError("");
    } catch {
      setError(DECODE_MESSAGE);
      setOutput("");
    }
  }

  return (
    <div className={panelClass}>
      <label htmlFor={inputId} className="block text-sm text-muted">
        Text or URL
      </label>
      <textarea
        id={inputId}
        value={text}
        onChange={(event) => setText(event.target.value)}
        spellCheck={false}
        className={areaClass}
      />
      <div className="mt-3 flex flex-wrap items-end gap-x-4 gap-y-3">
        <div>
          <label htmlFor={modeId} className="block text-sm text-muted">
            Mode
          </label>
          <select
            id={modeId}
            value={mode}
            onChange={(event) => setMode(event.target.value as Mode)}
            className={fieldClass}
          >
            <option value="component">Encode a part of a URL, like a search term</option>
            <option value="full">Encode a whole URL, keep / ? &amp; =</option>
          </select>
        </div>
        <label htmlFor={plusId} className="flex items-center gap-2 pb-2.5">
          <input
            id={plusId}
            type="checkbox"
            checked={plusAsSpace}
            onChange={(event) => setPlusAsSpace(event.target.checked)}
            className="h-4 w-4 accent-[var(--accent)]"
          />
          Treat + as a space when decoding
        </label>
      </div>
      <div className="mt-3 flex flex-wrap gap-3">
        <button type="button" className={primaryButton} onClick={encode}>
          Encode
        </button>
        <button type="button" className={secondaryButton} onClick={decode}>
          Decode
        </button>
      </div>
      <p role="status" className="mt-3 min-h-5 text-sm text-over">
        {error}
      </p>
      <label htmlFor={outputId} className="mt-2 block text-sm text-muted">
        Result
      </label>
      <textarea id={outputId} value={output} readOnly spellCheck={false} className={areaClass} />
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <CopyButton text={output} tool="url-encode-decode" />
      </div>
    </div>
  );
}
