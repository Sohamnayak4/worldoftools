"use client";

import Link from "next/link";
import { Upload } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { formatBytes } from "@/lib/format";
import { handOff } from "@/lib/handoff";
import { type DropTool, toolsForFiles } from "@/lib/navMatch";
import { useUi } from "@/lib/i18n/LocaleProvider";

function extensionOf(file: File): string {
  const dot = file.name.lastIndexOf(".");
  return dot > 0 ? file.name.slice(dot + 1).toUpperCase() : "";
}

// The homepage drop box. Drop, paste or choose any file to see the tools
// that work with it. The file stays in this tab and is handed to the tool
// you pick. Nothing is uploaded.
export function FileDrop({
  tools,
  icons,
}: {
  tools: DropTool[];
  icons: Record<string, ReactNode>;
}) {
  const ui = useUi();
  const [files, setFiles] = useState<File[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const matches = files.length > 0 ? toolsForFiles(tools, files) : [];

  function pick(list: File[]) {
    if (list.length > 0) setFiles(list);
  }

  // Paste a file anywhere on the page, or press Ctrl O or Cmd O.
  useEffect(() => {
    function onPaste(event: ClipboardEvent) {
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, [contenteditable=true]")) return;
      const pasted = [...(event.clipboardData?.files ?? [])];
      if (pasted.length === 0) return;
      event.preventDefault();
      setFiles(pasted);
    }
    function onKey(event: KeyboardEvent) {
      if (!(event.metaKey || event.ctrlKey) || event.shiftKey || event.altKey) return;
      if (event.key.toLowerCase() !== "o") return;
      event.preventDefault();
      inputRef.current?.click();
    }
    document.addEventListener("paste", onPaste);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("paste", onPaste);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const total = files.reduce((sum, file) => sum + file.size, 0);
  const label =
    files.length === 1
      ? `${files[0].name}, ${formatBytes(total)}`
      : ui.dropFiles(files.length, formatBytes(total));
  const kinds = [...new Set(files.map(extensionOf).filter(Boolean))].join(" and ");

  return (
    <div
      className="max-w-[640px]"
      onDragOver={(event) => {
        event.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(event) => {
        event.preventDefault();
        setDragOver(false);
        pick([...event.dataTransfer.files]);
      }}
    >
      <input
        ref={inputRef}
        type="file"
        multiple
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(event) => {
          pick([...(event.target.files ?? [])]);
          event.target.value = "";
        }}
      />
      <div
        className={`flex flex-wrap items-center gap-x-4 gap-y-3 rounded-ctl border border-dashed bg-surface px-4 py-3.5 ${
          dragOver ? "border-accent-ink" : "border-line"
        }`}
      >
        <Upload size={20} aria-hidden="true" className="shrink-0 text-accent-ink" />
        <p className="min-w-0 flex-1 basis-56">
          {ui.dropPrompt}
          <span className="block text-sm text-muted">{ui.dropStays}</span>
        </p>
        <button
          type="button"
          title={ui.shortcutOpen}
          onClick={() => inputRef.current?.click()}
          className="rounded-ctl border border-line px-4 py-2 hover:text-accent-ink"
        >
          {ui.chooseFile}
        </button>
      </div>

      <div role="status">
        {files.length > 0 && (
          <div className="mt-3">
            <div className="flex items-baseline gap-3">
              <p className="min-w-0 flex-1 truncate font-semibold tabular-nums">{label}</p>
              <button
                type="button"
                onClick={() => setFiles([])}
                className="shrink-0 text-sm text-muted hover:text-text"
              >
                {ui.clear}
              </button>
            </div>
            {matches.length > 0 ? (
              <>
                <p className="mt-1 text-sm text-muted">
                  {ui.dropToolsWork(matches.length, files.length)}
                </p>
                <ul className="mt-2 grid gap-x-6 border-t border-line sm:grid-cols-2">
                  {matches.map((tool) => (
                    <li key={tool.slug} className="border-b border-line">
                      <Link
                        href={`/${tool.slug}`}
                        onClick={() => handOff(tool.slug, files)}
                        className="flex items-center gap-2 py-2 no-underline hover:text-accent-ink"
                      >
                        <span className="shrink-0 text-muted">{icons[tool.slug]}</span>
                        <span className="truncate">{tool.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="mt-1 text-sm">
                {files.length > 1
                  ? ui.dropNoneTogether
                  : ui.dropNoneFor(kinds)}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
