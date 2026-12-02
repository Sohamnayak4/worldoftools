"use client";

import { useEffect, useId, useState } from "react";
import { uuidV4, uuidV7 } from "@/lib/engines/hash";
import { CopyButton, fieldClass, panelClass, primaryButton } from "./parts";

const COUNTS = [1, 5, 10, 50, 100];

function makeUuids(version: "4" | "7", count: number): string[] {
  const make = version === "7" ? uuidV7 : uuidV4;
  return Array.from({ length: count }, () => make());
}

// Mono output in the result box. Set here, not via areaClass, so the size
// and face do not fight the shared base classes.
const monoAreaClass =
  "mt-1 min-h-[160px] w-full resize-y rounded-ctl border border-line bg-bg px-3 py-2 font-mono text-sm";

export default function UuidGenerator() {
  const [version, setVersion] = useState<"4" | "7">("4");
  const [count, setCount] = useState(1);
  const [upper, setUpper] = useState(false);
  const [noDashes, setNoDashes] = useState(false);
  // Raw UUIDs in lowercase with dashes. Case and dashes are applied when shown,
  // so the checkboxes change the list without making new UUIDs.
  const [uuids, setUuids] = useState<string[]>([]);
  const versionId = useId();
  const countId = useId();
  const upperId = useId();
  const dashId = useId();
  const outputId = useId();

  // One set on mount. The server renders an empty box, so the HTML matches the
  // first client render and no hydration warning appears.
  useEffect(() => {
    // One render after mount is the point here: the server HTML stays empty.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUuids(makeUuids("4", 1));
  }, []);

  const output = uuids
    .map((uuid) => {
      const cased = upper ? uuid.toUpperCase() : uuid;
      return noDashes ? cased.replaceAll("-", "") : cased;
    })
    .join("\n");

  return (
    <div className={panelClass}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={versionId} className="block text-sm text-muted">
            Version
          </label>
          <select
            id={versionId}
            value={version}
            onChange={(event) => setVersion(event.target.value as "4" | "7")}
            className={fieldClass}
          >
            <option value="4">Version 4, random</option>
            <option value="7">Version 7, sorted by time</option>
          </select>
        </div>
        <div>
          <label htmlFor={countId} className="block text-sm text-muted">
            How many
          </label>
          <select
            id={countId}
            value={count}
            onChange={(event) => setCount(Number(event.target.value))}
            className={fieldClass}
          >
            {COUNTS.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </div>
      </div>

      <fieldset className="mt-3">
        <legend className="sr-only">Format</legend>
        <label htmlFor={upperId} className="flex items-center gap-2">
          <input
            id={upperId}
            type="checkbox"
            checked={upper}
            onChange={(event) => setUpper(event.target.checked)}
            className="h-4 w-4 accent-[var(--accent)]"
          />
          Upper case
        </label>
        <label htmlFor={dashId} className="mt-1 flex items-center gap-2">
          <input
            id={dashId}
            type="checkbox"
            checked={noDashes}
            onChange={(event) => setNoDashes(event.target.checked)}
            className="h-4 w-4 accent-[var(--accent)]"
          />
          Leave out the dashes
        </label>
      </fieldset>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          className={primaryButton}
          onClick={() => setUuids(makeUuids(version, count))}
        >
          {count === 1 ? "Generate UUID" : "Generate UUIDs"}
        </button>
      </div>

      <label htmlFor={outputId} className="mt-4 block text-sm text-muted">
        Result
      </label>
      <textarea
        id={outputId}
        value={output}
        readOnly
        spellCheck={false}
        className={monoAreaClass}
      />
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <CopyButton text={output} tool="uuid-generator" label="Copy all" />
      </div>
    </div>
  );
}
