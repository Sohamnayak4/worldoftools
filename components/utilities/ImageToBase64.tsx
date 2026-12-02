"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { MB, formatBytes } from "@/lib/format";
import { CopyButton, panelClass, primaryButton, secondaryButton } from "./parts";

const IMAGE_LIMIT = 10 * MB;

type CopyAs = "dataurl" | "base64" | "css" | "html";

type Loaded = {
  name: string;
  size: number;
  dataUrl: string;
};

function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function outputFor(copyAs: CopyAs, dataUrl: string): string {
  switch (copyAs) {
    case "dataurl":
      return dataUrl;
    case "base64":
      return dataUrl.slice(dataUrl.indexOf(",") + 1);
    case "css":
      return `background-image: url("${dataUrl}");`;
    case "html":
      return `<img src="${dataUrl}" alt="">`;
  }
}

export default function ImageToBase64() {
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [copyAs, setCopyAs] = useState<CopyAs>("dataurl");
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const copyId = useId();
  const outputId = useId();

  // Checks the file, then reads it on the device. Nothing is uploaded.
  const handleFile = useCallback(async (file: File) => {
    if (!file.type.startsWith("image/")) {
      setError("That file is not an image. Choose a PNG, JPG, WebP, GIF or SVG.");
      return;
    }
    if (file.size > IMAGE_LIMIT) {
      setError(
        `That image is ${formatBytes(file.size)}. This tool takes images up to 10 MB, since the Base64 text is a third larger.`,
      );
      return;
    }
    try {
      const dataUrl = await readAsDataUrl(file);
      setError("");
      setLoaded({ name: file.name, size: file.size, dataUrl });
    } catch {
      setError("Could not read that image. Choose it again, or try another image.");
    }
  }, []);

  // Paste an image anywhere on the page while no image is loaded.
  useEffect(() => {
    if (loaded) return;
    function onPaste(event: ClipboardEvent) {
      const item = Array.from(event.clipboardData?.items ?? []).find(
        (entry) => entry.kind === "file",
      );
      const file = item?.getAsFile();
      if (!file) return;
      event.preventDefault();
      void handleFile(file);
    }
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [loaded, handleFile]);

  function openPicker() {
    inputRef.current?.click();
  }

  const fileInput = (
    <input
      ref={inputRef}
      type="file"
      accept="image/*"
      hidden
      onChange={(event) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (file) void handleFile(file);
      }}
    />
  );

  const output = loaded ? outputFor(copyAs, loaded.dataUrl) : "";

  return (
    <div className={panelClass}>
      {loaded ? (
        <div className="flex flex-col items-start gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element -- a local data URL preview, not a page asset */}
          <img
            src={loaded.dataUrl}
            alt="Preview of your image"
            className="max-h-[180px] max-w-full object-contain"
          />
          <p className="text-sm text-muted">
            {loaded.name}, {formatBytes(loaded.size)}, Base64 length{" "}
            {(loaded.dataUrl.length - loaded.dataUrl.indexOf(",") - 1).toLocaleString("en-US")}{" "}
            characters
          </p>
          <div className="w-full">
            <label htmlFor={copyId} className="block text-sm text-muted">
              Copy as
            </label>
            <select
              id={copyId}
              value={copyAs}
              onChange={(event) => setCopyAs(event.target.value as CopyAs)}
              className="mt-1 w-full rounded-ctl border border-line bg-bg px-3 py-2 sm:w-72"
            >
              <option value="dataurl">Data URL</option>
              <option value="base64">Base64 only</option>
              <option value="css">CSS background</option>
              <option value="html">HTML img tag</option>
            </select>
          </div>
          <label htmlFor={outputId} className="sr-only">
            Output
          </label>
          <textarea
            id={outputId}
            value={output}
            readOnly
            spellCheck={false}
            className="min-h-[120px] w-full resize-y rounded-ctl border border-line bg-bg px-3 py-2 font-mono text-xs"
          />
          <div className="flex flex-wrap items-center gap-3">
            <CopyButton text={output} tool="image-to-base64" />
            <button type="button" className={secondaryButton} onClick={openPicker}>
              Choose another image
            </button>
          </div>
        </div>
      ) : (
        <div
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            const file = event.dataTransfer.files[0];
            if (file) void handleFile(file);
          }}
          className={`rounded-ctl border border-dashed bg-bg px-4 py-8 text-center ${
            dragging ? "border-accent-ink" : "border-line"
          }`}
        >
          <p>Drop an image here</p>
          <p className="my-2 text-sm text-muted">or</p>
          <button type="button" className={primaryButton} onClick={openPicker}>
            Choose image
          </button>
        </div>
      )}
      {fileInput}
      <p role="status" className="mt-3 min-h-5 text-sm text-over">
        {error}
      </p>
    </div>
  );
}
