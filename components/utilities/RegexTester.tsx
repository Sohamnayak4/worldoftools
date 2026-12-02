"use client";

import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import type { RegexMatch, RegexRequest, RegexResult, RegexSuccess } from "@/lib/engines/regex.worker";
import { CopyButton, areaClass, fieldClass, panelClass } from "./parts";

const FLAG_OPTIONS = [
  { flag: "g", label: "All matches" },
  { flag: "i", label: "Ignore case" },
  { flag: "m", label: "Multiline" },
  { flag: "s", label: "Dot matches new line" },
  { flag: "u", label: "Unicode" },
  { flag: "y", label: "Sticky" },
];

const MAX_TEXT = 200000;
const RUN_DELAY_MS = 250;
const RUN_LIMIT_MS = 1500;
const MAX_LISTED = 50;
const SLOW_MESSAGE =
  "This pattern took too long on this text. It may backtrack too much. Try a simpler pattern.";
const TOO_LONG_MESSAGE = "The test text is over 200,000 characters. Paste a shorter part.";
const WORKER_FAILED_MESSAGE = "The pattern tester could not run. Reload the page and try again.";

type Outcome = { text: string; replaced: string | undefined; data: RegexSuccess };
type Done = { kind: "result"; result: RegexResult } | { kind: "failed"; message: string };

// Starts one worker run. Returns a function that stops it without a callback.
function startRun(request: RegexRequest, onDone: (done: Done) => void): () => void {
  const worker = new Worker(new URL("../../lib/engines/regex.worker.ts", import.meta.url), {
    type: "module",
  });
  let finished = false;
  const finish = (done: Done | null) => {
    if (finished) return;
    finished = true;
    window.clearTimeout(limit);
    worker.terminate();
    if (done) onDone(done);
  };
  const limit = window.setTimeout(() => finish({ kind: "failed", message: SLOW_MESSAGE }), RUN_LIMIT_MS);
  worker.onmessage = (event: MessageEvent<RegexResult>) => finish({ kind: "result", result: event.data });
  worker.onerror = () => finish({ kind: "failed", message: WORKER_FAILED_MESSAGE });
  worker.postMessage(request);
  return () => finish(null);
}

// Wraps each non-empty match in a mark. Zero-length matches are skipped.
function highlight(text: string, matches: RegexMatch[]): ReactNode[] {
  const nodes: ReactNode[] = [];
  let cursor = 0;
  matches.forEach((match, i) => {
    if (match.length === 0) return;
    if (match.index > cursor) nodes.push(text.slice(cursor, match.index));
    nodes.push(
      <mark key={i} className="rounded-sm bg-accent text-on-accent">
        {text.slice(match.index, match.index + match.length)}
      </mark>,
    );
    cursor = match.index + match.length;
  });
  if (cursor < text.length) nodes.push(text.slice(cursor));
  return nodes;
}

function countLine(count: number): string {
  if (count === 0) return "No matches";
  if (count === 1) return "1 match";
  return `${count} matches`;
}

export default function RegexTester() {
  const [pattern, setPattern] = useState("");
  const [flags, setFlags] = useState("g");
  const [text, setText] = useState("");
  const [replacement, setReplacement] = useState("");
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [error, setError] = useState("");
  const cancelRef = useRef<(() => void) | null>(null);
  const patternId = useId();
  const textId = useId();
  const replaceId = useId();
  const resultId = useId();

  // Any change restarts the timer. The cleanup stops the previous worker.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (pattern === "") {
        setOutcome(null);
        setError("");
        return;
      }
      if (text.length > MAX_TEXT) {
        setOutcome(null);
        setError(TOO_LONG_MESSAGE);
        return;
      }
      const replaceWith = replacement === "" ? undefined : replacement;
      cancelRef.current = startRun({ pattern, flags, text, replacement: replaceWith }, (done) => {
        cancelRef.current = null;
        if (done.kind === "failed") {
          setOutcome(null);
          setError(done.message);
          return;
        }
        const result = done.result;
        if (!result.ok) {
          setOutcome(null);
          setError(result.message);
          return;
        }
        setError("");
        setOutcome({ text, replaced: result.replaced, data: result });
      });
    }, RUN_DELAY_MS);
    return () => {
      window.clearTimeout(timer);
      cancelRef.current?.();
      cancelRef.current = null;
    };
  }, [pattern, flags, text, replacement]);

  const matches = outcome?.data.matches ?? [];
  const listed = matches.slice(0, MAX_LISTED);

  return (
    <div className={panelClass}>
      <label htmlFor={patternId} className="block text-sm text-muted">
        Pattern
      </label>
      <input
        id={patternId}
        type="text"
        value={pattern}
        onChange={(event) => setPattern(event.target.value)}
        placeholder="\b\w+@\w+\.\w+\b"
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        className={`${fieldClass} font-mono text-sm`}
      />
      <div role="group" aria-label="Flags" className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
        {FLAG_OPTIONS.map(({ flag, label }) => (
          <label key={flag} className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={flags.includes(flag)}
              onChange={() =>
                setFlags((current) =>
                  current.includes(flag) ? current.replace(flag, "") : current + flag,
                )
              }
              className="h-4 w-4 accent-[var(--accent)]"
            />
            {label}
          </label>
        ))}
      </div>
      <label htmlFor={textId} className="mt-3 block text-sm text-muted">
        Test text
      </label>
      <textarea
        id={textId}
        value={text}
        onChange={(event) => setText(event.target.value)}
        spellCheck={false}
        className={areaClass}
      />
      <label htmlFor={replaceId} className="mt-3 block text-sm text-muted">
        Replace with (optional)
      </label>
      <input
        id={replaceId}
        type="text"
        value={replacement}
        onChange={(event) => setReplacement(event.target.value)}
        spellCheck={false}
        className={`${fieldClass} font-mono text-sm`}
      />
      <p className="mt-1 text-sm text-muted">Use $1 or $&lt;name&gt; to insert a group.</p>
      <p role="status" className="mt-3 min-h-5 text-sm text-over">
        {error}
      </p>
      {outcome && (
        <>
          <p className="mt-3">{countLine(matches.length)}</p>
          {outcome.data.truncated && <p className="text-sm text-muted">Showing the first 1000.</p>}
          <div className="mt-3 max-h-[260px] overflow-auto whitespace-pre-wrap break-words rounded-ctl border border-line bg-bg p-3 font-mono text-sm">
            {highlight(outcome.text, matches)}
          </div>
          {matches.length > 0 && (
            <ul className="mt-3">
              {listed.map((match, i) => (
                <li key={i} className="border-b border-line py-2 last:border-b-0">
                  <div className="break-words">
                    Match {i + 1} at {match.index}: &quot;{match.text}&quot;
                  </div>
                  {match.groups.map((group, g) => (
                    <div key={`group-${g}`} className="break-words text-sm text-muted">
                      Group {g + 1}: {group === null ? "not matched" : `"${group}"`}
                    </div>
                  ))}
                  {match.named &&
                    Object.entries(match.named).map(([name, value]) => (
                      <div key={`named-${name}`} className="break-words text-sm text-muted">
                        {name}: {value === null ? "not matched" : `"${value}"`}
                      </div>
                    ))}
                </li>
              ))}
            </ul>
          )}
          {matches.length > MAX_LISTED && (
            <p className="mt-2 text-sm text-muted">The list shows the first 50 matches.</p>
          )}
          {outcome.replaced !== undefined && (
            <>
              <label htmlFor={resultId} className="mt-3 block text-sm text-muted">
                Result
              </label>
              <textarea
                id={resultId}
                value={outcome.replaced}
                readOnly
                spellCheck={false}
                className={areaClass}
              />
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <CopyButton text={outcome.replaced} tool="regex-tester" />
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
