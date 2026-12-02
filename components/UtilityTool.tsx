"use client";

import dynamic from "next/dynamic";
import type { WidgetName } from "@/lib/widgets";

// The no-upload tools. Each one is its own chunk, so a page loads only the
// tool it shows. They still render on the server, so nothing shifts.
const WIDGETS = {
  "word-counter": dynamic(() => import("./utilities/WordCounter")),
  "case-converter": dynamic(() => import("./utilities/CaseConverter")),
  "qr-code-generator": dynamic(() => import("./utilities/QrCodeGenerator")),
  "password-generator": dynamic(() => import("./utilities/PasswordGenerator")),
  "json-formatter": dynamic(() => import("./utilities/JsonFormatter")),
  "base64-encode-decode": dynamic(() => import("./utilities/Base64Tool")),
  "percentage-calculator": dynamic(() => import("./utilities/PercentageCalculator")),
  "csv-to-json": dynamic(() => import("./utilities/CsvToJson")),
  "json-to-csv": dynamic(() => import("./utilities/JsonToCsv")),
  "regex-tester": dynamic(() => import("./utilities/RegexTester")),
  "uuid-generator": dynamic(() => import("./utilities/UuidGenerator")),
  "hash-generator": dynamic(() => import("./utilities/HashGenerator")),
  "url-encode-decode": dynamic(() => import("./utilities/UrlEncoder")),
  "unix-timestamp-converter": dynamic(() => import("./utilities/UnixTimestamp")),
  "image-to-base64": dynamic(() => import("./utilities/ImageToBase64")),
} satisfies Record<WidgetName, unknown>;

export function UtilityTool({ widget }: { widget: WidgetName }) {
  const Widget = WIDGETS[widget];
  return <Widget />;
}
