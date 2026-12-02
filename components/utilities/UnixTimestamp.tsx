"use client";

import { type ReactNode, useEffect, useId, useState } from "react";
import { CopyButton, fieldClass, panelClass } from "./parts";

type Zone = "local" | "utc";
type Unit = "seconds" | "milliseconds";

// Numbers at or above this are read as milliseconds. In seconds it is the year 5138.
const MILLISECONDS_FROM = 1e11;
// The largest time a JavaScript Date can hold, in milliseconds.
const MAX_DATE_MS = 8.64e15;

const utcFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "UTC",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});
const localFormatter = new Intl.DateTimeFormat(undefined, { dateStyle: "full", timeStyle: "long" });
const relativeFormatter = new Intl.RelativeTimeFormat("en", { numeric: "always" });
const RELATIVE_UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ["year", 31536000],
  ["month", 2592000],
  ["week", 604800],
  ["day", 86400],
  ["hour", 3600],
  ["minute", 60],
  ["second", 1],
];

function parseTimestamp(input: string): { ms: number; unit: Unit } | null {
  const value = input.trim();
  if (!/^-?\d+$/.test(value)) return null;
  const number = Number(value);
  const isMilliseconds = Math.abs(number) >= MILLISECONDS_FROM;
  const ms = isMilliseconds ? number : number * 1000;
  if (!Number.isFinite(ms) || Math.abs(ms) > MAX_DATE_MS) return null;
  return { ms, unit: isMilliseconds ? "milliseconds" : "seconds" };
}

// Reads the value of a datetime-local input (YYYY-MM-DDTHH:mm or with :ss).
function parseDateTime(value: string, zone: Zone): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(value);
  if (!match) return null;
  const [year, month, day, hour, minute, second] = match.slice(1).map((part) => Number(part ?? "0"));
  const ms =
    zone === "utc"
      ? Date.UTC(year, month - 1, day, hour, minute, second)
      : new Date(year, month - 1, day, hour, minute, second).getTime();
  return Number.isNaN(ms) ? null : ms;
}

function formatUtc(date: Date): string {
  const parts = Object.fromEntries(utcFormatter.formatToParts(date).map((part) => [part.type, part.value]));
  return `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}:${parts.second} UTC`;
}

function formatRelative(targetSeconds: number, nowSeconds: number): string {
  const diff = targetSeconds - nowSeconds;
  const [unit, size] = RELATIVE_UNITS.find(([, seconds]) => Math.abs(diff) >= seconds) ?? RELATIVE_UNITS[6];
  return relativeFormatter.format(Math.round(diff / size), unit);
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-b border-line py-2 last:border-b-0 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-4">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="break-words">{children}</dd>
    </div>
  );
}

export default function UnixTimestamp() {
  const [now, setNow] = useState<number | null>(null);
  const [timestampText, setTimestampText] = useState("");
  const [dateText, setDateText] = useState("");
  const [zone, setZone] = useState<Zone>("local");
  const id = useId();
  const timestampId = `${id}-timestamp`;
  const dateId = `${id}-date`;
  const zoneId = `${id}-zone`;

  // Only the clock needs to tick. The server renders it empty.
  useEffect(() => {
    const tick = () => setNow(Math.floor(Date.now() / 1000));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const nowText = now === null ? "" : String(now);

  const parsed = timestampText.trim() === "" ? null : parseTimestamp(timestampText);
  const timestampError =
    timestampText.trim() !== "" && parsed === null
      ? "Type a whole number of seconds or milliseconds, like 1764670500."
      : "";
  const parsedDate = parsed ? new Date(parsed.ms) : null;

  const dateMs = dateText === "" ? null : parseDateTime(dateText, zone);
  const dateError = dateText !== "" && dateMs === null ? "Pick a valid date and time." : "";

  return (
    <div className={panelClass}>
      <section>
        <h3 className="font-sans text-base font-semibold">Now</h3>
        <p className="mt-2 text-sm text-muted">Unix time in seconds</p>
        <div className="mt-1 flex flex-wrap items-center gap-3">
          <span className="text-2xl font-semibold tabular-nums">{nowText}</span>
          <CopyButton text={nowText} label="Copy now" tool="unix-timestamp-converter" />
        </div>
      </section>

      <section className="mt-6 border-t border-line pt-4">
        <h3 className="font-sans text-base font-semibold">Timestamp to date</h3>
        <label htmlFor={timestampId} className="mt-2 block text-sm text-muted">
          Unix timestamp
        </label>
        <input
          id={timestampId}
          type="text"
          inputMode="numeric"
          value={timestampText}
          onChange={(event) => setTimestampText(event.target.value)}
          placeholder="1764670500"
          spellCheck={false}
          className={`${fieldClass} font-mono text-sm`}
        />
        <p className="mt-3 min-h-5 text-sm text-muted">
          {parsed ? `Read as ${parsed.unit}.` : ""}
        </p>
        <p role="status" className="mt-1 min-h-5 text-sm text-over">
          {timestampError}
        </p>
        <dl className="mt-2">
          <Row label="UTC">{parsedDate ? formatUtc(parsedDate) : ""}</Row>
          <Row label="Your time zone">{parsedDate ? localFormatter.format(parsedDate) : ""}</Row>
          <Row label="ISO 8601">{parsedDate ? parsedDate.toISOString() : ""}</Row>
          <Row label="Relative">
            {parsed && now !== null ? formatRelative(parsed.ms / 1000, now) : ""}
          </Row>
        </dl>
      </section>

      <section className="mt-6 border-t border-line pt-4">
        <h3 className="font-sans text-base font-semibold">Date to timestamp</h3>
        <div className="mt-2 flex flex-wrap items-end gap-x-4 gap-y-3">
          <div>
            <label htmlFor={dateId} className="block text-sm text-muted">
              Date and time
            </label>
            <input
              id={dateId}
              type="datetime-local"
              step="1"
              value={dateText}
              onChange={(event) => setDateText(event.target.value)}
              className={fieldClass}
            />
          </div>
          <div>
            <label htmlFor={zoneId} className="block text-sm text-muted">
              Read this time as
            </label>
            <select
              id={zoneId}
              value={zone}
              onChange={(event) => setZone(event.target.value as Zone)}
              className={fieldClass}
            >
              <option value="local">My time zone</option>
              <option value="utc">UTC</option>
            </select>
          </div>
        </div>
        <p role="status" className="mt-3 min-h-5 text-sm text-over">
          {dateError}
        </p>
        <dl className="mt-2">
          <Row label="Seconds">
            <span className="mr-3 tabular-nums">{dateMs === null ? "" : String(Math.floor(dateMs / 1000))}</span>
            <CopyButton
              text={dateMs === null ? "" : String(Math.floor(dateMs / 1000))}
              label="Copy seconds"
              tool="unix-timestamp-converter"
            />
          </Row>
          <Row label="Milliseconds">
            <span className="mr-3 tabular-nums">{dateMs === null ? "" : String(dateMs)}</span>
            <CopyButton
              text={dateMs === null ? "" : String(dateMs)}
              label="Copy milliseconds"
              tool="unix-timestamp-converter"
            />
          </Row>
        </dl>
      </section>
    </div>
  );
}
