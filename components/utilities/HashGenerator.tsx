"use client";

import { useEffect, useId, useRef, useState } from "react";
import { md5, sha } from "@/lib/engines/hash";
import { MB, formatBytes } from "@/lib/format";
import { CopyButton, areaClass, panelClass, secondaryButton } from "./parts";

const FILE_LIMIT = 200 * MB;

type Hashes = {
  md5: string;
  sha1: string;
  sha256: string;
  sha384: string;
  sha512: string;
};

const ROWS: [keyof Hashes, string][] = [
  ["md5", "MD5"],
  ["sha1", "SHA-1"],
  ["sha256", "SHA-256"],
  ["sha384", "SHA-384"],
  ["sha512", "SHA-512"],
];

// Every hash runs on the device. The bytes are never sent anywhere.
async function hashAll(bytes: Uint8Array): Promise<Hashes> {
  const [sha1, sha256, sha384, sha512] = await Promise.all([
    sha("SHA-1", bytes),
    sha("SHA-256", bytes),
    sha("SHA-384", bytes),
    sha("SHA-512", bytes),
  ]);
  return { md5: md5(bytes), sha1, sha256, sha384, sha512 };
}

export default function HashGenerator() {
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [hashes, setHashes] = useState<Hashes | null>(null);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const textId = useId();

  // Hash the chosen file at once, or the text after a short pause while typing.
  // A stale result is dropped if the input changes before it finishes.
  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(
      async () => {
        try {
          const bytes = file
            ? new Uint8Array(await file.arrayBuffer())
            : new TextEncoder().encode(text);
          const result = await hashAll(bytes);
          if (!cancelled) {
            setHashes(result);
            setError("");
          }
        } catch {
          if (!cancelled) {
            setError(
              file
                ? "Could not read that file. Choose it again, or use text instead."
                : "Could not hash the text. Try again.",
            );
          }
        }
      },
      file ? 0 : 200,
    );
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [text, file]);

  function chooseFile(next: File | undefined) {
    if (!next) return;
    if (next.size > FILE_LIMIT) {
      setError(`That file is ${formatBytes(next.size)}. This tool hashes files up to 200 MB.`);
      return;
    }
    setError("");
    setFile(next);
  }

  return (
    <div className={panelClass}>
      <label htmlFor={textId} className="block text-sm text-muted">
        Text
      </label>
      <textarea
        id={textId}
        value={text}
        onChange={(event) => setText(event.target.value)}
        spellCheck={false}
        className={areaClass}
      />
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          className={secondaryButton}
          onClick={() => inputRef.current?.click()}
        >
          Choose a file instead
        </button>
        {file ? (
          <button
            type="button"
            className={secondaryButton}
            onClick={() => {
              setFile(null);
              setError("");
              if (inputRef.current) inputRef.current.value = "";
            }}
          >
            Use text again
          </button>
        ) : null}
        <input
          ref={inputRef}
          type="file"
          hidden
          onChange={(event) => {
            chooseFile(event.target.files?.[0]);
            event.target.value = "";
          }}
        />
      </div>
      {file ? (
        <p className="mt-2 text-sm text-muted">
          Hashing {file.name}, {formatBytes(file.size)}.
        </p>
      ) : null}
      <p role="status" className="mt-3 min-h-5 text-sm text-over">
        {error}
      </p>

      <dl className="mt-2">
        {ROWS.map(([key, label]) => {
          const value = hashes?.[key] ?? "";
          return (
            <div key={key} className="border-b border-line py-2 last:border-b-0">
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="mt-1 flex flex-wrap items-center gap-3">
                <span className="min-w-0 flex-1 font-mono text-sm break-all">{value}</span>
                <CopyButton text={value} tool="hash-generator" label="Copy" />
              </dd>
            </div>
          );
        })}
      </dl>
      <p className="mt-2 text-sm text-muted">
        MD5 and SHA-1 are fine for checking downloads, but not safe for passwords or signatures.
      </p>
    </div>
  );
}
