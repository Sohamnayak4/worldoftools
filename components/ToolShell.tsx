"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CropFields, type CropSpec, type CropValue } from "./CropFields";
import { LimitGauge } from "./LimitGauge";
import { type PixelSize, ResizeFields } from "./ResizeFields";
import { TrimFields, type TrimRange } from "./TrimFields";
import { createEngineWorker, isFakeEngine } from "@/lib/engines";
import {
  EngineCancelled,
  EngineError,
  type EngineRun,
  runEngine,
  runOnPage,
} from "@/lib/engines/runner";
import { KB, MB, formatBytes } from "@/lib/format";
import { takeHandoff } from "@/lib/handoff";
import type { EngineJob } from "@/lib/engines/types";
import type { Engine, FileInput, Preset, ToolOption } from "@/lib/tools";

// The shared shell every file tool uses: pick a file, see it against the
// limit, run the engine in a worker, then download the result.

type ToolShellProps = {
  engine: Engine;
  input: FileInput;
  actionLabel: string;
  // What the tool does. Target-size presets also drive the gauge.
  preset: Preset;
  // Dropdowns shown after a file is picked.
  options?: ToolOption[];
  // Set when the visitor picks a start and end with a preview player.
  range?: { media: "video" | "audio" };
  // Set when the visitor types an output width and height.
  sizePicker?: boolean;
  // Set when the visitor drags a crop box over a preview.
  cropPicker?: boolean;
  // Official photo specs to offer in the crop picker.
  cropSpecs?: CropSpec[];
  // Set when each file is processed on its own and the results come back
  // together in one ZIP.
  batch?: boolean;
  // The tool's slug, sent with analytics goals.
  slug: string;
};

type Phase =
  | { name: "idle" }
  // `previewUrl` is set for tools that show the video, like trim.
  | { name: "picked"; file: File; note?: string; previewUrl?: string }
  | { name: "working"; file: File; progress: number; note?: string }
  | {
      name: "done";
      file: File;
      size: number;
      fileName: string;
      url: string;
      details: string[];
      seconds: number;
      // True when the result is a picture that can be shown.
      isPicture: boolean;
      // For batch tools: how many images were done, and how many are still
      // over the target.
      batch?: { done: number; over: number };
    }
  // `file` is kept when trying again with the same file makes sense.
  | { name: "error"; message: string; hint: string; file?: File };

type Problem = { message: string; hint: string };

// Phones get a lower cap. Long jobs drain the battery and the browser may
// stop a tab that works for too long.
function isPhone(): boolean {
  return (
    window.matchMedia("(pointer: coarse)").matches &&
    Math.min(window.screen.width, window.screen.height) < 820
  );
}

function checkFile(file: File, input: FileInput): Problem | null {
  const name = file.name.toLowerCase();
  const typeOk =
    input.mimePrefixes.some((prefix) => file.type.startsWith(prefix)) ||
    input.extensions.some((extension) => name.endsWith(extension));
  if (!typeOk) {
    if (
      input.commonMistake &&
      file.type.startsWith(input.commonMistake.mimePrefix)
    ) {
      return {
        message: input.commonMistake.message,
        hint: input.commonMistake.hint,
      };
    }
    return {
      message: `That file is not ${input.article} ${input.noun}.`,
      hint: `Choose ${input.article} ${input.noun}, such as ${input.examples}.`,
    };
  }
  if (file.size === 0) {
    return {
      message: "That file is empty. It is 0 bytes.",
      hint: "It may not have finished downloading or saving. Choose a different file.",
    };
  }
  const phone = isPhone() && input.maxBytesPhone !== undefined;
  const cap = phone ? (input.maxBytesPhone as number) : input.maxBytes;
  if (file.size > cap) {
    return {
      message: `That file is ${formatBytes(file.size)}. This tool takes files up to ${formatBytes(cap)}${phone ? " on a phone" : ""}.`,
      hint: phone
        ? "Larger files take too long on a phone and the browser may stop the tab. Use a computer for this file, or choose a smaller one."
        : "Larger files take too long to process in a browser. Choose a smaller file.",
    };
  }
  return null;
}

function formatSeconds(seconds: number): string {
  if (seconds < 1.5) return "1 second";
  if (seconds < 60) return `${Math.round(seconds)} seconds`;
  const minutes = Math.floor(seconds / 60);
  return `${minutes} min ${Math.round(seconds - minutes * 60)} s`;
}

// "MP4, MOV, WEBM" from the tool's accepted file endings.
function formatList(input: FileInput): string {
  const names = [...new Set(input.extensions.map((ext) => ext.replace(".", "").toUpperCase()))];
  return names.join(", ");
}

function typeLabel(file: File): string {
  const dot = file.name.lastIndexOf(".");
  return dot > 0 ? file.name.slice(dot + 1).toUpperCase() : "File";
}

// Opens a picture on the page and hands back a decoded copy. Used for SVG,
// which a worker cannot open. `wantedWidth` of 0 keeps the picture's own size.
async function decodeOnPage(file: File, wantedWidth: number): Promise<ImageBitmap> {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    if (image.naturalWidth === 0 || image.naturalHeight === 0) {
      throw new Error("no size");
    }
    const width = wantedWidth > 0 ? wantedWidth : image.naturalWidth;
    const height = Math.max(
      1,
      Math.round((image.naturalHeight * width) / image.naturalWidth),
    );
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("no canvas");
    context.drawImage(image, 0, 0, width, height);
    return await createImageBitmap(canvas);
  } finally {
    URL.revokeObjectURL(url);
  }
}

const primaryButton =
  "rounded-ctl bg-accent px-4 py-2.5 font-semibold text-on-accent no-underline hover:bg-text hover:text-bg disabled:bg-line disabled:text-muted";
// Milliseconds on a steady clock, for timing a job. Only called from event
// handlers, never while rendering.
const clockMs = () => performance.now();

const listButton =
  "shrink-0 rounded-ctl border border-line px-2 py-1 text-sm hover:text-accent-ink disabled:text-muted disabled:opacity-50";
const secondaryButton =
  "rounded-ctl border border-line px-4 py-2.5 hover:text-accent-ink";

export function ToolShell({
  engine,
  input,
  actionLabel,
  preset,
  options = [],
  range,
  sizePicker = false,
  cropPicker = false,
  cropSpecs,
  batch = false,
  slug,
}: ToolShellProps) {
  const presetTargetBytes =
    preset.kind === "target-size" ? preset.targetBytes : undefined;
  const userCanSetTarget =
    preset.kind === "target-size" && preset.userCanSetTarget;
  const wantsTrim = range !== undefined;
  const hasTarget = presetTargetBytes !== undefined;
  const unit = (presetTargetBytes ?? MB) >= MB ? MB : KB;
  const unitLabel = unit === MB ? "MB" : "KB";

  const [phase, setPhase] = useState<Phase>({ name: "idle" });
  const [targetText, setTargetText] = useState(
    hasTarget ? String(presetTargetBytes / unit) : "",
  );
  const [dragOver, setDragOver] = useState(false);
  const [trim, setTrim] = useState<TrimRange | null>(null);
  const [size, setSize] = useState<PixelSize | null>(null);
  const [crop, setCrop] = useState<CropValue | null>(null);
  // Every picked file, in order. Tools that take one file hold one here.
  const [files, setFiles] = useState<File[]>([]);
  const addingRef = useRef(false);
  const [settings, setSettings] = useState<Record<string, string>>(() =>
    Object.fromEntries(options.map((option) => [option.id, option.defaultValue])),
  );

  const fileInputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const runRef = useRef<EngineRun | null>(null);
  const urlRef = useRef<string | null>(null);
  const previewRef = useRef<string | null>(null);
  const firstRender = useRef(true);
  const targetId = useId();
  const targetErrorId = useId();
  const optionId = useId();

  const targetNumber = Number(targetText.replace(",", "."));
  const targetValid =
    !hasTarget ||
    (targetText.trim() !== "" &&
      Number.isFinite(targetNumber) &&
      targetNumber > 0);
  const targetBytes = !hasTarget
    ? undefined
    : targetValid
      ? Math.round(targetNumber * unit)
      : presetTargetBytes;

  function clearPreview() {
    if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    previewRef.current = null;
  }

  // `picked` is what the visitor just chose. With `add`, it joins the
  // files already in the list instead of replacing them.
  function pickFiles(picked: File[], add = false) {
    if (picked.length === 0) return;
    clearPreview();
    setTrim(null);
    setSize(null);
    setCrop(null);
    const list = input.multiple
      ? add
        ? [...files, ...picked]
        : picked
      : [picked[0]];
    if (input.maxFiles !== undefined && list.length > input.maxFiles) {
      setFiles([]);
      setPhase({
        name: "error",
        message: `That is ${list.length} files. This tool takes up to ${input.maxFiles} at once.`,
        hint: `Pick ${input.maxFiles} or fewer, then run the rest as a second batch.`,
      });
      return;
    }
    for (const file of list) {
      const problem = checkFile(file, input);
      if (problem) {
        setFiles([]);
        setPhase({
          name: "error",
          message:
            list.length > 1 ? `${file.name}: ${problem.message}` : problem.message,
          hint: problem.hint,
        });
        return;
      }
    }
    setFiles(list);
    showPicked(list);
  }

  function showPicked(list: File[]) {
    if (wantsTrim || sizePicker || cropPicker) {
      clearPreview();
      previewRef.current = URL.createObjectURL(list[0]);
    }
    setPhase({
      name: "picked",
      file: list[0],
      previewUrl: previewRef.current ?? undefined,
    });
  }

  // Reorders or removes one file in a multi-file list.
  function changeList(index: number, action: "up" | "down" | "remove") {
    const list = [...files];
    if (action === "remove") list.splice(index, 1);
    else {
      const other = action === "up" ? index - 1 : index + 1;
      if (other < 0 || other >= list.length) return;
      [list[index], list[other]] = [list[other], list[index]];
    }
    if (list.length === 0) {
      startOver();
      return;
    }
    setFiles(list);
    showPicked(list);
  }

  function clearResultUrl() {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = null;
  }

  function startOver() {
    clearResultUrl();
    clearPreview();
    setTrim(null);
    setSize(null);
    setCrop(null);
    setFiles([]);
    if (fileInputRef.current) fileInputRef.current.value = "";
    setPhase({ name: "idle" });
  }

  // Runs the engine once per file with the same settings, then packs the
  // results into one ZIP. One file that fails does not stop the others.
  async function startBatch(list: File[]) {
    const job: EngineJob = { preset, targetBytes, settings };
    const startedAt = clockMs();
    const total = list.length;
    setPhase({ name: "working", file: list[0], progress: 0, note: `Image 1 of ${total}` });

    let cancelled = false;
    let current: EngineRun | null = null;
    const cancel = () => {
      cancelled = true;
      current?.cancel();
    };
    const packed: { name: string; data: Uint8Array }[] = [];
    const used = new Set<string>();
    const failed: string[] = [];
    let over = 0;

    for (let index = 0; index < total && !cancelled; index++) {
      const item = list[index];
      const note = `Image ${index + 1} of ${total}`;
      const run = runEngine(
        () => createEngineWorker(engine),
        item,
        job,
        (value) =>
          setPhase((now) =>
            now.name === "working"
              ? { ...now, progress: (index + value) / total, note }
              : now,
          ),
      );
      current = run;
      runRef.current = { result: run.result, cancel };
      try {
        const { blob, fileName } = await run.result;
        let name = fileName;
        for (let copy = 2; used.has(name.toLowerCase()); copy++) {
          name = fileName.replace(/(\.[^.]+)?$/, `-${copy}$1`);
        }
        used.add(name.toLowerCase());
        packed.push({ name, data: new Uint8Array(await blob.arrayBuffer()) });
        if (targetBytes !== undefined && blob.size > targetBytes) over += 1;
      } catch (error) {
        if (error instanceof EngineCancelled) cancelled = true;
        else failed.push(item.name);
      }
    }
    runRef.current = null;

    if (cancelled) {
      setPhase({ name: "picked", file: list[0], note: "Cancelled. Your files were not changed." });
      return;
    }
    if (packed.length === 0) {
      setPhase({
        name: "error",
        message: "None of the images could be processed.",
        hint: "The files may be damaged or in a format this browser cannot open. Try saving them as JPG or PNG first.",
        file: list[0],
      });
      return;
    }
    const { zipStore } = await import("@/lib/engines/pack");
    const zip = new Blob([zipStore(packed)], { type: "application/zip" });
    clearResultUrl();
    const url = URL.createObjectURL(zip);
    urlRef.current = url;
    const details = [
      `${packed.length} of ${total} images done, in one ZIP.`,
    ];
    if (failed.length > 0) {
      const named = failed.slice(0, 3).join(", ");
      const more = failed.length > 3 ? ` and ${failed.length - 3} more` : "";
      details.push(`Could not open ${named}${more}. Try saving those as JPG first.`);
    }
    setPhase({
      name: "done",
      file: list[0],
      size: zip.size,
      fileName: preset.kind === "resize" ? "resized-images.zip" : "compressed-images.zip",
      url,
      details,
      seconds: (clockMs() - startedAt) / 1000,
      isPicture: false,
      batch: { done: packed.length, over },
    });
  }

  async function start(file: File) {
    if (batch && files.length > 1) return startBatch(files);
    const fakeFail =
      new URLSearchParams(window.location.search).get("fake") === "fail";
    const job: EngineJob = {
      preset,
      targetBytes,
      range: trim ?? undefined,
      size: size ?? undefined,
      crop: crop?.crop,
      output: crop?.output,
      settings,
      fakeFail,
    };
    const previewUrl = previewRef.current ?? undefined;
    const startedAt = clockMs();
    setPhase({ name: "working", file, progress: 0 });

    let bitmap: ImageBitmap | undefined;
    const isSvg =
      file.type.includes("svg") || file.name.toLowerCase().endsWith(".svg");
    if (input.decodeOnPage && isSvg) {
      try {
        const chosen = Number(settings.width);
        const width = Number.isFinite(chosen) ? chosen : (input.decodeWidth ?? 0);
        bitmap = await decodeOnPage(file, width);
      } catch {
        setPhase({
          name: "error",
          message: `This ${input.noun} could not be opened.`,
          hint: "The file may be damaged, or it may have no width and height set inside it.",
        });
        return;
      }
    }

    const onProgress = (value: number, note?: string) =>
      setPhase((current) =>
        current.name === "working"
          ? { ...current, progress: value, note }
          : current,
      );
    // PDF.js draws on a page canvas, so these PDF tools run on the page.
    const onPage =
      preset.kind === "pdf" &&
      (preset.operation === "to-jpg" || preset.operation === "to-png" || preset.operation === "compress")
        ? preset.operation
        : null;
    const run = onPage
        ? runOnPage(
            (signal, progress) =>
              import("@/lib/engines/pdfRender").then((render) =>
                (onPage === "to-png"
                  ? render.pdfToPng
                  : onPage === "compress"
                    ? render.compressPdf
                    : render.pdfToJpg)(file, settings, signal, progress),
              ),
            onProgress,
          )
        : runEngine(
            () => createEngineWorker(engine),
            file,
            job,
            onProgress,
            bitmap,
            files,
          );
    runRef.current = run;
    run.result
      .then(({ blob, fileName, details }) => {
        clearResultUrl();
        const url = URL.createObjectURL(blob);
        urlRef.current = url;
        setPhase({
          name: "done",
          file,
          size: blob.size,
          fileName,
          url,
          details,
          seconds: (clockMs() - startedAt) / 1000,
          isPicture: blob.type.startsWith("image/"),
        });
      })
      .catch((error: unknown) => {
        if (error instanceof EngineCancelled) {
          setPhase({
            name: "picked",
            file,
            note: "Cancelled. Your file was not changed.",
            previewUrl,
          });
        } else if (error instanceof EngineError) {
          setPhase({
            name: "error",
            message: error.message,
            hint: error.hint,
            file,
          });
        } else {
          setPhase({
            name: "error",
            message: "Something went wrong while working on your file.",
            hint: "Try again. If it keeps failing, reload the page.",
            file,
          });
        }
      })
      .finally(() => {
        if (runRef.current === run) runRef.current = null;
      });
  }

  // The paste listener calls the latest pickFile through this ref.
  const pickFileRef = useRef<((picked: File[]) => void) | null>(null);
  useEffect(() => {
    pickFileRef.current = pickFiles;
  });

  // Paste a file from the clipboard while no file is picked.
  useEffect(() => {
    if (phase.name !== "idle") return;
    function onPaste(event: ClipboardEvent) {
      const pasted = [...(event.clipboardData?.files ?? [])];
      if (pasted.length === 0) return;
      event.preventDefault();
      pickFileRef.current?.(pasted);
    }
    document.addEventListener("paste", onPaste);
    return () => document.removeEventListener("paste", onPaste);
  }, [phase.name]);

  // Files dropped on the homepage for this tool arrive here once.
  useEffect(() => {
    const handed = takeHandoff(slug);
    if (handed) pickFileRef.current?.(handed);
  }, [slug]);

  // Ctrl O or Cmd O opens the file picker, except while a job runs.
  useEffect(() => {
    if (phase.name === "working") return;
    const picked = phase.name === "picked";
    function onKey(event: KeyboardEvent) {
      if (!(event.metaKey || event.ctrlKey) || event.shiftKey || event.altKey) return;
      if (event.key.toLowerCase() !== "o") return;
      event.preventDefault();
      addingRef.current = picked && input.multiple === true;
      fileInputRef.current?.click();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [phase.name, input.multiple]);

  // Move keyboard focus to the panel when its content changes, so the next
  // action is one Tab away.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    panelRef.current?.focus({ preventScroll: true });
  }, [phase.name]);

  // Stop any running job and free the result when leaving the page.
  useEffect(() => {
    return () => {
      runRef.current?.cancel();
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    };
  }, []);

  // Fixed heights per layout, so nothing below the tool moves between steps.
  const showsPicture =
    engine === "image" ||
    preset.kind === "compress-gif" ||
    (preset.kind === "convert" && preset.outputFormat === "gif");
  let panelHeight = "min-h-[332px]";
  if (cropPicker) {
    panelHeight = "min-h-[780px]";
  } else if (input.multiple) {
    panelHeight = "min-h-[560px]";
  } else if (sizePicker) {
    panelHeight = "min-h-[600px]";
  } else if (range?.media === "video") {
    panelHeight = options.length > 0 ? "min-h-[700px]" : "min-h-[520px]";
  } else if (range?.media === "audio") {
    panelHeight = "min-h-[410px]";
  } else if (showsPicture) {
    panelHeight = "min-h-[520px]";
  } else if (options.length > 1) {
    panelHeight = "min-h-[440px]";
  } else if (options.length > 0) {
    panelHeight = "min-h-[360px]";
  }

  const canDrop = phase.name !== "working";
  const file = "file" in phase ? phase.file : undefined;
  const many = files.length > 1;
  const totalSize = files.reduce((sum, item) => sum + item.size, 0);
  const originalSize = many ? totalSize : file?.size;
  const shownSize = phase.name === "done" ? phase.size : originalSize;

  let status = "";
  if (phase.name === "picked") {
    status = many
      ? `${files.length} files picked. ${formatBytes(totalSize)}.`
      : `${phase.file.name} picked. ${formatBytes(phase.file.size)}.`;
  } else if (phase.name === "working") {
    status = phase.note ? `${phase.note}.` : "Working.";
  } else if (phase.name === "done") {
    status = `Done. The result is ${formatBytes(phase.size)}.`;
  } else if (phase.name === "error") {
    status = `${phase.message} ${phase.hint}`;
  }

  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        accept={input.accept}
        multiple={input.multiple}
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(event) => {
          pickFiles([...(event.target.files ?? [])], addingRef.current);
          addingRef.current = false;
          // Lets the same file be picked again later.
          event.target.value = "";
        }}
      />
      <p role="status" className="sr-only">
        {status}
      </p>

      <div
        ref={panelRef}
        tabIndex={-1}
        onDragOver={(event) => {
          if (!canDrop) return;
          event.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(event) => {
          if (!canDrop) return;
          event.preventDefault();
          setDragOver(false);
          const dropped = [...event.dataTransfer.files];
          if (dropped.length > 0) {
            clearResultUrl();
            pickFiles(dropped, phase.name === "picked");
          }
        }}
        className={`rounded-ctl border bg-surface ${
          dragOver ? "border-accent-ink" : "border-line"
        }`}
      >
        {targetBytes !== undefined && !batch && (
          <div className="border-b border-line px-4 pt-3 pb-1">
            <LimitGauge
              limitBytes={targetBytes}
              sizeBytes={shownSize}
              scaleBytes={file?.size}
            />
          </div>
        )}
        <div className={`flex ${panelHeight} flex-col justify-center p-4`}>
        {phase.name === "idle" && (
          <div
            className={`flex flex-1 flex-col items-center justify-center rounded-ctl border border-dashed px-4 py-8 text-center ${
              dragOver ? "border-accent-ink" : "border-line"
            }`}
          >
            <p className="font-heading text-lg font-semibold">
              {input.multiple
                ? `Drop ${input.noun}s here`
                : `Drop ${input.article} ${input.noun} here`}
            </p>
            <p className="mt-1 mb-3 text-sm text-muted">or</p>
            <button
              type="button"
              className={primaryButton}
              title="Shortcut: Ctrl O, or Cmd O on a Mac"
              onClick={() => fileInputRef.current?.click()}
            >
              {input.multiple ? `Choose ${input.noun}s` : `Choose ${input.noun}`}
            </button>
            <p className="mt-4 text-sm text-muted">{formatList(input)}</p>
            <p className="mt-1 max-w-[46ch] text-sm text-muted">
              {input.maxFiles !== undefined
                ? `Up to ${input.maxFiles} files at once. Each can be up to ${formatBytes(input.maxBytes)} on a computer${input.maxBytesPhone !== undefined ? ` and ${formatBytes(input.maxBytesPhone)} on a phone` : ""}, because your device does the work.`
                : input.maxBytesPhone !== undefined
                ? `Up to ${formatBytes(input.maxBytes)} on a computer and ${formatBytes(input.maxBytesPhone)} on a phone, because your device does the work. You can also paste a file.`
                : `Up to ${formatBytes(input.maxBytes)}, because your device does the work. You can also paste a file.`}
            </p>
          </div>
        )}

        {file && phase.name !== "error" && (
          <p className="flex items-baseline gap-3">
            <span className="min-w-0 truncate font-semibold">
              {many ? `${files.length} files` : file.name}
            </span>
            {!many && (
              <span className="shrink-0 text-sm text-muted">
                {typeLabel(file)}
              </span>
            )}
            <span className="ml-auto shrink-0">
              {formatBytes(originalSize ?? file.size)}
            </span>
          </p>
        )}

        {phase.name === "picked" && (
          <>
            {hasTarget && userCanSetTarget && (
              <div className="mt-4">
                <label htmlFor={targetId} className="block text-sm text-muted">
                  Target size in {unitLabel}
                </label>
                <input
                  id={targetId}
                  type="text"
                  inputMode="decimal"
                  value={targetText}
                  onChange={(event) => setTargetText(event.target.value)}
                  aria-invalid={!targetValid}
                  aria-describedby={targetValid ? undefined : targetErrorId}
                  className={`mt-1 w-28 rounded-ctl border bg-bg px-3 py-2 text-base ${
                    targetValid ? "border-line" : "border-over"
                  }`}
                />
                {!targetValid && (
                  <p id={targetErrorId} className="mt-1 text-sm text-over">
                    Type a number above 0, for example 10.
                  </p>
                )}
              </div>
            )}
            {wantsTrim && phase.previewUrl && (
              <TrimFields
                key={phase.previewUrl}
                url={phase.previewUrl}
                media={range?.media ?? "video"}
                onChange={setTrim}
              />
            )}
            {input.multiple && (
              <>
                <ol className="mt-3 max-h-[220px] overflow-y-auto border-y border-line">
                  {files.map((item, index) => (
                    <li
                      key={`${item.name}-${item.size}-${index}`}
                      className="flex items-center gap-2 border-b border-line py-1.5 last:border-b-0"
                    >
                      <span className="w-6 shrink-0 text-sm text-muted">
                        {index + 1}.
                      </span>
                      <span className="min-w-0 flex-1 truncate text-sm">
                        {item.name}
                      </span>
                      {!batch && (
                      <>
                      <button
                        type="button"
                        className={listButton}
                        disabled={index === 0}
                        aria-label={`Move ${item.name} up`}
                        onClick={() => changeList(index, "up")}
                      >
                        Up
                      </button>
                      <button
                        type="button"
                        className={listButton}
                        disabled={index === files.length - 1}
                        aria-label={`Move ${item.name} down`}
                        onClick={() => changeList(index, "down")}
                      >
                        Down
                      </button>
                      </>
                      )}
                      <button
                        type="button"
                        className={listButton}
                        aria-label={`Remove ${item.name}`}
                        onClick={() => changeList(index, "remove")}
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ol>
                <div className="mt-3">
                  <button
                    type="button"
                    className={secondaryButton}
                    onClick={() => {
                      addingRef.current = true;
                      fileInputRef.current?.click();
                    }}
                  >
                    Add more files
                  </button>
                  {input.minFiles !== undefined &&
                    files.length < input.minFiles && (
                      <p className="mt-2 text-sm text-muted">
                        Add at least {input.minFiles - files.length} more{" "}
                        {input.minFiles - files.length === 1 ? "file" : "files"} to
                        continue.
                      </p>
                    )}
                </div>
              </>
            )}
            {cropPicker && phase.previewUrl && (
              <CropFields
                key={phase.previewUrl}
                url={phase.previewUrl}
                specs={cropSpecs}
                onChange={setCrop}
              />
            )}
            {sizePicker && phase.previewUrl && (
              <ResizeFields
                key={phase.previewUrl}
                url={phase.previewUrl}
                onChange={setSize}
              />
            )}
            {options
              .filter(
                (option) =>
                  !option.showWhen ||
                  settings[option.showWhen.id] === option.showWhen.value,
              )
              .map((option) => {
                const id = `${optionId}-${option.id}`;
                const value = settings[option.id] ?? option.defaultValue;
                const change = (next: string) =>
                  setSettings((current) => ({ ...current, [option.id]: next }));
                return (
                  <div key={option.id} className="mt-3">
                    <label htmlFor={id} className="block text-sm text-muted">
                      {option.label}
                    </label>
                    {option.type === "text" ? (
                      <input
                        id={id}
                        type="text"
                        inputMode="numeric"
                        value={value}
                        placeholder={option.placeholder}
                        onChange={(event) => change(event.target.value)}
                        aria-describedby={option.hint ? `${id}-hint` : undefined}
                        className="mt-1 w-full max-w-xs rounded-ctl border border-line bg-bg px-3 py-2 text-base placeholder:text-muted"
                      />
                    ) : (
                      <select
                        id={id}
                        value={value}
                        onChange={(event) => change(event.target.value)}
                        className="mt-1 w-full max-w-xs rounded-ctl border border-line bg-bg px-3 py-2 text-base"
                      >
                        {(option.choices ?? []).map((choice) => (
                          <option key={choice.value} value={choice.value}>
                            {choice.label}
                          </option>
                        ))}
                      </select>
                    )}
                    {option.hint && (
                      <p id={`${id}-hint`} className="mt-1 text-sm text-muted">
                        {option.hint}
                      </p>
                    )}
                  </div>
                );
              })}
            {targetBytes !== undefined && targetValid && (
              <p className="mt-3 text-sm text-muted">
                {batch && many
                  ? (() => {
                      const overCount = files.filter((item) => item.size > targetBytes).length;
                      return overCount === 0
                        ? "Every image already fits the target."
                        : `${overCount} of ${files.length} images are over the target.`;
                    })()
                  : phase.file.size > targetBytes
                  ? `This file is ${formatBytes(phase.file.size - targetBytes)} over the target.`
                  : "This file already fits the target."}
              </p>
            )}
            {phase.note && <p className="mt-3 text-sm">{phase.note}</p>}
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                className={primaryButton}
                data-pm-goal="tool_start"
                data-pm-goal-tool={slug}
                disabled={
                  !targetValid ||
                  (wantsTrim && trim === null) ||
                  (sizePicker && size === null) ||
                  (cropPicker && crop === null) ||
                  (input.minFiles !== undefined && files.length < input.minFiles)
                }
                onClick={() => start(phase.file)}
              >
                {actionLabel}
              </button>
              <button
                type="button"
                className={secondaryButton}
                onClick={startOver}
              >
                Change file
              </button>
            </div>
          </>
        )}

        {phase.name === "working" && (
          <>
            <p className="mt-4">
              {phase.note ?? "Working"}: {Math.round(phase.progress * 100)}%
            </p>
            <div
              role="progressbar"
              aria-label="Progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(phase.progress * 100)}
              className="mt-2 h-2 border border-line bg-bg"
            >
              <div
                className="h-full bg-accent"
                style={{ width: `${phase.progress * 100}%` }}
              />
            </div>
            <div className="mt-4">
              <button
                type="button"
                className={secondaryButton}
                onClick={() => runRef.current?.cancel()}
              >
                Cancel
              </button>
            </div>
          </>
        )}

        {phase.name === "done" && (
          <>
            {phase.isPicture && (
              // A local preview of the result. next/image does not apply.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={phase.url}
                alt="Preview of the result"
                className="mt-3 h-[150px] w-full bg-bg object-contain"
              />
            )}
            <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1">
              <dt className="text-muted">Original</dt>
              <dd>{formatBytes(originalSize ?? phase.file.size)}</dd>
              {targetBytes !== undefined && (
                <>
                  <dt className="text-muted">Target</dt>
                  <dd>
                    {formatBytes(targetBytes)}
                    {phase.batch ? " per image" : ""}
                  </dd>
                </>
              )}
              <dt className="text-muted">Result</dt>
              <dd className="font-semibold">{formatBytes(phase.size)}</dd>
            </dl>
            {targetBytes !== undefined && phase.batch &&
              (phase.batch.over === 0 ? (
                <p className="mt-2">Every image fits under the target.</p>
              ) : (
                <p className="mt-2 text-over">
                  {phase.batch.over} of {phase.batch.done} images are still over
                  the target. Try a larger target for those.
                </p>
              ))}
            {targetBytes !== undefined && !phase.batch &&
              (phase.size <= targetBytes ? (
                <p className="mt-2">The result fits under the target.</p>
              ) : (
                <p className="mt-2 text-over">
                  Still {formatBytes(phase.size - targetBytes)} over the
                  target. Try a larger target or a shorter file.
                </p>
              ))}
            <p className="mt-1 text-sm text-muted">
              {isFakeEngine(engine)
                ? "Test engine: it waits 3 seconds and returns the same file."
                : [...phase.details, `Took ${formatSeconds(phase.seconds)}.`].join(" ")}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={phase.url}
                download={phase.fileName}
                className={primaryButton}
                data-pm-goal="file_download"
                data-pm-goal-tool={slug}
              >
                {phase.batch ? "Download ZIP" : "Download file"}
              </a>
              <button
                type="button"
                className={secondaryButton}
                onClick={startOver}
              >
                Start over
              </button>
            </div>
          </>
        )}

        {phase.name === "error" && (
          <>
            <p className="font-semibold text-over">{phase.message}</p>
            <p className="mt-1">{phase.hint}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {phase.file && (
                <button
                  type="button"
                  className={primaryButton}
                  onClick={() => start(phase.file as File)}
                >
                  Try again
                </button>
              )}
              <button
                type="button"
                className={phase.file ? secondaryButton : primaryButton}
                onClick={startOver}
              >
                {phase.file ? "Start over" : `Choose a different file`}
              </button>
            </div>
          </>
        )}
        </div>
      </div>

    </div>
  );
}
