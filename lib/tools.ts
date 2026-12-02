import { KB, MB } from "./format";
import { type LimitId, limits } from "./limits";
import { type PhotoSpecId, photoSpecs } from "./photoSpecs";

// The tool registry. This file is the single source of truth for every tool
// page. Adding a tool means adding one entry to `tools` below. The dynamic
// route in app/[slug]/page.tsx renders the page from it at build time.

export type Category = "video" | "audio" | "image" | "pdf" | "text" | "developer" | "utility";

// Engines live in lib/engines/. The video engine also handles audio.
// "none" is for small tools that need no worker, like the word counter.
export type Engine = "video" | "image" | "pdf" | "text" | "none";

export type CategoryComparison = {
  heading: string;
  columns: string[];
  rows: string[][];
};

export type CategoryInfo = {
  id: Category;
  // Short name for navigation.
  label: string;
  h1: string;
  title: string;
  metaDescription: string;
  // Two or three plain sentences shown above the tool list.
  intro: string;
  // Last meaningful update date, as YYYY-MM-DD.
  updatedAt?: string;
  comparison?: CategoryComparison;
  faqs?: Faq[];
};

export const SITE_UPDATED_AT = "2026-11-29";

// Each category has its own page at /<id>, built from this list.
export const CATEGORIES: CategoryInfo[] = [
  {
    id: "video",
    label: "Video",
    h1: "Video tools",
    title: "Video tools: compress, trim and convert in your browser",
    metaDescription:
      "Compress video to a size, trim it, convert MOV or WebM to MP4, remove the sound or make a GIF. Your browser does the work, so the video is not uploaded.",
    intro:
      "Compress, trim and convert videos on your own device. Your browser's built-in video encoder does the work, so the video is never uploaded. The presets for Discord, WhatsApp, email, Instagram, Telegram and Slack use each platform's published limit.",
    updatedAt: "2026-11-29",
    comparison: {
      heading: "Platform video upload limits",
      columns: ["Platform", "Limit", "Default target here", "Checked"],
      rows: [
        ["Discord (free)", limits.discordFree.display, "20 MB", limits.discordFree.checked],
        ["Discord (Nitro Basic)", limits.discordNitroBasic.display, "Type 50 MB", limits.discordNitroBasic.checked],
        ["WhatsApp (slow connection)", limits.whatsappVideoSlow.display, "64 MB", limits.whatsappVideoSlow.checked],
        ["WhatsApp (fast connection)", limits.whatsappVideoFast.display, "Type 100 MB", limits.whatsappVideoFast.checked],
        ["Gmail / Outlook / Yahoo", limits.gmail.display, "18 MB (with send overhead)", limits.gmail.checked],
        ["iCloud Mail", limits.icloudMail.display, "18 MB", limits.icloudMail.checked],
        ["Instagram Stories (API docs)", limits.instagramStories.display, "100 MB", limits.instagramStories.checked],
        ["Instagram Reels (API docs)", limits.instagramReels.display, "Type 300 MB", limits.instagramReels.checked],
        ["Slack", limits.slack.display, "1000 MB", limits.slack.checked],
        ["Telegram (free)", limits.telegram.display, "2000 MB", limits.telegram.checked],
      ],
    },
    faqs: [
      {
        q: "How do these video tools work without uploading my file?",
        a: "They use your browser's built-in WebCodecs encoder and read the file in a stream on your own device. Nothing is sent to a server.",
      },
      {
        q: "Which browsers support the video compressor and converter?",
        a: "Current versions of Chrome, Edge, Safari and Firefox support WebCodecs for H.264 MP4 output. Older browsers show a message instead of starting.",
      },
      {
        q: "When is a video copied without losing quality?",
        a: "Muting a video always copies the picture unchanged, MOV to MP4 copies H.264 video unchanged, and trimming copies the clip when your cut lands near a key frame.",
      },
    ],
  },
  {
    id: "audio",
    label: "Audio",
    h1: "Audio tools",
    title: "Audio tools: convert to MP3, compress and trim",
    metaDescription:
      "Convert WAV or M4A to MP3, make MP3 files smaller and trim audio in your browser. The sound file stays on your device.",
    intro:
      "Convert to MP3, make MP3 files smaller and cut audio to length. MP3, WAV and M4A files are trimmed without re-encoding, and MP3 files are made by the LAME encoder running in your browser.",
    updatedAt: "2026-11-29",
    comparison: {
      heading: "MP3 bitrate guide",
      columns: ["Bitrate", "Approx. size per minute", "Best use"],
      rows: [
        ["320 kbps", "2.4 MB", "Archiving WAV recordings with minimal loss"],
        ["192 kbps", "1.4 MB", "Default for music and general listening"],
        ["128 kbps", "1.0 MB", "Balanced compression for music"],
        ["96 kbps", "0.7 MB", "Half the size of 192 kbps; default for MP3 compression"],
        ["64 kbps", "0.5 MB", "Speech, voice memos and podcasts"],
      ],
    },
    faqs: [
      {
        q: "Which audio files can I trim without losing quality?",
        a: "MP3, WAV and M4A files are trimmed without re-encoding, so their sound quality stays identical. OGG and FLAC files are saved as MP3.",
      },
      {
        q: "What makes MP3 files smaller here?",
        a: "The LAME encoder runs inside a Web Worker in your browser and re-encodes the audio at a lower bitrate, such as 96 kbps or 64 kbps.",
      },
      {
        q: "Can I convert DRM-protected Apple Music files?",
        a: "No. Copy-protected M4A files cannot be decoded by a browser. Unprotected M4A files and iPhone voice memos work.",
      },
    ],
  },
  {
    id: "image",
    label: "Image",
    h1: "Image tools",
    title: "Image tools: compress, resize, crop and convert",
    metaDescription:
      "Compress images to 20, 50, 100 or 200 KB, resize, crop, and convert between JPG, PNG, WebP and HEIC. Photos are processed in your browser.",
    intro:
      "Compress images to a set size, resize and crop them, and convert between JPG, PNG, WebP, SVG and HEIC. There are also tools for passport and form photos, favicons, and removing the location and camera details from a photo.",
    updatedAt: "2026-11-29",
    comparison: {
      heading: "Image size targets and format guide",
      columns: ["Preset or format", "Typical target", "Transparency", "Common use"],
      rows: [
        ["20 KB JPG", "20 KB", "White background", "Scanned signatures and small icons"],
        ["50 KB JPG", "50 KB", "White background", "Online application form portraits"],
        ["100 KB JPG", "100 KB", "White background", "ID photos, profile pictures and document scans"],
        ["200 KB JPG", "200 KB", "White background", "Listings, blog images and email attachments"],
        ["PNG", "Lossless", "Kept", "Screenshots, logos and sharp text"],
        ["WebP", "Smaller than JPG/PNG", "Kept", "Fast website images (Chrome, Edge and Firefox)"],
      ],
    },
    faqs: [
      {
        q: "How do the target-size image tools stay under 20 KB or 50 KB?",
        a: "They lower JPEG quality first down to 60. If the file is still over your limit, they scale the pixel dimensions down and check again before download.",
      },
      {
        q: "Are transparent areas kept when converting images?",
        a: "PNG and WebP keep transparency. JPG and PDF pages do not support transparency, so see-through pixels are placed on a white background.",
      },
      {
        q: "Do iPhone HEIC photos work on Windows and Android browsers?",
        a: "Yes. Safari decodes HEIC directly, and other browsers load an in-browser HEIC decoder on your device without uploading the photo.",
      },
    ],
  },
  {
    id: "pdf",
    label: "PDF",
    h1: "PDF tools",
    title: "PDF tools: merge, split and convert to JPG",
    metaDescription:
      "Merge PDFs, split them into pages and turn pages into JPG pictures in your browser. Merging and splitting keep text selectable.",
    intro:
      "Join PDFs, split them into pages, and turn pages into JPG pictures. Merging and splitting copy pages as they are, so text stays selectable and nothing is redrawn.",
    updatedAt: "2026-11-29",
    comparison: {
      heading: "PDF tools compared",
      columns: ["Tool", "Input", "Output", "Text selectable"],
      rows: [
        ["Merge PDFs", "2 to 50 PDFs", "One merged.pdf", "Yes, pages copied as-is"],
        ["Split PDF", "1 PDF", "ZIP per page or 1 PDF of chosen pages", "Yes, pages copied as-is"],
        ["PDF to JPG", "1 PDF (up to 100 pages)", "JPG or ZIP at 72, 150 or 300 DPI", "No, rendered as images"],
        ["Image to PDF", "1 to 50 images", "One PDF (image size, A4 or Letter)", "No, embedded as JPG"],
      ],
    },
    faqs: [
      {
        q: "Does merging or splitting a PDF change its text or layout?",
        a: "No. Merging and splitting copy each PDF page as-is rather than redrawing it, so fonts, vector graphics and selectable text stay intact.",
      },
      {
        q: "Can I use password-protected PDFs?",
        a: "No. Encrypted PDFs must be unlocked in a PDF viewer before merging, splitting or converting pages to JPG.",
      },
      {
        q: "Which DPI should I pick for PDF to JPG?",
        a: "Use 72 DPI for small web previews, 150 DPI for clear reading on screen, and 300 DPI when you plan to print the pages.",
      },
    ],
  },
  {
    id: "text",
    label: "Text",
    h1: "Text tools",
    title: "Text tools: word counter and case converter",
    metaDescription:
      "Count words, characters and reading time, or change text to sentence case, title case, camelCase and more. Nothing you type is sent anywhere.",
    intro:
      "Count words and characters, and change the case of text. What you type stays in your browser and is gone when you close the page.",
    updatedAt: "2026-11-29",
    comparison: {
      heading: "Text tools overview",
      columns: ["Tool", "Main output", "Key detail"],
      rows: [
        ["Word counter", "Words, characters, sentences, paragraphs", "Reading time at 200 wpm and speaking time at 130 wpm"],
        ["Case converter", "Sentence, lower, UPPER, Title, camel, snake, kebab", "Drops punctuation for code and filename styles"],
      ],
    },
    faqs: [
      {
        q: "Does the word counter handle emoji and non-English scripts?",
        a: "Yes. Characters are counted by user-visible symbols so emoji count as one character, and words use the browser's Intl.Segmenter rules.",
      },
      {
        q: "Is any pasted text stored or logged?",
        a: "No. Everything runs synchronously in memory in your browser tab and disappears as soon as you close or reload the page.",
      },
      {
        q: "How does Title Case handle short words?",
        a: "Small words such as a, an, and, of and the stay lowercase unless they appear as the first or last word.",
      },
    ],
  },
  {
    id: "developer",
    label: "Developer",
    h1: "Developer tools",
    title: "Developer tools: JSON, CSV, regex, hashes and UUIDs",
    metaDescription:
      "Format JSON, convert CSV, test regex, make hashes and UUIDs, encode URLs and Base64, and convert Unix time. Everything runs in your browser.",
    intro:
      "Small tools for working with data and code: JSON and CSV, regular expressions, hashes, UUIDs, URL and Base64 encoding, and Unix timestamps. What you paste stays in your browser.",
    updatedAt: "2026-12-02",
    comparison: {
      heading: "Developer tools overview",
      columns: ["Tool", "What it does", "Key detail"],
      rows: [
        ["JSON formatter", "Indent, minify or sort keys", "Shows the line and column of errors"],
        ["CSV to JSON", "Rows become objects", "RFC 4180 quoting, separator detected"],
        ["JSON to CSV", "Objects become rows", "UTF-8 mark so Excel shows accents"],
        ["Regex tester", "Live matches and groups", "JavaScript syntax, runaway patterns stopped"],
        ["Hash generator", "MD5 and SHA of text or files", "Files up to 200 MB"],
        ["UUID generator", "Version 4 or 7", "Secure random generator"],
        ["URL encode and decode", "Percent encoding", "Part of a URL or a whole URL"],
        ["Base64 encode and decode", "Text to Base64 and back", "Standard or URL-safe"],
        ["Image to Base64", "Data URL, CSS or img tag", "Images up to 10 MB"],
        ["Unix timestamp converter", "Epoch to date and back", "Seconds or milliseconds detected"],
      ],
    },
    faqs: [
      {
        q: "Is the data I paste sent to a server?",
        a: "No. These tools run in your browser tab. Nothing you paste or choose is uploaded, logged or stored.",
      },
      {
        q: "Do these tools work offline?",
        a: "Yes, once you have opened them. The site keeps its own pages on your device so tools you have used open without a connection.",
      },
      {
        q: "Which regex syntax does the tester use?",
        a: "JavaScript, through your browser's own engine.",
      },
    ],
  },
  {
    id: "utility",
    label: "Utility",
    h1: "Utility tools",
    title: "Utility tools: QR codes, passwords and percentages",
    metaDescription:
      "Make QR codes and strong passwords, and work out percentages. Each tool runs in your browser as you type, and nothing is sent anywhere.",
    intro:
      "Make QR codes and passwords, and work out percentages. These tools need no file and give answers as you type.",
    updatedAt: "2026-12-02",
    comparison: {
      heading: "Utility tools overview",
      columns: ["Tool", "Output formats or options", "Runs in browser"],
      rows: [
        ["QR code generator", "Static PNG (256 to 1024 px) or SVG", "Yes, static codes that never expire"],
        ["Password generator", "8 to 128 chars with entropy in bits", "Uses crypto.getRandomValues"],
        ["Percentage calculator", "Percent of, share, percentage change", "Shows formula under every answer"],
      ],
    },
    faqs: [
      {
        q: "Do QR codes created here expire or track scans?",
        a: "No. The link or text is encoded directly into the QR pattern, so scans go straight to your destination without passing through this site.",
      },
      {
        q: "How random are the generated passwords?",
        a: "Passwords are generated with window.crypto.getRandomValues in your browser and are never stored or transmitted.",
      },
    ],
  },
];

// What the tool does and with which fixed settings. Variant pages (for
// example 50 KB and 100 KB) differ here, not only in their titles.
export type Preset =
  | {
      kind: "target-size";
      // The size the output must fit under.
      targetBytes: number;
      // True when the visitor can type their own target.
      userCanSetTarget: boolean;
      // Key into lib/limits.ts when the target comes from a platform limit.
      limitId?: LimitId;
      outputFormat?: string;
    }
  // `from` is set when the source is not ordinary video or audio.
  | {
      kind: "convert";
      outputFormat: "mp4" | "mp3" | "gif" | "jpg" | "png" | "webp";
      from?: "gif";
    }
  // `media` says what is being cut. Video is the default.
  | { kind: "trim"; media?: "audio" }
  | { kind: "compress-gif" }
  | { kind: "mute" }
  // Turns the picture a quarter or half turn.
  | { kind: "rotate" }
  | {
      kind: "resize";
      // Fixed output size for form and passport presets. Empty means free.
      width?: number;
      height?: number;
      unit?: "px" | "mm" | "in";
      targetBytes?: number;
    }
  // `specs` is set when the output must match an official photo spec.
  | { kind: "crop"; specs?: "passport" | "form" }
  | {
      kind: "pdf";
      operation:
        | "merge"
        | "split"
        | "to-jpg"
        | "to-png"
        | "from-images"
        | "rotate"
        | "delete"
        | "compress";
    }
  | { kind: "favicon" }
  | { kind: "strip-metadata" }
  // Input-and-output tools with no file upload. `widget` picks the component.
  | { kind: "utility"; widget: string };

export type Fact = {
  label: string;
  value: string;
  // Official page the value was checked against, for platform limits.
  sourceUrl?: string;
};

export type Faq = { q: string; a: string };

// What files the tool takes. Tools with no upload leave this out.
export type FileInput = {
  // Value for the file picker's `accept` attribute.
  accept: string;
  // A file passes if its type starts with one of these, or its name ends
  // with one of the extensions. Some phones report no type at all.
  mimePrefixes: string[];
  extensions: string[];
  // Used in copy: "Choose video", "That file is not a video".
  noun: string;
  // The word that goes before the noun: "a video", "an MP3".
  article: "a" | "an";
  // Examples for the error message: "MP4 or MOV".
  examples: string;
  // Largest file the tool takes. Explained in plain words in the UI.
  maxBytes: number;
  // Lower cap for phones, when the tool needs one.
  maxBytesPhone?: number;
  // Set for formats a worker cannot open, such as SVG. The page decodes
  // SVG files and hands the picture to the engine.
  decodeOnPage?: boolean;
  // Width to draw an SVG at when the tool has no width option.
  decodeWidth?: number;
  // True when the tool takes several files at once, in order.
  multiple?: boolean;
  // Fewest files the tool needs, when it takes several.
  minFiles?: number;
  // Most files the tool takes at once, when it takes several.
  maxFiles?: number;
  // A clearer message for one specific wrong file type that people often
  // pick by mistake. Checked before the general wrong-type message.
  commonMistake?: { mimePrefix: string; message: string; hint: string };
};

// A choice the visitor makes before starting. A dropdown by default, or a
// text field with `type: "text"`.
export type ToolOption = {
  id: string;
  label: string;
  type?: "select" | "text";
  // For dropdowns.
  choices?: { value: string; label: string }[];
  defaultValue: string;
  // For text fields.
  placeholder?: string;
  hint?: string;
  // Only shown while another option has this value.
  showWhen?: { id: string; value: string };
};

export type Tool = {
  slug: string;
  category: Category;
  engine: Engine;
  preset: Preset;
  input?: FileInput;
  // Dropdowns shown after a file is picked. Values go to the engine.
  options?: ToolOption[];
  // Set when the visitor picks a start and end time with a preview player.
  range?: { media: "video" | "audio" };
  // Set when the visitor types an output width and height.
  sizePicker?: boolean;
  // Set when the visitor drags a crop box over a preview.
  cropPicker?: boolean;
  // Set when each picked file is processed on its own with the same
  // settings, and the results come back together in one ZIP.
  batch?: boolean;
  // The main button says what happens: "Compress video".
  actionLabel: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  title: string;
  h1: string;
  // One short line shown under the tool's name in lists. Adds a detail the
  // name does not say. 56 characters or fewer.
  blurb: string;
  metaDescription: string;
  // One or two plain sentences. Server-rendered, written to be quoted.
  shortAnswer: string;
  // 3 to 5 short steps.
  howItWorks: string[];
  facts: Fact[];
  faqs: Faq[];
  // Slugs of related tools. Slugs not in the registry yet are skipped.
  relatedSlugs: string[];
  // Last meaningful update date, as YYYY-MM-DD.
  updatedAt?: string;
};

// A facts row for a platform limit, with its official source link.
function limitFact(id: LimitId): Fact {
  const limit = limits[id];
  const note = "note" in limit ? ` ${limit.note}` : "";
  return {
    label: `${limit.platform}: ${limit.appliesTo.charAt(0).toLowerCase()}${limit.appliesTo.slice(1)}`,
    value: `${limit.display}.${note} Checked ${limit.checked}`,
    sourceUrl: limit.sourceUrl,
  };
}

// A facts row for an official photo spec, with its source link.
function specFact(id: PhotoSpecId): Fact {
  const spec = photoSpecs[id];
  const note = "note" in spec ? ` ${spec.note}` : "";
  return {
    label: spec.label,
    value: `${spec.requirement}. This tool makes ${spec.outWidth} by ${spec.outHeight} pixels.${note} Checked ${spec.checked}`,
    sourceUrl: spec.sourceUrl,
  };
}

// Shared by every tool that takes any video file. AVI is not listed: the
// video engine cannot read it and says so if one is picked.
const VIDEO_INPUT: FileInput = {
  accept: "video/*",
  mimePrefixes: ["video/"],
  extensions: [".mp4", ".mov", ".m4v", ".webm", ".mkv"],
  noun: "video",
  article: "a",
  examples: "MP4 or MOV",
  // The file is read in a stream, so the cap is about time, not memory.
  maxBytes: 2000 * MB,
  maxBytesPhone: 1000 * MB,
};

const AUDIO_CAPS = { maxBytes: 2000 * MB, maxBytesPhone: 1000 * MB };

// Any sound file.
const AUDIO_INPUT: FileInput = {
  accept: "audio/*",
  mimePrefixes: ["audio/"],
  extensions: [".mp3", ".wav", ".m4a", ".aac", ".ogg", ".flac"],
  noun: "audio file",
  article: "an",
  examples: "MP3, WAV or M4A",
  ...AUDIO_CAPS,
};

const MP3_INPUT: FileInput = {
  accept: "audio/mpeg,.mp3",
  mimePrefixes: ["audio/mpeg", "audio/mp3"],
  extensions: [".mp3"],
  noun: "MP3",
  article: "an",
  examples: "a .mp3 song or recording",
  ...AUDIO_CAPS,
};

const WAV_INPUT: FileInput = {
  accept: "audio/wav,audio/x-wav,.wav",
  mimePrefixes: ["audio/wav", "audio/x-wav", "audio/wave"],
  extensions: [".wav"],
  noun: "WAV file",
  article: "a",
  examples: "a .wav recording",
  ...AUDIO_CAPS,
};

const M4A_INPUT: FileInput = {
  accept: "audio/mp4,audio/x-m4a,.m4a",
  mimePrefixes: ["audio/mp4", "audio/x-m4a", "audio/m4a"],
  extensions: [".m4a"],
  noun: "M4A file",
  article: "an",
  examples: "a .m4a voice memo",
  ...AUDIO_CAPS,
};

const MKV_INPUT: FileInput = {
  accept: "video/x-matroska,.mkv",
  mimePrefixes: ["video/x-matroska", "video/matroska"],
  extensions: [".mkv"],
  noun: "MKV video",
  article: "an",
  examples: "a .mkv film or recording",
  maxBytes: 2000 * MB,
  maxBytesPhone: 1000 * MB,
};

const FLAC_INPUT: FileInput = {
  accept: "audio/flac,audio/x-flac,.flac",
  mimePrefixes: ["audio/flac", "audio/x-flac"],
  extensions: [".flac"],
  noun: "FLAC file",
  article: "a",
  examples: "a .flac album track",
  ...AUDIO_CAPS,
};

const OGG_INPUT: FileInput = {
  accept: "audio/ogg,audio/opus,.ogg,.oga,.opus",
  mimePrefixes: ["audio/ogg", "audio/opus", "application/ogg"],
  extensions: [".ogg", ".oga", ".opus"],
  noun: "OGG file",
  article: "an",
  examples: "a .ogg or .opus file",
  ...AUDIO_CAPS,
};

const AAC_INPUT: FileInput = {
  accept: "audio/aac,audio/x-aac,.aac",
  mimePrefixes: ["audio/aac", "audio/x-aac", "audio/aacp"],
  extensions: [".aac"],
  noun: "AAC file",
  article: "an",
  examples: "a .aac recording",
  ...AUDIO_CAPS,
};

// GIFs are decoded frame by frame in memory, so the cap is much lower.
const GIF_INPUT: FileInput = {
  accept: "image/gif,.gif",
  mimePrefixes: ["image/gif"],
  extensions: [".gif"],
  noun: "GIF",
  article: "a",
  examples: "an animated .gif",
  maxBytes: 100 * MB,
  maxBytesPhone: 50 * MB,
};

function mp3Quality(defaultValue: string): ToolOption {
  return {
    id: "bitrate",
    label: "MP3 quality",
    choices: [
      { value: "320", label: "320 kbps, best" },
      { value: "192", label: "192 kbps, high" },
      { value: "128", label: "128 kbps, standard" },
      { value: "96", label: "96 kbps, small" },
      { value: "64", label: "64 kbps, smallest" },
    ],
    defaultValue,
  };
}

const GIF_WIDTH: ToolOption = {
  id: "width",
  label: "GIF width",
  choices: [
    { value: "320", label: "320 pixels, small" },
    { value: "480", label: "480 pixels, medium" },
    { value: "640", label: "640 pixels, large" },
  ],
  defaultValue: "480",
};

// GIF timing works in hundredths of a second, so only these rates are exact.
const GIF_FPS: ToolOption = {
  id: "fps",
  label: "Frames per second",
  choices: [
    { value: "10", label: "10, smaller file" },
    { value: "12.5", label: "12.5, balanced" },
    { value: "20", label: "20, smoother" },
    { value: "25", label: "25, smoothest" },
  ],
  defaultValue: "12.5",
};

const GIF_LEVEL: ToolOption = {
  id: "level",
  label: "Compression",
  choices: [
    { value: "light", label: "Light: same size, fewer colors" },
    { value: "medium", label: "Medium: three quarters the width" },
    { value: "strong", label: "Strong: half the width, half the frames" },
  ],
  defaultValue: "medium",
};

// Pictures are unpacked fully in memory, so the cap is lower than video.
const IMAGE_CAPS = { maxBytes: 50 * MB, maxBytesPhone: 30 * MB };

// Any picture a browser can open.
const IMAGE_INPUT: FileInput = {
  accept: "image/*",
  mimePrefixes: ["image/"],
  extensions: [
    ".jpg",
    ".jpeg",
    ".png",
    ".webp",
    ".gif",
    ".bmp",
    ".avif",
    ".heic",
    ".heif",
  ],
  noun: "image",
  article: "an",
  examples: "a JPG or PNG photo",
  ...IMAGE_CAPS,
};

// Many pictures at once, for batch tools. Each one is processed on its own,
// so the cap per image stays the same.
const BATCH_IMAGES_INPUT: FileInput = {
  ...IMAGE_INPUT,
  multiple: true,
  maxFiles: 50,
  examples: "JPG or PNG photos",
};

const AVIF_INPUT: FileInput = {
  accept: "image/avif,.avif",
  mimePrefixes: ["image/avif"],
  extensions: [".avif"],
  noun: "AVIF image",
  article: "an",
  examples: "a .avif image saved from a website",
  ...IMAGE_CAPS,
};

const PNG_INPUT: FileInput = {
  accept: "image/png,.png",
  mimePrefixes: ["image/png"],
  extensions: [".png"],
  noun: "PNG image",
  article: "a",
  examples: "a .png screenshot",
  ...IMAGE_CAPS,
};

const JPG_INPUT: FileInput = {
  accept: "image/jpeg,.jpg,.jpeg",
  mimePrefixes: ["image/jpeg"],
  extensions: [".jpg", ".jpeg"],
  noun: "JPG image",
  article: "a",
  examples: "a .jpg photo",
  ...IMAGE_CAPS,
};

const WEBP_INPUT: FileInput = {
  accept: "image/webp,.webp",
  mimePrefixes: ["image/webp"],
  extensions: [".webp"],
  noun: "WebP image",
  article: "a",
  examples: "a .webp saved from a website",
  ...IMAGE_CAPS,
};

// A worker cannot open SVG, so the page decodes it first.
const SVG_INPUT: FileInput = {
  accept: "image/svg+xml,.svg",
  mimePrefixes: ["image/svg"],
  extensions: [".svg"],
  noun: "SVG file",
  article: "an",
  examples: "a .svg logo or icon",
  maxBytes: 20 * MB,
  decodeOnPage: true,
};

const HEIC_INPUT: FileInput = {
  accept: "image/heic,image/heif,.heic,.heif",
  mimePrefixes: ["image/heic", "image/heif"],
  extensions: [".heic", ".heif"],
  noun: "HEIC photo",
  article: "a",
  examples: "a .heic photo from an iPhone",
  commonMistake: {
    mimePrefix: "image/jpeg",
    message: "That photo is already a JPG, so there is nothing to convert.",
    hint: "An iPhone usually hands websites a JPG copy when you pick from the photo library. To convert an original HEIC file, pick it from the Files app, or open this page on a computer.",
  },
  ...IMAGE_CAPS,
};

// Several pictures at once, in the order they should appear.
const IMAGES_INPUT: FileInput = {
  ...IMAGE_INPUT,
  multiple: true,
};

// A logo or picture to turn into site icons. SVG is drawn on the page.
const FAVICON_INPUT: FileInput = {
  ...IMAGE_INPUT,
  accept: "image/*,.svg",
  extensions: [...IMAGE_INPUT.extensions, ".svg"],
  examples: "a square PNG or SVG logo",
  decodeOnPage: true,
  decodeWidth: 512,
};

const PDF_PAGE: ToolOption = {
  id: "page",
  label: "Page size",
  choices: [
    { value: "fit", label: "Same shape as each image" },
    { value: "a4", label: "A4" },
    { value: "letter", label: "US Letter" },
  ],
  defaultValue: "fit",
};

const IMAGE_QUALITY: ToolOption = {
  id: "quality",
  label: "Quality",
  choices: [
    { value: "92", label: "High, larger file" },
    { value: "80", label: "Balanced" },
    { value: "60", label: "Lower, smaller file" },
  ],
  defaultValue: "92",
};

const SVG_WIDTH: ToolOption = {
  id: "width",
  label: "PNG width",
  choices: [
    { value: "0", label: "The size set in the SVG" },
    { value: "512", label: "512 pixels" },
    { value: "1024", label: "1024 pixels" },
    { value: "2048", label: "2048 pixels" },
    { value: "4096", label: "4096 pixels" },
  ],
  defaultValue: "1024",
};

const IMAGE_MAX_SIZE: Fact = {
  label: "Max file size",
  value: "50 MB on a computer, 30 MB on a phone",
};

const IMAGE_BROWSERS: Fact = {
  label: "Browsers",
  value: "Chrome and Edge 69 or later, Firefox 105 or later, Safari 16.4 or later",
};

// PDFs are read fully into memory, so the cap is per file.
const PDF_INPUT: FileInput = {
  accept: "application/pdf,.pdf",
  mimePrefixes: ["application/pdf"],
  extensions: [".pdf"],
  noun: "PDF",
  article: "a",
  examples: "a .pdf document",
  maxBytes: 200 * MB,
  maxBytesPhone: 100 * MB,
};

// Several PDFs at once, in the order they should be joined.
const PDFS_INPUT: FileInput = { ...PDF_INPUT, multiple: true, minFiles: 2 };

const SPLIT_MODE: ToolOption = {
  id: "mode",
  label: "How to split",
  choices: [
    { value: "each", label: "Every page as its own PDF" },
    { value: "pick", label: "Only the pages I type, in one PDF" },
  ],
  defaultValue: "each",
};

const SPLIT_PAGES: ToolOption = {
  id: "pages",
  label: "Pages to keep",
  type: "text",
  defaultValue: "",
  placeholder: "1-3, 5, 8-10",
  hint: "Use commas between pages and a dash for a run of pages.",
  showWhen: { id: "mode", value: "pick" },
};

const PDF_DPI: ToolOption = {
  id: "dpi",
  label: "Resolution",
  choices: [
    { value: "72", label: "72 DPI, small file" },
    { value: "150", label: "150 DPI, sharp on screen" },
    { value: "300", label: "300 DPI, for printing" },
  ],
  defaultValue: "150",
};

const PDF_JPG_PAGES: ToolOption = {
  id: "pages",
  label: "Pages",
  type: "text",
  defaultValue: "",
  placeholder: "All pages",
  hint: "Leave empty for all pages, or type pages like 1-3, 5.",
};

const PDF_MAX_SIZE: Fact = {
  label: "Max file size",
  value: "200 MB per file on a computer, 100 MB per file on a phone",
};

const PDF_BROWSERS: Fact = {
  label: "Browsers",
  value: "Current versions of Chrome, Edge, Firefox and Safari",
};

const TEXT_PRIVACY: Fact = {
  label: "Where it runs",
  value: "In your browser. What you type is not sent anywhere or saved",
};

const AUDIO_BROWSERS: Fact = {
  label: "Browsers",
  value:
    "Chrome and Edge 94 or later, Firefox 130 or later, Safari 26 or later",
};

const VIDEO_BROWSERS: Fact = {
  label: "Browsers",
  value:
    "Chrome and Edge 94 or later, Safari 16.4 or later, Firefox 130 or later on a computer",
};

const VIDEO_MAX_SIZE: Fact = {
  label: "Max file size",
  value: "2 GB on a computer, 1 GB on a phone",
};

const RUNS_LOCALLY: Fact = {
  label: "Where it runs",
  value: "In your browser, on your device. Nothing is uploaded",
};

export const tools: Tool[] = [
  {
    slug: "compress-video-to-size",
    category: "video",
    engine: "video",
    preset: {
      kind: "target-size",
      targetBytes: 10 * MB,
      userCanSetTarget: true,
    },
    input: VIDEO_INPUT,
    actionLabel: "Compress video",
    primaryKeyword: "compress video to size",
    secondaryKeywords: [
      "compress video to specific size",
      "compress video to 10mb",
      "reduce video file size",
      "video size reducer",
      "make video smaller",
    ],
    title: "Compress video to size, free and private",
    h1: "Compress video to size",
    blurb: "Type any target in MB, bitrate is set to fit it",
    metaDescription:
      "Compress a video to a specific size in MB. Pick the target, and the tool fits the file under it in your browser. No upload, no account.",
    shortAnswer:
      "To compress video to specific size in MB, pick the file, type the target you need, and press Compress video. This browser video size reducer sets the bitrate from your target and the clip length, then checks that the result fits.",
    howItWorks: [
      "Pick a video from your phone or computer. It stays on your device.",
      "Type the target size in MB, such as to compress video to 10MB, which is the default.",
      "The tool divides the target size by the video length to get a bitrate, and leaves a small safety margin.",
      "If that bitrate is too low to look good, it also lowers the resolution to reduce video file size cleanly.",
      "It checks the result so you can make video smaller without overshooting. If the file is over the target, it tries again lower before you download it.",
    ],
    facts: [
      { label: "Where it runs", value: "In your browser, on your device" },
      { label: "Upload", value: "None. The video is never sent to a server" },
      { label: "Default target", value: "10 MB. You can type any size" },
      { label: "Account", value: "Not needed" },
      {
        label: "Input formats",
        value:
          "MP4, MOV, WebM and MKV, when your browser can decode the video inside",
      },
      { label: "Output format", value: "MP4 with H.264 video and AAC sound" },
      VIDEO_MAX_SIZE,
      VIDEO_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I compress a video to a specific size?",
        a: "Pick the video, type the size you need in MB, and press Compress video. The tool works out the bitrate that fits your target and checks the final file size before you download it.",
      },
      {
        q: "Does compressing a video to a smaller size reduce quality?",
        a: "Yes. A smaller file has fewer bits for each second of video, so some detail is lost. Short clips keep more quality than long ones at the same target size. For long videos and small targets the tool lowers the resolution so the picture stays clean.",
      },
      {
        q: "Is my video uploaded to a server?",
        a: "No. The video is read and compressed by your own browser. Nothing is sent anywhere, so it also works for private videos.",
      },
      {
        q: "Why is the result a little smaller than my target?",
        a: "The tool aims slightly under your target on purpose. Video encoders do not hit an exact size, so the margin makes sure the file fits the limit.",
      },
    ],
    relatedSlugs: [
      "compress-video-for-discord",
      "compress-video-for-whatsapp",
      "compress-video-for-email",
      "trim-video",
    ],
  },
  {
    slug: "trim-video",
    category: "video",
    engine: "video",
    preset: { kind: "trim" },
    input: VIDEO_INPUT,
    range: { media: "video" },
    actionLabel: "Trim video",
    primaryKeyword: "trim video online",
    secondaryKeywords: [
      "cut video online",
      "video trimmer",
      "shorten a video",
      "cut the start and end of a video",
    ],
    title: "Trim video online, free and with no upload",
    h1: "Trim video online",
    blurb: "Set start and end times, then cut the clip",
    metaDescription:
      "Trim a video online without uploading it. Pick the start and end, and the video trimmer cuts the clip in your browser. No watermark, no account.",
    shortAnswer:
      "To trim a video online, pick the file, set the start and end times, and press Trim video. You can cut the start and end of a video directly in your browser, so nothing is uploaded.",
    howItWorks: [
      "Choose a video from your phone or computer. It stays on your device.",
      "Play the preview and pause where the clip should begin, then press Set start to player time. Do the same for the end to cut video online cleanly.",
      "You can also type the times, like 0:05 and 0:20, to shorten a video to an exact length.",
      "Press Trim video. When the cut lands within half a second of a clean cutting point, the video trimmer copies the clip with no quality loss. Otherwise it re-encodes the clip for an exact cut.",
      "Download the shorter video as an MP4.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Output format", value: "MP4" },
      {
        label: "Quality",
        value:
          "Copied with no loss when the cut is within 0.5 seconds of a key frame. Re-encoded for an exact cut otherwise",
      },
      {
        label: "Time format",
        value: "Minutes and seconds, like 1:23 or 1:23.5. Plain seconds work too",
      },
      { label: "Watermark", value: "None" },
      VIDEO_MAX_SIZE,
      VIDEO_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I trim a video online without uploading it?",
        a: "Pick the video on this page, set the start and end, and press Trim video. The cutting is done by your own browser, so the file never leaves your phone or computer.",
      },
      {
        q: "Does trimming a video reduce its quality?",
        a: "Often not at all. Video can be cut cleanly only at certain frames, called key frames. When your cut is within half a second of one, the clip is copied bit for bit. When it is not, the clip is re-encoded so the cut is exact, and a small amount of quality is lost.",
      },
      {
        q: "Can I cut out the middle of a video?",
        a: "Not in one go. This tool keeps one part, from the start time to the end time. To remove a middle section, trim the video twice to make the two parts you want to keep.",
      },
      {
        q: "Will the trimmed video have a watermark?",
        a: "No. Nothing is added to your video.",
      },
    ],
    relatedSlugs: [
      "compress-video-to-size",
      "mute-video",
      "video-to-gif",
      "trim-audio",
    ],
  },
  {
    slug: "mov-to-mp4",
    category: "video",
    engine: "video",
    preset: { kind: "convert", outputFormat: "mp4" },
    input: {
      accept: "video/quicktime,.mov",
      mimePrefixes: ["video/quicktime"],
      extensions: [".mov", ".qt"],
      noun: "MOV video",
      article: "a",
      examples: "a .mov from an iPhone or a Mac",
      maxBytes: 2000 * MB,
      maxBytesPhone: 1000 * MB,
    },
    actionLabel: "Convert to MP4",
    primaryKeyword: "mov to mp4",
    secondaryKeywords: [
      "convert mov to mp4",
      "iphone video to mp4",
      "quicktime to mp4",
      "mov converter",
    ],
    title: "MOV to MP4 converter, free and with no upload",
    h1: "Convert MOV to MP4",
    blurb: "iPhone and QuickTime clips, copied if already H.264",
    metaDescription:
      "Convert MOV to MP4 in your browser. iPhone and QuickTime videos become MP4 files that play everywhere. No upload, no watermark, no account.",
    shortAnswer:
      "To convert MOV to MP4, pick the MOV file and press Convert to MP4. This browser MOV converter turns an iPhone video to MP4 or QuickTime to MP4, copying H.264 video with no quality loss in seconds.",
    howItWorks: [
      "To convert MOV to MP4, pick a MOV file, such as an iPhone video or a QuickTime recording.",
      "The tool reads what is inside. MOV and MP4 are both containers, and they can hold the same kind of video.",
      "If the video is H.264, it is moved into an MP4 as it is. Nothing is re-encoded.",
      "If the video is HEVC, which newer iPhones record, it is converted to H.264 so the MP4 plays on Windows, Android and older devices.",
      "Download the MP4.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Input format", value: "MOV, also called QuickTime" },
      { label: "Output format", value: "MP4 with H.264 video and AAC sound" },
      {
        label: "H.264 video",
        value: "Copied with no quality loss and no re-encoding",
      },
      {
        label: "HEVC video",
        value: "Converted to H.264. Your browser must be able to decode HEVC",
      },
      VIDEO_MAX_SIZE,
      VIDEO_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I convert MOV to MP4 for free?",
        a: "Pick the MOV file on this page and press Convert to MP4. It is free, there is no watermark, and the file is converted in your browser without being uploaded.",
      },
      {
        q: "Does converting MOV to MP4 lose quality?",
        a: "Not when the video inside is H.264. In that case the video and sound are copied into the MP4 unchanged. HEVC video is re-encoded to H.264, which loses a small amount of quality but plays on far more devices.",
      },
      {
        q: "Why does my iPhone video not play on Windows?",
        a: "Newer iPhones record in HEVC inside a MOV file. Many Windows apps and older phones cannot play HEVC. Converting to an MP4 with H.264 video fixes that.",
      },
      {
        q: "What is the difference between MOV and MP4?",
        a: "Both are containers that hold video and sound. MOV is Apple's format and MP4 is the international standard based on it. MP4 is accepted by more websites, apps and devices.",
      },
    ],
    relatedSlugs: [
      "webm-to-mp4",
      "compress-video-to-size",
      "mp4-to-mp3",
      "trim-video",
    ],
  },
  {
    slug: "webm-to-mp4",
    category: "video",
    engine: "video",
    preset: { kind: "convert", outputFormat: "mp4" },
    input: {
      accept: "video/webm,.webm",
      mimePrefixes: ["video/webm"],
      extensions: [".webm"],
      noun: "WebM video",
      article: "a",
      examples: "a .webm screen recording",
      maxBytes: 2000 * MB,
      maxBytesPhone: 1000 * MB,
    },
    actionLabel: "Convert to MP4",
    primaryKeyword: "webm to mp4",
    secondaryKeywords: [
      "convert webm to mp4",
      "webm converter",
      "screen recording to mp4",
      "play webm on iphone",
    ],
    title: "WebM to MP4 converter, free and with no upload",
    h1: "Convert WebM to MP4",
    blurb: "Screen recordings, re-encoded to H.264 and AAC sound",
    metaDescription:
      "Convert WebM to MP4 in your browser. Screen recordings and downloaded WebM videos become MP4 files that play on any phone. No upload, no account.",
    shortAnswer:
      "To convert WebM to MP4, pick the WebM file and press Convert to MP4. This WebM converter turns a screen recording to MP4 with H.264 video and AAC sound so you can play WebM on iPhone, TVs and video editors.",
    howItWorks: [
      "To convert WebM to MP4, pick a WebM file, such as a browser screen recording.",
      "The tool decodes the VP8, VP9 or AV1 video inside it.",
      "It re-encodes the video to H.264 and the sound to AAC. This is a real conversion, so it takes longer than a simple copy.",
      "The bitrate is set a little above the original so the picture looks the same.",
      "Download the MP4.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Input format", value: "WebM with VP8, VP9 or AV1 video" },
      { label: "Output format", value: "MP4 with H.264 video and AAC sound" },
      {
        label: "Re-encoding",
        value:
          "Always. WebM and MP4 use different video and sound formats, so a plain copy is not possible",
      },
      {
        label: "File size",
        value: "Usually a little larger than the WebM, to keep the same look",
      },
      VIDEO_MAX_SIZE,
      VIDEO_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I convert WebM to MP4?",
        a: "Pick the WebM file on this page and press Convert to MP4. Your browser re-encodes it to H.264 video and AAC sound, and you download the MP4 when it is done.",
      },
      {
        q: "Why will my WebM file not play on my iPhone or TV?",
        a: "WebM uses the VP8, VP9 or AV1 video formats, which many phones, TVs and video editors do not support. MP4 with H.264 plays almost everywhere.",
      },
      {
        q: "Does converting WebM to MP4 lose quality?",
        a: "A little, because the video has to be re-encoded. The tool uses a slightly higher bitrate than the original to keep the difference hard to see.",
      },
      {
        q: "Why is the MP4 larger than the WebM?",
        a: "VP9 and AV1 pack video more tightly than H.264. To look the same, H.264 needs more data, so the MP4 is often somewhat larger. You can shrink it afterwards with the video compressor.",
      },
    ],
    relatedSlugs: [
      "mov-to-mp4",
      "compress-video-to-size",
      "video-to-gif",
      "trim-video",
    ],
  },
  {
    slug: "mute-video",
    category: "video",
    engine: "video",
    preset: { kind: "mute" },
    input: VIDEO_INPUT,
    actionLabel: "Remove audio",
    primaryKeyword: "mute video",
    secondaryKeywords: [
      "remove audio from video",
      "remove sound from video",
      "video without sound",
      "silent video",
    ],
    title: "Mute video and remove audio, free and no upload",
    h1: "Mute video: remove audio from video",
    blurb: "Drops the sound track and copies the picture unchanged",
    metaDescription:
      "Remove audio from a video in your browser. The sound track is dropped and the picture is copied with no quality loss. No upload, no watermark.",
    shortAnswer:
      "To mute a video and remove audio from video or remove sound from video files, pick the clip and press Remove audio. The sound track is dropped and the picture is copied unchanged, giving you a video without sound in seconds.",
    howItWorks: [
      "Select a video from your phone or computer.",
      "The tool separates the picture from the sound. They are stored as two tracks in the file.",
      "It writes a new MP4 with only the picture track. The video is not re-encoded.",
      "Download the silent video. It is a little smaller, because the sound is gone.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Output format", value: "MP4 with no sound track" },
      {
        label: "Picture quality",
        value: "Unchanged. The video track is copied, not re-encoded",
      },
      {
        label: "What is removed",
        value: "The whole sound track, not only the volume",
      },
      VIDEO_MAX_SIZE,
      VIDEO_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I remove audio from a video?",
        a: "Pick the video on this page and press Remove audio. You get an MP4 with the same picture and no sound track.",
      },
      {
        q: "Does removing the sound change the video quality?",
        a: "No. Only the sound track is left out. The picture is copied bit for bit into the new file.",
      },
      {
        q: "Is the sound really gone, or just turned down?",
        a: "It is gone. The new file has no sound track at all, so nobody can turn it back up or recover it from that file.",
      },
      {
        q: "Can I mute only part of a video?",
        a: "Not with this tool. It removes the sound from the whole video. To silence one part, trim that part out first, mute it, and join the pieces in an editor.",
      },
    ],
    relatedSlugs: [
      "trim-video",
      "compress-video-to-size",
      "mp4-to-mp3",
      "video-to-gif",
    ],
  },
  {
    slug: "compress-video-for-discord",
    category: "video",
    engine: "video",
    preset: {
      kind: "target-size",
      targetBytes: 20 * MB,
      userCanSetTarget: true,
      limitId: "discordFree",
    },
    input: VIDEO_INPUT,
    actionLabel: "Compress video",
    primaryKeyword: "compress video for discord",
    secondaryKeywords: [
      "compress video under 20mb for discord",
      "discord video size limit",
      "make video small enough for discord",
      "shrink video for discord upload",
    ],
    title: "Compress video for Discord, free and in your browser",
    h1: "Compress video for Discord",
    blurb: "Targets the 20 MB limit, or a bigger size with Nitro",
    metaDescription:
      "Compress a video for Discord in your browser. Aim for the 20 MB free upload limit, or type a bigger size if you have Nitro. No upload, no account.",
    shortAnswer:
      "Discord accepts uploads up to 20 MB without Nitro. To compress video under 20MB for Discord and make video small enough for Discord, keep the 20 MB target or type a bigger one if your plan allows it, then press Compress video.",
    howItWorks: [
      "Choose the clip you want to shrink video for Discord upload. Your browser reads it on your device.",
      "The target starts at 20 MB, the Discord video size limit for free accounts. Type a larger size if your Nitro plan allows it.",
      "The tool sets a bitrate from that size and the clip length, with a small margin below it.",
      "If the bitrate would be too low for a clean picture, the resolution is lowered first.",
      "The output is checked against the target. If it is still over, the tool tries a lower bitrate. Then download the MP4.",
    ],
    facts: [
      limitFact("discordFree"),
      limitFact("discordNitroBasic"),
      limitFact("discordNitro"),
      {
        label: "Target on this page",
        value: "20 MB by default. You can type a larger size",
      },
      { label: "Output format", value: "MP4 with H.264 video and AAC sound" },
      RUNS_LOCALLY,
      VIDEO_MAX_SIZE,
      VIDEO_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I get a video under 20 MB for Discord?",
        a: "Pick the video, keep the 20 MB target, and press Compress video. The tool sets the bitrate to fit and checks the file size before you download it.",
      },
      {
        q: "What is the Discord upload limit with Nitro?",
        a: "Discord's limits depend on the plan. Without Nitro the limit is 20 MB, with Nitro Basic it is 50 MB, and with Nitro it is 1 GB. Type the size that matches your plan as the target.",
      },
      {
        q: "Will my video lose quality on Discord?",
        a: "Some detail is lost when a long clip is squeezed into a small file. Short clips keep more detail. If the bitrate would be too low, the tool lowers the resolution so the picture stays clean.",
      },
      {
        q: "Is my video uploaded to a server first?",
        a: "No. Your own browser does the compression, so the original video is not sent anywhere. It only reaches Discord when you upload the finished file.",
      },
    ],
    relatedSlugs: [
      "compress-video-for-whatsapp",
      "compress-video-for-email",
      "compress-video-to-size",
      "mute-video",
    ],
  },
  {
    slug: "compress-video-for-whatsapp",
    category: "video",
    engine: "video",
    preset: {
      kind: "target-size",
      targetBytes: 64 * MB,
      userCanSetTarget: true,
      limitId: "whatsappVideoSlow",
    },
    input: VIDEO_INPUT,
    actionLabel: "Compress video",
    primaryKeyword: "compress video for whatsapp",
    secondaryKeywords: [
      "send large video on whatsapp",
      "whatsapp video size limit",
      "compress video to send on whatsapp",
      "make video smaller for whatsapp",
    ],
    title: "Compress video for WhatsApp, free and in your browser",
    h1: "Compress video for WhatsApp",
    blurb: "64 MB target works on slow connections as well as fast",
    metaDescription:
      "Compress a video for WhatsApp in your browser. The 64 MB target fits the video limit on slower connections too. No upload, no account.",
    shortAnswer:
      "WhatsApp sends a video as media up to 64 MB on a slower connection and up to 100 MB on a faster one. To compress video to send on WhatsApp and make video smaller for WhatsApp, keep the 64 MB target so you can send large video on WhatsApp over any connection.",
    howItWorks: [
      "Choose the video you want to send. Your browser reads it, and nothing goes to WhatsApp yet.",
      "The 64 MB target is the lower of the two WhatsApp video size limits, so one file works on both connection speeds.",
      "The tool sets the bitrate from that target and the video length, with a small margin.",
      "If the bitrate is too low for a clean picture, the resolution comes down first.",
      "The result is checked against the target. If it is too big, a lower bitrate is tried. Then download the MP4.",
    ],
    facts: [
      limitFact("whatsappVideoFast"),
      limitFact("whatsappVideoSlow"),
      limitFact("whatsappDocument"),
      {
        label: "Target on this page",
        value:
          "64 MB by default, the lower of the two WhatsApp video limits. You can type a different size",
      },
      { label: "Output format", value: "MP4 with H.264 video and AAC sound" },
      RUNS_LOCALLY,
      VIDEO_MAX_SIZE,
      VIDEO_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I send a large video on WhatsApp?",
        a: "Compress it to 64 MB, then send the MP4 as a video in WhatsApp. A file that is too big for the video limit can be sent as a document, which allows up to 2 GB.",
      },
      {
        q: "Why is the WhatsApp target 64 MB?",
        a: "64 MB is the lower of WhatsApp's two video limits. The faster connection limit is 100 MB and the slower one is 64 MB, so a 64 MB file sends on both.",
      },
      {
        q: "Can I send a video over 2 GB on WhatsApp?",
        a: "No. WhatsApp documents are limited to 2 GB, so a larger video has to be shortened with the trim video tool on this site before it can be sent.",
      },
      {
        q: "Does compressing upload my video?",
        a: "No. The compression runs in your browser. The MP4 only goes to WhatsApp when you send it from your phone or computer.",
      },
    ],
    relatedSlugs: [
      "compress-video-for-discord",
      "compress-video-for-email",
      "compress-video-to-size",
      "trim-video",
    ],
  },
  {
    slug: "compress-video-for-email",
    category: "video",
    engine: "video",
    preset: {
      kind: "target-size",
      targetBytes: 18 * MB,
      userCanSetTarget: true,
      limitId: "gmail",
    },
    input: VIDEO_INPUT,
    actionLabel: "Compress video",
    primaryKeyword: "compress video for email",
    secondaryKeywords: [
      "compress video to attach to email",
      "video too large to email",
      "email video attachment size",
      "make video small enough to email",
    ],
    title: "Compress video for email, free and in your browser",
    h1: "Compress video for email",
    blurb: "18 MB, under Gmail, Outlook, Yahoo and iCloud limits",
    metaDescription:
      "Compress a video for email in your browser. The 18 MB target sits under the attachment limits of Gmail, Outlook, Yahoo and iCloud. No upload.",
    shortAnswer:
      "Gmail, Outlook.com, Yahoo Mail and iCloud Mail take 20 to 25 MB of attachments in one message. When your clip is a video too large to email, compress video to attach to email with the 18 MB target so you make video small enough to email after sending overhead.",
    howItWorks: [
      "Choose the video you want to attach. It stays on your device while it is compressed.",
      "The target is 18 MB, which sits under the 20 to 25 MB email video attachment size limits.",
      "The bitrate is set from that target and the video length, with a margin for the extra size of sending.",
      "If the picture would look too blocky, the resolution goes down first.",
      "The result is checked. If it is still over 18 MB, it is compressed again at a lower bitrate. Then attach the MP4 to your message.",
    ],
    facts: [
      limitFact("gmail"),
      limitFact("outlook"),
      limitFact("yahooMail"),
      limitFact("icloudMail"),
      {
        label: "Target on this page",
        value:
          "18 MB by default, under the attachment limits. You can type a different size",
      },
      { label: "Output format", value: "MP4 with H.264 video and AAC sound" },
      RUNS_LOCALLY,
      VIDEO_MAX_SIZE,
      VIDEO_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I make a video small enough to email?",
        a: "Pick the video, keep the 18 MB target, and press Compress video. Download the MP4 and attach it to your message.",
      },
      {
        q: "What is the attachment limit for Gmail?",
        a: "Gmail allows 25 MB of attachments in one message on a personal account. Larger files are sent as Google Drive links instead.",
      },
      {
        q: "Why is the target 18 MB and not 25 MB?",
        a: "Email changes an attachment into a larger form while it is sent, so a file close to 25 MB can end up over the limit. Leaving room below it keeps the message inside the limit.",
      },
      {
        q: "Is my video uploaded before I attach it?",
        a: "No. Your browser compresses the file. It only goes to your email provider when you attach it and send the message.",
      },
    ],
    relatedSlugs: [
      "compress-video-for-whatsapp",
      "compress-video-to-size",
      "mov-to-mp4",
      "mute-video",
    ],
  },
  {
    slug: "compress-video-for-instagram",
    category: "video",
    engine: "video",
    preset: {
      kind: "target-size",
      targetBytes: 100 * MB,
      userCanSetTarget: true,
      limitId: "instagramStories",
    },
    input: VIDEO_INPUT,
    actionLabel: "Compress video",
    primaryKeyword: "compress video for instagram",
    secondaryKeywords: [
      "compress video for instagram reels",
      "instagram video size limit",
      "instagram story video size",
      "reduce video size for instagram",
    ],
    title: "Compress video for Instagram, free and in your browser",
    h1: "Compress video for Instagram",
    blurb: "Targets 100 MB, the Stories figure in Meta's docs",
    metaDescription:
      "Compress a video for Instagram in your browser, down to the 100 MB Stories figure. The number comes from Meta's developer docs. No upload.",
    shortAnswer:
      "Meta's developer documentation lists an Instagram video size limit of 100 MB for Stories and 300 MB for Reels. To reduce video size for Instagram Stories keep the 100 MB target, or type 300 MB to compress video for Instagram Reels.",
    howItWorks: [
      "Choose the video you want to post. The file is read on your device.",
      "The target is 100 MB, the Instagram story video size given in Meta's developer documentation.",
      "The tool works out a bitrate from that target and the length of the clip, with a small margin.",
      "When the bitrate is too low to look clean, the resolution is lowered first.",
      "The file is checked against the target and compressed again at a lower bitrate if needed. Download the MP4 and upload it in Instagram.",
    ],
    facts: [
      limitFact("instagramReels"),
      limitFact("instagramStories"),
      {
        label: "Target on this page",
        value:
          "100 MB by default, the Stories figure. For a Reel, type 300 MB",
      },
      { label: "Output format", value: "MP4 with H.264 video and AAC sound" },
      RUNS_LOCALLY,
      VIDEO_MAX_SIZE,
      VIDEO_BROWSERS,
    ],
    faqs: [
      {
        q: "What is the video size limit for Instagram?",
        a: "Meta's developer documentation gives 300 MB for Reels, up to 15 minutes, and 100 MB for Stories, up to 60 seconds. The Instagram app does not publish its own number.",
      },
      {
        q: "Why does this page use 100 MB for Instagram?",
        a: "100 MB is the Stories figure in Meta's API documentation, so it is the default target here. For a Reel, type 300 MB, which is the Reels figure from the same source.",
      },
      {
        q: "Does the tool upload my video to Instagram?",
        a: "No. The compression runs in your browser, and you get the MP4 to download. You post it in the Instagram app or through your own tools.",
      },
      {
        q: "How long can an Instagram Story be?",
        a: "Meta's developer documentation gives up to 60 seconds for a Story. For a longer clip, cut it down first with the trim video tool on this site.",
      },
    ],
    relatedSlugs: [
      "compress-video-to-size",
      "trim-video",
      "mute-video",
      "mov-to-mp4",
    ],
  },
  {
    slug: "compress-video-for-telegram",
    category: "video",
    engine: "video",
    preset: {
      kind: "target-size",
      targetBytes: 2000 * MB,
      userCanSetTarget: true,
      limitId: "telegram",
    },
    input: VIDEO_INPUT,
    actionLabel: "Compress video",
    primaryKeyword: "compress video for telegram",
    secondaryKeywords: [
      "compress video for telegram upload",
      "telegram video size limit",
      "send big video on telegram",
      "make video smaller for telegram",
    ],
    title: "Compress video for Telegram, free and in your browser",
    h1: "Compress video for Telegram",
    blurb: "2 GB limit, set a lower target for faster sends",
    metaDescription:
      "Compress a video for Telegram in your browser. Most clips already fit the 2 GB limit, so set a smaller target for faster sending. Nothing goes to a server.",
    shortAnswer:
      "The free Telegram video size limit is 2 GB, so most clips already fit. To compress video for Telegram upload and make video smaller for Telegram, type a smaller target such as 50 MB for faster sends and less mobile data.",
    howItWorks: [
      "To send big video on Telegram, choose the clip. Most clips are already under the 2 GB limit, so the default target is set there.",
      "Type a smaller target, such as 50 MB, if you want a quicker upload or less mobile data.",
      "The tool sets the bitrate from the target and the clip length, with a small margin.",
      "If the picture would look blocky at that bitrate, the resolution comes down first.",
      "The finished file is compared with the target. Download the MP4 and send it in Telegram.",
    ],
    facts: [
      limitFact("telegram"),
      limitFact("telegramPremium"),
      {
        label: "Target on this page",
        value:
          "2 GB by default. Type a smaller size, such as 50 MB, for faster uploads",
      },
      { label: "Output format", value: "MP4 with H.264 video and AAC sound" },
      RUNS_LOCALLY,
      VIDEO_MAX_SIZE,
      VIDEO_BROWSERS,
    ],
    faqs: [
      {
        q: "What is the file size limit on Telegram?",
        a: "A free account can send any file up to 2 GB. Telegram Premium raises that limit to 4 GB.",
      },
      {
        q: "Do I need to compress videos for Telegram?",
        a: "Usually not just to meet the limit, because most videos are already under 2 GB. Compressing is worth it when you want a faster upload or less mobile data.",
      },
      {
        q: "What size should I type for Telegram?",
        a: "A target such as 50 MB suits a short clip you want to send quickly. A smaller target lowers picture quality, so use the largest size that still feels fast for you.",
      },
      {
        q: "Is my video uploaded to a server?",
        a: "No. Your browser does the compression. The MP4 is only sent when you upload it to Telegram yourself.",
      },
    ],
    relatedSlugs: [
      "compress-video-to-size",
      "compress-video-for-slack",
      "compress-video-for-discord",
      "trim-video",
    ],
  },
  {
    slug: "compress-video-for-slack",
    category: "video",
    engine: "video",
    preset: {
      kind: "target-size",
      targetBytes: 1000 * MB,
      userCanSetTarget: true,
      limitId: "slack",
    },
    input: VIDEO_INPUT,
    actionLabel: "Compress video",
    primaryKeyword: "compress video for slack",
    secondaryKeywords: [
      "compress video to share on slack",
      "slack video file size limit",
      "send video in slack",
      "reduce video size for slack",
    ],
    title: "Compress video for Slack, free and in your browser",
    h1: "Compress video for Slack",
    blurb: "Slack allows 1 GB, smaller files upload faster",
    metaDescription:
      "Compress a video for Slack in your browser. Slack allows files up to 1 GB, and a smaller file is quicker for your team. Nothing goes to a server.",
    shortAnswer:
      "The Slack video file size limit is 1 GB for members and guests, which rarely blocks an upload. To compress video to share on Slack and reduce video size for Slack, type a smaller target such as 50 MB so teammates can open the clip sooner.",
    howItWorks: [
      "To send video in Slack, choose the video you want to share in the channel. It is read on your device.",
      "The default target is 1000 MB, which matches the Slack limit. Type a smaller size to make the file quicker for teammates to open.",
      "The tool sets the bitrate from the target and the video length, leaving a small margin.",
      "When the bitrate would be too low for a clean picture, the resolution is lowered first.",
      "Each result is measured against the target. If it is still over, a lower bitrate is tried. Download the MP4 and drop it into Slack.",
    ],
    facts: [
      limitFact("slack"),
      {
        label: "Why compress for Slack",
        value: "Smaller files upload faster and open sooner for teammates in the channel",
      },
      {
        label: "Target on this page",
        value:
          "1 GB by default. Type a smaller size, such as 50 MB, for faster uploads",
      },
      { label: "Output format", value: "MP4 with H.264 video and AAC sound" },
      RUNS_LOCALLY,
      VIDEO_MAX_SIZE,
      VIDEO_BROWSERS,
    ],
    faqs: [
      {
        q: "What is the file size limit for Slack?",
        a: "A member or guest can add any file up to 1 GB to Slack. Compressing is only needed when a smaller file matters to you.",
      },
      {
        q: "Why compress a video before posting it on Slack?",
        a: "A smaller file uploads faster from your connection, and teammates can open and play it sooner. Typing a target such as 50 MB gives you that.",
      },
      {
        q: "How do I get a video under 1 GB for Slack?",
        a: "Keep the 1000 MB target, or type a smaller size, and press Compress video. Download the MP4 and add it to your Slack message.",
      },
      {
        q: "Does the video leave my computer during compression?",
        a: "No. Your browser compresses the file, so nothing is sent to a server while it works. The file only goes to Slack when you upload it there.",
      },
    ],
    relatedSlugs: [
      "compress-video-to-size",
      "compress-video-for-telegram",
      "compress-video-for-discord",
      "mov-to-mp4",
    ],
  },
  {
    slug: "mp4-to-mp3",
    category: "video",
    engine: "video",
    preset: { kind: "convert", outputFormat: "mp3" },
    input: VIDEO_INPUT,
    options: [mp3Quality("192")],
    actionLabel: "Convert to MP3",
    primaryKeyword: "mp4 to mp3",
    secondaryKeywords: [
      "extract audio from video",
      "video to mp3",
      "mp4 to mp3 converter",
      "get mp3 from mp4",
    ],
    title: "MP4 to MP3 converter, free and with no upload",
    h1: "Convert MP4 to MP3",
    blurb: "Takes the sound track out at 192 kbps by default",
    metaDescription:
      "Convert MP4 to MP3 in your browser. The sound track is taken out of the video and encoded as MP3 at the quality you pick. No upload, no account.",
    shortAnswer:
      "To convert video to MP3 with this browser MP4 to MP3 converter, pick the video and press Convert to MP3. You get MP3 from MP4 at 192 kbps by default, while the picture track is dropped.",
    howItWorks: [
      "Pick an MP4, MOV, WebM or other video from your device.",
      "To extract audio from video, the tool finds the sound track inside the file and leaves the picture out.",
      "It decodes that sound and encodes it as MP3 at the bitrate you chose. The default is 192 kbps.",
      "If the video has no sound track, the tool stops and shows a clear error.",
      "Download the MP3 file.",
    ],
    facts: [
      RUNS_LOCALLY,
      {
        label: "Input formats",
        value: "MP4, MOV, WebM and other common video files",
      },
      { label: "Output format", value: "MP3" },
      { label: "Quality choices", value: "64 to 320 kbps. The default is 192 kbps" },
      VIDEO_MAX_SIZE,
      AUDIO_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I get MP3 audio from an MP4 video?",
        a: "Pick the MP4 on this page and press Convert to MP3. The sound is taken from the video and saved as an MP3 file you can download.",
      },
      {
        q: "Does converting MP4 to MP3 lose quality?",
        a: "Often a little. The sound is decoded and encoded again as MP3, which adds some loss. Choosing 320 kbps keeps the most detail, and the default is 192 kbps.",
      },
      {
        q: "What happens if my video has no sound?",
        a: "The tool shows a clear error instead of making an MP3, because there is no sound track to convert.",
      },
      {
        q: "Is my video uploaded when I convert it?",
        a: "No. Your browser reads the video and creates the MP3, so the file stays on your phone or computer.",
      },
    ],
    relatedSlugs: ["mute-video", "mov-to-mp4", "wav-to-mp3", "compress-mp3"],
  },
  {
    slug: "wav-to-mp3",
    category: "audio",
    engine: "video",
    preset: { kind: "convert", outputFormat: "mp3" },
    input: WAV_INPUT,
    options: [mp3Quality("192")],
    actionLabel: "Convert to MP3",
    primaryKeyword: "wav to mp3",
    secondaryKeywords: [
      "convert wav to mp3",
      "wav to mp3 converter",
      "shrink a wav file",
      "smaller audio from wav",
    ],
    title: "WAV to MP3 converter, free and in your browser",
    h1: "Convert WAV to MP3",
    blurb: "Large WAV recordings become far smaller MP3 files",
    metaDescription:
      "Convert WAV to MP3 in your browser. Large WAV recordings become small MP3 files at the quality you pick. Nothing is uploaded.",
    shortAnswer:
      "To shrink a WAV file and get smaller audio from WAV, use this browser WAV to MP3 converter. Pick the file and press Convert to MP3 to encode it at 192 kbps by default.",
    howItWorks: [
      "Pick a WAV recording from your device. WAV is uncompressed, so these files are often large.",
      "WAV needs no decoder, so the file can be read by every current browser.",
      "To convert WAV to MP3, the tool encodes the sound with the LAME encoder, which runs inside your browser.",
      "Pick the bitrate. The default is 192 kbps.",
      "Download the MP3.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Input format", value: "WAV, uncompressed sound" },
      { label: "Output format", value: "MP3" },
      { label: "Quality choices", value: "64 to 320 kbps. The default is 192 kbps" },
      {
        label: "Size",
        value: "At 192 kbps the MP3 is about 14 percent of CD-quality WAV at 1,411 kbps",
      },
      VIDEO_MAX_SIZE,
      { label: "Browsers", value: "Any current browser" },
    ],
    faqs: [
      {
        q: "How do I convert a WAV file to MP3 for free?",
        a: "Pick the WAV file on this page and press Convert to MP3. The conversion runs in your browser, with no charge and no account.",
      },
      {
        q: "Why is my WAV file so big?",
        a: "WAV stores sound without compression, so each second of audio takes a lot of data. CD-quality sound uses 1,411 kbps. MP3 packs the same sound into far fewer bits.",
      },
      {
        q: "How much smaller will the MP3 be?",
        a: "At 192 kbps the MP3 is about 14 percent of the size of CD-quality WAV, which is roughly one seventh. A lower bitrate makes the file smaller still.",
      },
      {
        q: "Why does this converter accept WAV in any browser?",
        a: "WAV needs no decoder, so every current browser can read it. That is why WAV files open the same way on most phones and computers.",
      },
    ],
    relatedSlugs: ["m4a-to-mp3", "mp4-to-mp3", "compress-mp3", "trim-audio"],
  },
  {
    slug: "m4a-to-mp3",
    category: "audio",
    engine: "video",
    preset: { kind: "convert", outputFormat: "mp3" },
    input: M4A_INPUT,
    options: [mp3Quality("192")],
    actionLabel: "Convert to MP3",
    primaryKeyword: "m4a to mp3",
    secondaryKeywords: [
      "convert m4a to mp3",
      "iphone voice memo to mp3",
      "apple music m4a to mp3",
      "aac audio to mp3",
    ],
    title: "M4A to MP3 converter, free and with no upload",
    h1: "Convert M4A to MP3",
    blurb: "iPhone voice memos and AAC audio, re-encoded as MP3",
    metaDescription:
      "Convert M4A to MP3 in your browser. iPhone voice memos and AAC audio are decoded and encoded again as MP3. Nothing is uploaded.",
    shortAnswer:
      "To convert M4A and AAC audio to MP3, including unprotected Apple Music M4A to MP3 or iPhone voice memos, pick the file and press Convert to MP3. It decodes the AAC track and encodes it at 192 kbps by default.",
    howItWorks: [
      "Pick an M4A file, such as an iPhone voice memo or a song bought from Apple Music.",
      "To convert M4A to MP3, the tool decodes the AAC sound stored inside the file.",
      "It encodes the sound again as MP3 at the bitrate you chose.",
      "A bitrate above the original adds no detail, because the sound cannot gain what it never had.",
      "Download the MP3.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Input format", value: "M4A with AAC sound" },
      { label: "Output format", value: "MP3" },
      { label: "Quality choices", value: "64 to 320 kbps. The default is 192 kbps" },
      { label: "Copy protection", value: "DRM-protected files cannot be converted" },
      VIDEO_MAX_SIZE,
      AUDIO_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I convert an iPhone voice memo to MP3?",
        a: "Pick the M4A voice memo on this page and press Convert to MP3. The file is converted in your browser, so it is not sent to a server.",
      },
      {
        q: "Does M4A to MP3 lose quality?",
        a: "A very small amount. M4A and MP3 are both lossy formats, so the sound is compressed twice. A higher bitrate cannot bring back detail that the M4A does not have.",
      },
      {
        q: "Why will some of my Apple Music songs not convert?",
        a: "Copy-protected files, known as DRM, cannot be converted by this tool. Only files without that protection can be used.",
      },
      {
        q: "Does choosing a higher bitrate make the MP3 sound better?",
        a: "Not when the source is M4A. A bitrate above the original adds no quality, so the MP3 can be no better than the M4A it came from.",
      },
    ],
    relatedSlugs: ["wav-to-mp3", "mp4-to-mp3", "compress-mp3", "trim-audio"],
  },
  {
    slug: "compress-mp3",
    category: "audio",
    engine: "video",
    preset: { kind: "convert", outputFormat: "mp3" },
    input: MP3_INPUT,
    options: [mp3Quality("96")],
    actionLabel: "Compress MP3",
    primaryKeyword: "compress mp3",
    secondaryKeywords: [
      "reduce mp3 file size",
      "make mp3 smaller",
      "lower mp3 bitrate",
      "shrink mp3 online",
    ],
    title: "Compress MP3 and reduce MP3 file size, free with no upload",
    h1: "Compress MP3",
    blurb: "Default 96 kbps, half the size of a 192 kbps file",
    metaDescription:
      "Compress an MP3 and reduce its file size in your browser by lowering the bitrate. 96 kbps halves a 192 kbps file. Nothing is uploaded.",
    shortAnswer:
      "To shrink MP3 online and make MP3 smaller, pick the file and press Compress MP3. The tool re-encodes it at 96 kbps by default, which halves the size of a 192 kbps MP3.",
    howItWorks: [
      "Pick an MP3 from your device.",
      "Choose a lower MP3 bitrate. The default is 96 kbps.",
      "The tool decodes the MP3 and encodes it again at the bitrate you chose.",
      "If the bitrate you chose is not lower than the original, the tool stops and says so.",
      "Download the smaller MP3.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Input format", value: "MP3" },
      { label: "Output format", value: "MP3" },
      { label: "Quality choices", value: "64 to 320 kbps. The default is 96 kbps" },
      {
        label: "Size rule",
        value: "File size follows bitrate, so 96 kbps is half the size of 192 kbps",
      },
      {
        label: "Example sizes",
        value: "A 4 minute song is about 5.8 MB at 192 kbps, 2.9 MB at 96 kbps and 1.9 MB at 64 kbps",
      },
      VIDEO_MAX_SIZE,
      AUDIO_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I make an MP3 file smaller?",
        a: "Pick the MP3 on this page and press Compress MP3. The default of 96 kbps halves the size of a 192 kbps file.",
      },
      {
        q: "How much smaller will my mp3 get?",
        a: "Size depends only on bitrate and length. Each minute takes about 1.4 MB at 192 kbps, 0.7 MB at 96 kbps and 0.5 MB at 64 kbps. So going from 192 to 96 kbps halves the file.",
      },
      {
        q: "How do I reduce mp3 file size without losing much quality?",
        a: "For music, pick 128 kbps. It is a third smaller than 192 kbps and keeps more detail than the lower options. For speech and podcasts, 64 kbps stays clear.",
      },
      {
        q: "Which bitrate should I pick for speech?",
        a: "Speech stays clear at 64 kbps, which gives the smallest file. For music, 128 kbps or more gives a better result.",
      },
      {
        q: "Why did the tool say my bitrate is not lower?",
        a: "Compressing needs a bitrate lower than the original. Pick a smaller option from the list and try again.",
      },
      {
        q: "Does compressing an MP3 reduce quality?",
        a: "Yes, a little. Fewer bits per second leave less room for fine detail, so the loss is larger at the bottom of the list.",
      },
    ],
    relatedSlugs: ["trim-audio", "m4a-to-mp3", "wav-to-mp3", "mp4-to-mp3"],
  },
  {
    slug: "trim-audio",
    category: "audio",
    engine: "video",
    preset: { kind: "trim", media: "audio" },
    input: AUDIO_INPUT,
    range: { media: "audio" },
    actionLabel: "Trim audio",
    primaryKeyword: "trim audio online",
    secondaryKeywords: [
      "cut audio online",
      "audio trimmer",
      "cut an mp3 file",
      "shorten a song",
    ],
    title: "Trim audio online, free and in your browser",
    h1: "Trim audio online",
    blurb: "MP3, WAV and M4A are cut without re-encoding",
    metaDescription:
      "Trim audio online in your browser. Set the start and end on a player or type the times. MP3, WAV and M4A stay in their format. No upload.",
    shortAnswer:
      "To cut audio online, shorten a song or cut an MP3 file, pick the track, set the start and end, and press Trim audio. MP3, WAV and M4A files are cut without re-encoding, so quality stays intact.",
    howItWorks: [
      "Pick an audio file from your device. MP3, WAV, M4A, AAC, OGG and FLAC all work.",
      "Listen in the player and set the start and end. You can also type times such as 0:05 and 1:30.",
      "Press Trim audio. This audio trimmer keeps the part from start to end and cuts the rest away.",
      "MP3, WAV and M4A are copied without re-encoding. OGG and FLAC are saved as MP3.",
      "Download the trimmed file.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Input formats", value: "MP3, WAV, M4A, AAC, OGG and FLAC" },
      {
        label: "Output format",
        value: "Same as the input for MP3, WAV and M4A. OGG, FLAC and other formats are saved as MP3",
      },
      {
        label: "Quality",
        value: "Copied with no re-encoding for MP3, WAV and M4A. Other formats are re-encoded as MP3, which loses some quality",
      },
      {
        label: "Time format",
        value: "Minutes and seconds, like 1:23 or 1:23.5. Plain seconds work too",
      },
      VIDEO_MAX_SIZE,
      AUDIO_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I cut a section out of an MP3 online?",
        a: "Pick the MP3, set the start and end on the player or type the times, and press Trim audio. The cut happens in your browser, so the file is not uploaded.",
      },
      {
        q: "Does trimming audio lower its quality?",
        a: "Not for MP3, WAV and M4A, because those are copied without re-encoding. OGG and FLAC are saved as MP3, which is lossy, so some quality is lost in that case.",
      },
      {
        q: "Can I keep two parts of a song and cut out the middle?",
        a: "Not in one step. Each trim saves a single stretch of the recording, from your start time to your end time. Trim twice to make two separate files.",
      },
      {
        q: "Can I type exact times instead of using the player?",
        a: "Yes. Type times as minutes and seconds, like 1:23 or 1:23.5, or as plain seconds.",
      },
    ],
    relatedSlugs: ["compress-mp3", "m4a-to-mp3", "mp4-to-mp3", "trim-video"],
  },
  {
    slug: "video-to-gif",
    category: "video",
    engine: "video",
    preset: { kind: "convert", outputFormat: "gif" },
    input: VIDEO_INPUT,
    options: [GIF_WIDTH, GIF_FPS],
    range: { media: "video" },
    actionLabel: "Make GIF",
    primaryKeyword: "video to gif",
    secondaryKeywords: [
      "make a gif from video",
      "mp4 to gif",
      "video clip to gif",
      "gif maker online",
    ],
    title: "Video to GIF converter, free and with no upload",
    h1: "Convert video to GIF",
    blurb: "Clips up to 30 seconds, with width and frame rate set",
    metaDescription:
      "Turn a video clip into an animated GIF in your browser. Pick up to 30 seconds, then set the width and frame rate. Nothing is uploaded.",
    shortAnswer:
      "To convert MP4 to GIF or turn a video clip to GIF with this browser GIF maker online, pick up to 30 seconds in the preview player and press Make GIF. The output is an animated GIF with no sound.",
    howItWorks: [
      "Pick a video from your device.",
      "To make a GIF from video, use the preview player to choose the start and end. A GIF can be up to 30 seconds long.",
      "Choose a width of 320, 480 or 640 pixels, and a frame rate from 10 to 25 frames per second.",
      "Each frame gets its own palette of up to 256 colors. Pixels that stay the same between frames are left out, which keeps the file smaller.",
      "Download the GIF.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Output format", value: "GIF with no sound" },
      { label: "Max clip length", value: "30 seconds" },
      { label: "Width choices", value: "320, 480 or 640 pixels" },
      {
        label: "Frame rate choices",
        value: "10, 12.5, 20 or 25 frames per second. GIF timing works in hundredths of a second, so only these rates are exact",
      },
      { label: "Colors", value: "Up to 256 per frame" },
      VIDEO_MAX_SIZE,
      VIDEO_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I make a GIF from a video?",
        a: "Pick the video, choose the part to use with the preview player, and press Make GIF. The GIF is made in your browser, and you download it when it is ready.",
      },
      {
        q: "Why is my GIF so large?",
        a: "GIF stores each frame as a picture, so the file grows quickly with length, width and frame rate. Shorter clips and smaller widths give the smallest files.",
      },
      {
        q: "Why is there no sound in the GIF?",
        a: "The GIF format has no sound track. Only the picture is kept, so the sound is left out.",
      },
      {
        q: "What is the longest clip I can turn into a GIF?",
        a: "30 seconds. For a longer video, choose a 30 second part with the preview player.",
      },
    ],
    relatedSlugs: ["gif-to-mp4", "compress-gif", "trim-video", "mute-video"],
  },
  {
    slug: "compress-gif",
    category: "video",
    engine: "video",
    preset: { kind: "compress-gif" },
    input: GIF_INPUT,
    options: [GIF_LEVEL],
    actionLabel: "Compress GIF",
    primaryKeyword: "compress gif",
    secondaryKeywords: [
      "reduce gif file size",
      "make gif smaller",
      "gif size reducer",
      "optimize gif online",
    ],
    title: "Compress GIF, free and with no upload",
    h1: "Compress GIF",
    blurb: "Light, Medium or Strong cuts colors, width or frames",
    metaDescription:
      "Compress a GIF in your browser with three levels. Shrink the file by reducing colors, width or frames. Nothing is uploaded, no account needed.",
    shortAnswer:
      "To make GIF smaller and optimize GIF online with this browser GIF size reducer, pick the file and choose Light, Medium or Strong. Light uses 128 colors, Medium scales width to three quarters, and Strong halves width, keeps every second frame and uses 64 colors.",
    howItWorks: [
      "Pick a GIF from your device.",
      "Choose a level: Light, Medium or Strong. Medium is the default.",
      "To reduce GIF file size, the tool reduces the colors in each frame. Pixels that do not change between frames are left out.",
      "Strong also scales the width to half and keeps every second frame. The animation speed stays the same.",
      "If the result is not smaller, the tool says so. Some GIFs were already optimized and cannot shrink much further.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Input format", value: "GIF" },
      { label: "Output format", value: "GIF" },
      {
        label: "Levels",
        value: "Light: same size and frames, 128 colors. Medium: three quarters of the width, 128 colors. Strong: half the width, every second frame, 64 colors",
      },
      {
        label: "Max file size",
        value: "100 MB on a computer, 50 MB on a phone. GIFs are unpacked frame by frame in memory, so the limit is lower than for video",
      },
      { label: "Browsers", value: "Any current browser" },
    ],
    faqs: [
      {
        q: "How do I make a GIF smaller without losing much quality?",
        a: "Start with Light, which keeps the size and every frame and only reduces the colors. Move to Medium or Strong only if the file is still too large.",
      },
      {
        q: "Why did my GIF not get smaller?",
        a: "Some GIFs are already optimized, so there is little left to remove. The tool tells you when the result is not smaller, and a stronger level may work better.",
      },
      {
        q: "Does Strong compression change how fast the GIF plays?",
        a: "No. Strong keeps every second frame, and the animation speed stays the same. The motion has fewer frames.",
      },
      {
        q: "Why is the GIF size limit lower than the video limit?",
        a: "GIFs are unpacked frame by frame in memory, which takes much more room than streaming a video. That is why the cap is 100 MB on a computer and 50 MB on a phone.",
      },
    ],
    relatedSlugs: ["video-to-gif", "gif-to-mp4", "compress-video-to-size", "trim-video"],
  },
  {
    slug: "gif-to-mp4",
    category: "video",
    engine: "video",
    preset: { kind: "convert", outputFormat: "mp4", from: "gif" },
    input: GIF_INPUT,
    actionLabel: "Convert to MP4",
    primaryKeyword: "gif to mp4",
    secondaryKeywords: [
      "convert gif to mp4",
      "animated gif to video",
      "gif to video converter",
      "smaller gif video",
    ],
    title: "GIF to MP4 converter, free and with no upload",
    h1: "Convert GIF to MP4",
    blurb: "Every frame encoded as H.264 with the original timing",
    metaDescription:
      "Convert GIF to MP4 in your browser. Every frame is encoded as H.264 video, and the MP4 is usually much smaller than the GIF. No upload.",
    shortAnswer:
      "To turn an animated GIF to video using this browser GIF to video converter, pick the GIF and press Convert to MP4. Every frame is encoded as H.264 with the original timing, producing a much smaller GIF video.",
    howItWorks: [
      "Choose the GIF file you want to convert. It is read from your device.",
      "The tool draws each frame of the animation in order.",
      "To convert GIF to MP4, the tool encodes the frames as H.264 video inside an MP4, keeping the original frame timing.",
      "Transparent areas become white, because MP4 has no transparency.",
      "Download the MP4.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Input format", value: "GIF" },
      { label: "Output format", value: "MP4 with H.264 video and no sound" },
      {
        label: "Transparency",
        value: "Transparent areas become white, since MP4 has no transparency",
      },
      {
        label: "Playback",
        value: "The MP4 plays once. Looping depends on the video player",
      },
      {
        label: "Max file size",
        value: "100 MB on a computer, 50 MB on a phone",
      },
      VIDEO_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I convert a GIF to an MP4 file?",
        a: "Pick the GIF on this page and press Convert to MP4. The frames are encoded into an MP4 in your browser, and you download the file when it is done.",
      },
      {
        q: "Why is the MP4 smaller than the GIF?",
        a: "GIF stores frames as pictures with simple compression. MP4 video stores only what changes between frames and packs it far more tightly.",
      },
      {
        q: "Why did transparent parts of my GIF turn white?",
        a: "MP4 video has no transparency. Any transparent area is drawn as white, so the background cannot show through.",
      },
      {
        q: "Will the MP4 loop like the GIF?",
        a: "The MP4 plays once. Whether it repeats depends on the video player you use.",
      },
    ],
    relatedSlugs: ["video-to-gif", "compress-gif", "mov-to-mp4", "webm-to-mp4"],
  },
  {
    slug: "compress-image-to-20kb",
    category: "image",
    engine: "image",
    preset: {
      kind: "target-size",
      targetBytes: 20 * KB,
      userCanSetTarget: true,
    },
    input: IMAGE_INPUT,
    actionLabel: "Compress image",
    primaryKeyword: "compress image to 20kb",
    secondaryKeywords: [
      "reduce image size to 20kb",
      "signature image under 20kb",
      "20kb image compressor",
      "small image under 20 kb",
    ],
    title: "Compress image to 20KB, free and in your browser",
    h1: "Compress image to 20KB",
    blurb: "For signatures, simple scans and small icons",
    metaDescription:
      "Compress an image to 20KB in your browser for signatures, simple scans and small icons. No upload and no account. The JPG is checked before download.",
    shortAnswer:
      "Some forms accept a signature image under 20KB or a small image under 20 KB. Pick the picture to reduce image size to 20KB, keep the 20KB target, and press Compress image for a verified JPG.",
    howItWorks: [
      "Pick the signature scan, simple document or icon. The image is read on your device.",
      "This 20kb image compressor starts the target at 20KB. Type a different size if your form asks for another limit.",
      "The tool lowers JPEG quality first, down to 60, and keeps the highest quality that fits.",
      "If the file is still too big at quality 60, the picture is made smaller in pixels and the search runs again.",
      "The result is checked to be under the target and shown in a preview. Then download the JPG.",
    ],
    facts: [
      {
        label: "Target size",
        value: "20KB by default. You can type another size",
      },
      {
        label: "Typical use",
        value: "Signatures on online application forms, simple scans and small icons",
      },
      { label: "Output format", value: "JPG" },
      {
        label: "Method",
        value: "Quality is lowered first, down to 60. Then the picture shrinks in pixels",
      },
      {
        label: "Transparency",
        value: "A see-through signature on a PNG gets a white background",
      },
      RUNS_LOCALLY,
      IMAGE_MAX_SIZE,
      IMAGE_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I compress an image to 20KB?",
        a: "Pick the image and keep the 20KB target. Press Compress image. The tool lowers the JPEG quality until the file fits, then checks the size before you download it.",
      },
      {
        q: "How do I make a signature image 20KB for a form?",
        a: "Scan or photograph the signature on white paper, then pick the file here. The output is a JPG with a white background, which suits most signature boxes.",
      },
      {
        q: "Will a photo look clear at 20KB?",
        a: "Not at full size. At 20KB a photo has to be small in pixels, so this size suits signatures, simple scans and icons better than detailed photos.",
      },
      {
        q: "Are my files uploaded when I compress to 20KB?",
        a: "No. The compression runs in your browser, so the image is not sent to a server. It only leaves your device when you upload the finished file yourself.",
      },
    ],
    relatedSlugs: [
      "compress-image-to-50kb",
      "compress-image-to-100kb",
      "compress-image-to-200kb",
      "resize-image",
    ],
  },
  {
    slug: "compress-image-to-50kb",
    category: "image",
    engine: "image",
    preset: {
      kind: "target-size",
      targetBytes: 50 * KB,
      userCanSetTarget: true,
    },
    input: IMAGE_INPUT,
    actionLabel: "Compress image",
    primaryKeyword: "compress image to 50kb",
    secondaryKeywords: [
      "reduce image size to 50kb",
      "photo under 50 kb",
      "50kb image compressor",
      "form photo under 50kb",
    ],
    title: "Compress image to 50KB for forms, free and no upload",
    h1: "Compress image to 50KB",
    blurb: "For form photos that must be under 50 KB",
    metaDescription:
      "Compress a photo to 50KB in your browser for form uploads. Type another size if your form asks for one. Nothing is uploaded, and no account is needed.",
    shortAnswer:
      "Many application portals require a form photo under 50KB. To reduce image size to 50KB and save a photo under 50 KB, pick the picture, keep the 50KB target, and press Compress image, then check the preview.",
    howItWorks: [
      "Pick the photo you need to upload. A phone photo works, and so does a scan.",
      "The target is 50KB, set by this 50kb image compressor. Type a different number if the form asks for another size.",
      "Quality is tried from 92 down to 60, which keeps as much detail as the size allows.",
      "A large phone photo may still be too big at quality 60, so its pixel size is cut and the search runs again.",
      "The result is checked to be under 50KB and shown in a preview. Download the JPG when it looks right.",
    ],
    facts: [
      {
        label: "Target size",
        value: "50KB by default. You can type another size",
      },
      {
        label: "Typical use",
        value: "Photos on online application forms and profile fields with a 50KB limit",
      },
      { label: "Output format", value: "JPG" },
      {
        label: "Method",
        value: "JPEG quality drops to 60 at the lowest. Pixel size is cut only when needed",
      },
      {
        label: "Transparency",
        value: "Transparent parts of a PNG become white in the JPG",
      },
      RUNS_LOCALLY,
      IMAGE_MAX_SIZE,
      IMAGE_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I compress a photo to 50KB for a form?",
        a: "Pick the photo and keep the 50KB target. Press Compress image. The tool searches for the highest quality that fits, then checks the file before you download it.",
      },
      {
        q: "Will a face photo still look clear at 50KB?",
        a: "Usually, as long as the picture is not made very large. A face photo has fewer details than a landscape, so it holds up well. Check the preview to be sure.",
      },
      {
        q: "Why is my phone photo so small after I compress it to 50KB?",
        a: "Phone photos have a lot of pixels. To get under 50KB the tool may have to cut the width a lot, after the quality has already dropped to 60.",
      },
      {
        q: "Can I type a size other than 50KB?",
        a: "Yes. Type the number the form asks for, in KB. The tool uses it as the target and checks the result against that number.",
      },
    ],
    relatedSlugs: [
      "compress-image-to-20kb",
      "compress-image-to-100kb",
      "compress-image-to-200kb",
      "png-to-jpg",
    ],
  },
  {
    slug: "compress-image-to-100kb",
    category: "image",
    engine: "image",
    preset: {
      kind: "target-size",
      targetBytes: 100 * KB,
      userCanSetTarget: true,
    },
    input: IMAGE_INPUT,
    actionLabel: "Compress image",
    primaryKeyword: "compress image to 100kb",
    secondaryKeywords: [
      "reduce image size to 100kb",
      "scan under 100kb",
      "100kb image compressor",
      "profile picture under 100kb",
    ],
    title: "Compress image to 100KB for scans and ID photos",
    h1: "Compress image to 100KB",
    blurb: "For scans, ID photos and profile pictures",
    metaDescription:
      "Compress an image to 100KB in your browser for document scans, ID photos and profile pictures. The result is checked under 100KB. No upload, no account.",
    shortAnswer:
      "Many forms and portals require a scan under 100KB or a profile picture under 100KB. Pick the image in this 100KB image compressor, keep the 100KB target, and press Compress image to save a checked JPG.",
    howItWorks: [
      "Pick the scan, ID photo or profile picture. The file stays on your device.",
      "To reduce image size to 100kb, keep the target at 100KB. Type another size if the site sets a different limit.",
      "Quality is lowered from 92 toward 60, and the highest value that fits is kept.",
      "If the image is still too big, its pixel size is reduced and the search runs again.",
      "The result is checked against 100KB and shown in a preview. Then download the JPG.",
    ],
    facts: [
      {
        label: "Target size",
        value: "100KB by default. You can type another size",
      },
      {
        label: "Typical use",
        value: "Document scans, ID photos and profile pictures with a 100KB limit",
      },
      { label: "Output format", value: "JPG" },
      {
        label: "Method",
        value: "Quality is tried from 92 down to 60, then pixel size is reduced",
      },
      {
        label: "Transparency",
        value: "Transparent areas of a scan saved as PNG turn white",
      },
      RUNS_LOCALLY,
      IMAGE_MAX_SIZE,
      IMAGE_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I compress a scanned document to 100KB?",
        a: "Pick the scan and keep the 100KB target. The tool keeps the highest JPEG quality that fits, so the text stays as sharp as the size allows.",
      },
      {
        q: "Will the text stay readable in a 100KB scan?",
        a: "Usually. Text needs fewer pixels than a photo, so a clear scan keeps its words at this size. Check the preview before you download.",
      },
      {
        q: "Can I use a 100KB image for an ID or profile picture?",
        a: "Many sites accept a JPG under 100KB for profile pictures. This tool does not know the rules of each site, so check the size and format they ask for.",
      },
      {
        q: "Is my scan sent to a server?",
        a: "No. The compression runs in your browser, so the scan stays on your device until you upload the finished file yourself.",
      },
    ],
    relatedSlugs: [
      "compress-image-to-20kb",
      "compress-image-to-50kb",
      "compress-image-to-200kb",
      "resize-image",
    ],
  },
  {
    slug: "compress-image-to-200kb",
    category: "image",
    engine: "image",
    preset: {
      kind: "target-size",
      targetBytes: 200 * KB,
      userCanSetTarget: true,
    },
    input: IMAGE_INPUT,
    actionLabel: "Compress image",
    primaryKeyword: "compress image to 200kb",
    secondaryKeywords: [
      "reduce image size to 200kb",
      "photo under 200kb for email",
      "200kb image compressor",
      "blog image under 200kb",
    ],
    title: "Compress image to 200KB for web and email uploads",
    h1: "Compress image to 200KB",
    blurb: "For listings and blog images, less resizing needed",
    metaDescription:
      "Compress an image to 200KB in your browser for listings, blog images and email. Photos need less resizing at this size. No upload, no account.",
    shortAnswer:
      "To reduce image size to 200KB for a blog image under 200KB or a photo under 200KB for email, pick the picture, keep the 200KB target, and press Compress image. At 200KB, most photos keep good detail with less resizing.",
    howItWorks: [
      "Pick the listing photo, blog image or upload you need to shrink.",
      "The 200kb image compressor starts the target at 200KB. Type another size if your site or email service sets a different limit.",
      "Quality is tried from 92 down to 60. At this size the best quality often fits without changing the pixel size.",
      "Only images that are still too big get smaller in pixels, and the search runs again.",
      "The file is checked to be under 200KB and shown in a preview. Then download the JPG once it looks right.",
    ],
    facts: [
      {
        label: "Target size",
        value: "200KB by default. You can type another size",
      },
      {
        label: "Typical use",
        value: "Listings, blog images and uploads with a 200KB limit, or photos for email",
      },
      { label: "Output format", value: "JPG" },
      {
        label: "Method",
        value: "Quality comes first, bottoming out at 60. Smaller pixels follow only if needed",
      },
      {
        label: "Transparency",
        value: "A PNG with see-through areas gets a white background",
      },
      RUNS_LOCALLY,
      IMAGE_MAX_SIZE,
      IMAGE_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I compress a photo to 200KB?",
        a: "Pick the photo and keep the 200KB target. Press Compress image. The tool lowers the quality only as far as it needs to, then checks the size before you download.",
      },
      {
        q: "Is 200KB good enough for a photo in an email?",
        a: "For most emails, yes. A 200KB JPG loads quickly and looks fine on a phone screen, though a large print made from it will look softer.",
      },
      {
        q: "Will a blog or listing site accept a 200KB image?",
        a: "Some sites set a 200KB upload limit. If yours does, keep the 200KB target. If it sets a different limit, type that number instead.",
      },
      {
        q: "Does a 200KB image lose much quality?",
        a: "Less than a smaller target would. Most photos keep their detail because the pixel size usually stays the same.",
      },
    ],
    relatedSlugs: [
      "compress-image-to-20kb",
      "compress-image-to-50kb",
      "compress-image-to-100kb",
      "png-to-jpg",
    ],
  },
  {
    slug: "png-to-jpg",
    category: "image",
    engine: "image",
    preset: { kind: "convert", outputFormat: "jpg" },
    input: PNG_INPUT,
    options: [IMAGE_QUALITY],
    actionLabel: "Convert to JPG",
    primaryKeyword: "png to jpg",
    secondaryKeywords: [
      "convert png to jpg",
      "png to jpg converter",
      "save png as jpg",
      "smaller image from png",
    ],
    title: "PNG to JPG converter, free and with no upload",
    h1: "Convert PNG to JPG",
    blurb: "See-through areas turn white, photos shrink a lot",
    metaDescription:
      "Convert PNG to JPG in your browser at the quality you pick. JPG files of photos are usually much smaller. Nothing is uploaded, and no account is needed.",
    shortAnswer:
      "To save PNG as JPG and get a smaller image from PNG, use this browser PNG to JPG converter. Pick the PNG, choose a quality, and press Convert to JPG; see-through areas become white.",
    howItWorks: [
      "Pick a PNG image from your phone or computer. It stays on your device.",
      "Choose a quality: High, Balanced or Lower.",
      "To convert PNG to JPG, the tool draws the picture onto a canvas and saves it as a JPG at that quality.",
      "Any see-through areas are filled with white, because JPG cannot store transparency.",
      "Download the JPG.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Input format", value: "PNG, including screenshots and images with transparent areas" },
      { label: "Output format", value: "JPG" },
      { label: "Quality choices", value: "92 high, 80 balanced or 60 lower. The default is 92" },
      { label: "Transparency", value: "Not kept. See-through areas become white" },
      IMAGE_MAX_SIZE,
      IMAGE_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I convert a PNG to a JPG for free?",
        a: "Pick the PNG on this page and press Convert to JPG. The conversion runs in your browser, so there is no charge and no account to make.",
      },
      {
        q: "Does converting PNG to JPG lower the quality?",
        a: "It can. JPG is a lossy format, so sharp text and flat graphics can look slightly blurred. Photos usually look much the same. The High setting keeps the most detail.",
      },
      {
        q: "Why does my transparent PNG have a white background now?",
        a: "JPG has no transparency, so the tool fills any see-through areas with white. If you need a transparent background, keep the file as a PNG.",
      },
      {
        q: "Why is the JPG so much smaller than the PNG?",
        a: "JPG is lossy, so it can store a photo in far less space than PNG. The difference is usually largest for photos.",
      },
    ],
    relatedSlugs: [
      "jpg-to-png",
      "image-to-webp",
      "compress-image-to-100kb",
      "resize-image",
    ],
  },
  {
    slug: "jpg-to-png",
    category: "image",
    engine: "image",
    preset: { kind: "convert", outputFormat: "png" },
    input: JPG_INPUT,
    actionLabel: "Convert to PNG",
    primaryKeyword: "jpg to png",
    secondaryKeywords: [
      "convert jpg to png",
      "jpg to png converter",
      "jpeg to png",
      "turn a jpeg into png",
    ],
    title: "JPG to PNG converter, free and with no upload",
    h1: "Convert JPG to PNG",
    blurb: "Stores the picture losslessly, old detail stays lost",
    metaDescription:
      "Convert JPG to PNG in your browser. The picture is saved as a PNG, which stores every pixel it is given without further loss. Nothing is uploaded.",
    shortAnswer:
      "To convert JPEG to PNG and turn a JPEG into PNG with this browser JPG to PNG converter, pick the JPEG photo and press Convert to PNG. The image is saved losslessly as PNG, though detail already lost by JPEG compression stays lost.",
    howItWorks: [
      "Pick a JPG or JPEG photo from your device.",
      "The tool draws the picture onto a canvas in your browser.",
      "To convert JPG to PNG, it saves that picture as a PNG. From this point on, nothing more is lost.",
      "The PNG is usually larger than the JPG, because it stores more data.",
      "Download the PNG.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Input format", value: "JPG or JPEG" },
      { label: "Output format", value: "PNG" },
      {
        label: "Quality",
        value: "Lossless from here on. Earlier JPG compression is not undone",
      },
      { label: "File size", value: "Usually larger than the JPG" },
      {
        label: "Transparent background",
        value: "None. A JPG has no transparent areas to keep",
      },
      IMAGE_MAX_SIZE,
      IMAGE_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I convert a JPG to PNG?",
        a: "Pick the JPG on this page and press Convert to PNG. Your browser makes the PNG, and you download it when it is ready.",
      },
      {
        q: "Will converting JPG to PNG improve the picture?",
        a: "No. The PNG keeps what the JPG holds, but detail the JPG already lost does not come back. The new file only stops further loss.",
      },
      {
        q: "Why is my PNG bigger than the JPG?",
        a: "PNG stores every pixel exactly and does not throw data away. That keeps the file larger, especially for photos.",
      },
      {
        q: "Can I make the background of a JPG transparent?",
        a: "Not with this tool. A JPG has no transparent areas, so the PNG has none either.",
      },
    ],
    relatedSlugs: [
      "png-to-jpg",
      "image-to-webp",
      "resize-image",
      "remove-exif",
    ],
  },
  {
    slug: "webp-to-jpg",
    category: "image",
    engine: "image",
    preset: { kind: "convert", outputFormat: "jpg" },
    input: WEBP_INPUT,
    options: [IMAGE_QUALITY],
    actionLabel: "Convert to JPG",
    primaryKeyword: "webp to jpg",
    secondaryKeywords: [
      "convert webp to jpg",
      "webp to jpg converter",
      "save webp as jpg",
      "webp image for upload",
    ],
    title: "WebP to JPG converter, free and with no upload",
    h1: "Convert WebP to JPG",
    blurb: "For older apps and upload forms that refuse WebP",
    metaDescription:
      "Convert WebP to JPG in your browser, so older apps and upload forms accept the picture. Pick the quality. Nothing is uploaded or sent to a server.",
    shortAnswer:
      "To save WebP as JPG for any WebP image for upload, use this WebP to JPG converter. Pick the WebP file, choose a quality, and press Convert to JPG so older apps and upload forms accept it.",
    howItWorks: [
      "To convert WebP to JPG, pick a WebP image, such as one saved from a website.",
      "Choose a JPG quality. High is the default.",
      "The tool draws the picture and saves it as a JPG at that quality.",
      "A see-through area becomes white, because JPG has no transparency.",
      "If the WebP is animated, only its first frame is saved. Download the JPG.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Input format", value: "WebP, including images saved from websites" },
      { label: "Output format", value: "JPG" },
      { label: "Quality choices", value: "92 high, 80 balanced or 60 lower. The default is 92" },
      { label: "Transparency", value: "Not kept. See-through areas become white" },
      { label: "Animation", value: "Only the first frame is saved" },
      IMAGE_MAX_SIZE,
      IMAGE_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I change a WebP image to JPG?",
        a: "Pick the WebP file on this page and press Convert to JPG. The JPG is made in your browser, and you download it when it is done.",
      },
      {
        q: "Why will my WebP file not upload to some sites?",
        a: "Many older apps, editors and upload forms only accept JPG or PNG. Converting the WebP to JPG gives you a file those places can read.",
      },
      {
        q: "Does an animated WebP stay animated?",
        a: "No. The tool saves only the first frame, because a JPG holds one picture.",
      },
      {
        q: "Will the JPG keep the transparent parts of my WebP?",
        a: "No. JPG has no transparency, so see-through areas become white. Keep the original WebP if you need them.",
      },
    ],
    relatedSlugs: [
      "image-to-webp",
      "png-to-jpg",
      "jpg-to-png",
      "compress-image-to-200kb",
    ],
  },
  {
    slug: "image-to-webp",
    category: "image",
    engine: "image",
    preset: { kind: "convert", outputFormat: "webp" },
    input: IMAGE_INPUT,
    options: [IMAGE_QUALITY],
    actionLabel: "Convert to WebP",
    primaryKeyword: "image to webp",
    secondaryKeywords: [
      "convert image to webp",
      "webp converter online",
      "save pictures as webp",
    ],
    title: "Image to WebP converter, free and with no upload",
    h1: "Convert image to WebP",
    blurb: "Keeps transparency, not saved on Safari and iPhone",
    metaDescription:
      "Convert JPG, PNG and other images to WebP in your browser. WebP keeps transparency. Works in Chrome, Edge and Firefox. Nothing is uploaded.",
    shortAnswer:
      "To convert an image to WebP and save pictures as WebP with this WebP converter online, pick the file and press Convert to WebP. Transparency is kept, though Safari, iPhone and iPad cannot save WebP from a canvas and show a message instead.",
    howItWorks: [
      "To convert image to WebP, pick a JPG, PNG, GIF, BMP or AVIF image from your device.",
      "Choose a WebP quality: High, Balanced or Lower.",
      "The tool draws the picture and saves it as WebP at that quality. Transparent areas stay transparent.",
      "On Safari, iPhone and iPad the tool stops and shows a message, because Safari cannot save WebP from a canvas.",
      "Download the WebP file.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Input formats", value: "JPG, PNG, GIF (first frame only), BMP and AVIF" },
      { label: "Output format", value: "WebP" },
      { label: "Quality choices", value: "92 high, 80 balanced or 60 lower. The default is 92" },
      { label: "Transparency", value: "Kept. Transparent areas stay transparent" },
      IMAGE_MAX_SIZE,
      {
        label: "Browsers",
        value: "Chrome and Edge 69 or later, Firefox 105 or later. Safari cannot save WebP",
      },
    ],
    faqs: [
      {
        q: "How do I convert a JPG or PNG to WebP?",
        a: "Pick the image on this page and press Convert to WebP. Your browser makes the WebP file, and you download it when it is ready.",
      },
      {
        q: "Does WebP keep transparent backgrounds?",
        a: "Yes. Transparent areas stay transparent in the WebP, which a JPG cannot do.",
      },
      {
        q: "Why does the tool not work on my iPhone?",
        a: "Safari cannot save WebP from a canvas, which is how the tool makes the file. On Safari, iPhone and iPad the tool shows a message instead of a download. Chrome, Edge or Firefox can make the file.",
      },
      {
        q: "Should I convert my images to WebP?",
        a: "Check where the file is going first. Some older apps and upload forms only accept JPG or PNG.",
      },
    ],
    relatedSlugs: [
      "webp-to-jpg",
      "png-to-jpg",
      "jpg-to-png",
      "compress-image-to-50kb",
    ],
  },
  {
    slug: "svg-to-png",
    category: "image",
    engine: "image",
    preset: { kind: "convert", outputFormat: "png" },
    input: SVG_INPUT,
    options: [SVG_WIDTH],
    actionLabel: "Convert to PNG",
    primaryKeyword: "svg to png",
    secondaryKeywords: [
      "convert svg to png",
      "svg to png converter",
      "svg logo to png",
      "high resolution png from svg",
    ],
    title: "SVG to PNG converter, free and with no upload",
    h1: "Convert SVG to PNG",
    blurb: "Pick 512 to 4096 px wide, redrawn sharp from the SVG",
    metaDescription:
      "Convert SVG to PNG in your browser at 512, 1024, 2048 or 4096 pixels wide. Transparent backgrounds stay transparent. Nothing is uploaded.",
    shortAnswer:
      "To turn an SVG logo to PNG or export a high resolution PNG from SVG, pick the vector file in this SVG to PNG converter, choose a width, and press Convert to PNG. The PNG stays crisp with transparent backgrounds intact.",
    howItWorks: [
      "Pick an SVG logo, icon or drawing from your device.",
      "Choose the PNG width. Pick the size set in the SVG, or 512, 1024, 2048 or 4096 pixels.",
      "To convert SVG to PNG, the tool draws the SVG at that width. The height follows the SVG's proportions.",
      "Transparent areas stay transparent in the PNG.",
      "Download the PNG.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Input format", value: "SVG" },
      { label: "Output format", value: "PNG" },
      {
        label: "Width choices",
        value: "The size set in the SVG, 512, 1024, 2048 or 4096 pixels. The default is 1024 pixels",
      },
      { label: "Transparency", value: "Kept. Transparent areas stay transparent" },
      { label: "Max file size", value: "20 MB" },
      IMAGE_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I convert an SVG to a PNG?",
        a: "Pick the SVG on this page, choose a width, and press Convert to PNG. The PNG is drawn in your browser and is ready to download.",
      },
      {
        q: "Does SVG to PNG lose quality?",
        a: "The conversion does not blur the drawing, because an SVG is drawn fresh at the width you choose. Pick a larger width if you need a bigger PNG.",
      },
      {
        q: "Why do some fonts or images in my SVG look wrong?",
        a: "Fonts that are not installed on your device may not appear. Images linked from other websites inside the SVG may not appear either.",
      },
      {
        q: "Why will my SVG not convert?",
        a: "An SVG with no width, height or viewBox may fail to open. Add those values in an editor, then try again.",
      },
    ],
    relatedSlugs: [
      "png-to-jpg",
      "image-to-webp",
      "resize-image",
      "compress-image-to-20kb",
    ],
  },
  {
    slug: "resize-image",
    category: "image",
    engine: "image",
    preset: { kind: "resize" },
    input: IMAGE_INPUT,
    sizePicker: true,
    actionLabel: "Resize image",
    primaryKeyword: "resize image online",
    secondaryKeywords: [
      "change image size",
      "resize photo in pixels",
      "make image smaller in pixels",
      "image resizer",
      "image pixel resizer",
    ],
    title: "Resize image online, free and with no upload",
    h1: "Resize image online",
    blurb: "Type pixel width and height, or half or quarter size",
    metaDescription:
      "Resize an image online in pixels, right in your browser. Type a width and height, or use half or quarter size. Nothing is uploaded and no account is needed.",
    shortAnswer:
      "To change image size, resize photo in pixels, or make image smaller in pixels, pick the file in this browser image resizer, enter a width and height, and press Resize image. Proportions stay locked unless turned off.",
    howItWorks: [
      "Pick an image. The page shows a preview and the original size in pixels.",
      "Type a width or a height. Keep proportions is on by default, so the other side fills in by itself.",
      "Or press Half size or Quarter size to fill both fields at once.",
      "Press Resize image. This image pixel resizer redraws the picture at the new size in your browser.",
      "Download the resized image.",
    ],
    facts: [
      RUNS_LOCALLY,
      {
        label: "Output format",
        value: "JPG, PNG and WebP keep their format. Other formats are saved as JPG",
      },
      { label: "Quality", value: "JPG and WebP are saved at quality 90" },
      { label: "Largest side", value: "12000 pixels" },
      { label: "Total pixels", value: "About 16 million pixels" },
      {
        label: "Proportions",
        value: "Kept by default. Turn off Keep proportions to set width and height separately",
      },
      IMAGE_MAX_SIZE,
      IMAGE_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I resize an image in pixels?",
        a: "Pick the image, type a width or height in pixels, and press Resize image. With Keep proportions on, the other side is worked out for you.",
      },
      {
        q: "Will enlarging an image make it sharper?",
        a: "No. Making a picture larger than the original does not add detail, so it can look soft.",
      },
      {
        q: "Does resizing keep the image format?",
        a: "JPG, PNG and WebP keep their format. Other formats are saved as JPG. JPG and WebP files are saved at quality 90.",
      },
      {
        q: "What is the largest size I can resize to?",
        a: "The longest side can be up to 12000 pixels, and the total can be about 16 million pixels. Sizes above those limits are not allowed.",
      },
    ],
    relatedSlugs: [
      "compress-image-to-100kb",
      "compress-image-to-200kb",
      "png-to-jpg",
      "remove-exif",
    ],
  },
  {
    slug: "compress-multiple-images",
    category: "image",
    engine: "image",
    preset: {
      kind: "target-size",
      targetBytes: 100 * KB,
      userCanSetTarget: true,
    },
    input: BATCH_IMAGES_INPUT,
    batch: true,
    actionLabel: "Compress images",
    primaryKeyword: "compress multiple images",
    secondaryKeywords: [
      "bulk image compressor",
      "batch compress images",
      "compress images at once",
      "reduce size of multiple photos",
    ],
    title: "Compress multiple images at once, free and no upload",
    h1: "Compress multiple images",
    blurb: "Up to 50 photos at once, each under your target",
    metaDescription:
      "Compress multiple images at once in your browser. Pick up to 50 photos, set a target like 100KB, and download them all in one ZIP. Nothing is uploaded.",
    shortAnswer:
      "To compress multiple images, pick up to 50 photos, keep the 100KB target or type your own, and press Compress images. Each image is compressed to fit under the target in your browser, and all of them download together in one ZIP.",
    howItWorks: [
      "Pick up to 50 images, or drop them all at once. This bulk image compressor reads them on your device.",
      "Keep the 100KB target or type the size each image must fit under.",
      "Press Compress images. To batch compress images, the tool works on one image at a time. It lowers JPEG quality first, then the size in pixels, until each one fits.",
      "Download one ZIP with every compressed image inside. The page says how many fit under the target.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Images at once", value: "Up to 50. For more, run a second batch" },
      { label: "Target size", value: "100KB per image by default. You can type another size" },
      { label: "Output", value: "One ZIP file with a JPG for each image" },
      {
        label: "Method",
        value: "Quality is lowered first, down to 60. Then the picture shrinks in pixels",
      },
      { label: "Max file size", value: "50 MB per image on a computer, 30 MB on a phone" },
      IMAGE_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I compress multiple images at once?",
        a: "Pick or drop all the images here, keep the 100KB target or type your own, and press Compress images. You can compress images at once instead of one by one, and you get one ZIP with all of them.",
      },
      {
        q: "How many images can I compress at once?",
        a: "Up to 50 in one batch. Each image can be up to 50 MB on a computer and 30 MB on a phone. For more, run a second batch.",
      },
      {
        q: "How do I reduce size of multiple photos for a form or website?",
        a: "Set the target to the size the site asks for, such as 100KB or 200KB. Every photo is checked against that target, and the page tells you if any is still over.",
      },
      {
        q: "Are my images uploaded?",
        a: "No. Every image is compressed in your browser, one after another, so none of them is sent to a server.",
      },
      {
        q: "Why is the ZIP about the same size as the images inside?",
        a: "The images are already compressed JPGs, so the ZIP stores them as they are. Its size is the total of the images inside.",
      },
    ],
    relatedSlugs: [
      "compress-image",
      "compress-image-to-100kb",
      "resize-multiple-images",
      "image-to-pdf",
    ],
    updatedAt: "2026-12-02",
  },
  {
    slug: "resize-multiple-images",
    category: "image",
    engine: "image",
    preset: { kind: "resize" },
    input: BATCH_IMAGES_INPUT,
    batch: true,
    options: [
      {
        id: "longest",
        label: "Longest side",
        choices: [
          { value: "3840", label: "3840 pixels, 4K" },
          { value: "2560", label: "2560 pixels" },
          { value: "1920", label: "1920 pixels, full HD" },
          { value: "1280", label: "1280 pixels" },
          { value: "1080", label: "1080 pixels, social posts" },
          { value: "800", label: "800 pixels" },
          { value: "640", label: "640 pixels, small" },
        ],
        defaultValue: "1920",
      },
    ],
    actionLabel: "Resize images",
    primaryKeyword: "resize multiple images",
    secondaryKeywords: [
      "bulk image resizer",
      "batch resize images",
      "resize photos at once",
      "make many images smaller",
    ],
    title: "Resize multiple images at once, free and no upload",
    h1: "Resize multiple images",
    blurb: "Set the longest side, up to 50 images at once",
    metaDescription:
      "Resize multiple images at once in your browser. Pick up to 50 photos, choose the longest side in pixels, and download them all in one ZIP. No upload.",
    shortAnswer:
      "To resize multiple images, pick up to 50 photos, choose how long the longest side should be, such as 1920 pixels, and press Resize images. Each one keeps its proportions, and all of them download together in one ZIP.",
    howItWorks: [
      "Drop in a folder's worth of photos, up to 50. This bulk image resizer opens each one on your device.",
      "Choose the longest side, such as 1920 pixels for full HD or 1080 pixels for social posts.",
      "Press Resize images. To batch resize images, each one is scaled so its longest side matches, with its proportions kept.",
      "Images already smaller than that keep their size. Nothing is enlarged.",
      "Download one ZIP with every resized image inside.",
    ],
    facts: [
      RUNS_LOCALLY,
      {
        label: "Images at once",
        value: "Up to 50 per batch, so you can resize photos at once instead of one by one",
      },
      { label: "Longest side", value: "640 to 3840 pixels. The default is 1920 pixels" },
      { label: "Proportions", value: "Kept. Pictures are never stretched or enlarged" },
      {
        label: "Output",
        value: "One ZIP. JPG, PNG and WebP keep their format. Other formats are saved as JPG",
      },
      { label: "Quality", value: "JPG and WebP are saved at quality 90" },
      { label: "Max file size", value: "50 MB per image on a computer, 30 MB on a phone" },
      IMAGE_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I resize multiple images at once?",
        a: "Pick or drop all the images, choose the longest side, and press Resize images. You get one ZIP with every image resized.",
      },
      {
        q: "Will my photos be stretched?",
        a: "No. Each image is scaled by the same amount on both sides, so a tall photo stays tall and a wide one stays wide.",
      },
      {
        q: "What size should I pick to make many images smaller for the web?",
        a: "1920 pixels suits full screen pictures on most sites. 1280 pixels or less gives smaller files for blogs and email.",
      },
      {
        q: "Are my images uploaded?",
        a: "No. Every image is resized in your browser, one after another, so none of them is sent to a server.",
      },
    ],
    relatedSlugs: ["resize-image", "compress-multiple-images", "compress-image", "crop-image"],
    updatedAt: "2026-12-02",
  },
  {
    slug: "remove-exif",
    category: "image",
    engine: "image",
    preset: { kind: "strip-metadata" },
    input: IMAGE_INPUT,
    actionLabel: "Remove metadata",
    primaryKeyword: "remove exif",
    secondaryKeywords: [
      "remove exif data",
      "strip photo metadata",
      "remove gps from photo",
      "delete location from photo",
      "remove metadata from image",
    ],
    title: "Remove EXIF data from photos, free and with no upload",
    h1: "Remove EXIF data from a photo",
    blurb: "Strips GPS location, date and camera model",
    metaDescription:
      "Remove EXIF data from a photo in your browser, including the GPS location, date and camera model. The picture is kept and nothing is uploaded.",
    shortAnswer:
      "To remove EXIF data and remove metadata from image files, pick the picture and press Remove metadata. You can remove GPS from photo files and delete location from photo headers without re-encoding JPG or PNG pixels.",
    howItWorks: [
      "Pick a photo from your phone or computer. It stays on your device.",
      "To strip photo metadata, the tool looks for the metadata blocks inside the file, such as EXIF.",
      "For JPG and PNG, those blocks are cut out and the picture data is left unchanged.",
      "A JPG stored sideways is redrawn upright at quality 95, so the photo does not turn.",
      "Download the cleaned file.",
    ],
    facts: [
      RUNS_LOCALLY,
      {
        label: "What is removed",
        value: "EXIF, XMP, IPTC and comments from JPG. Text, EXIF and time chunks from PNG",
      },
      {
        label: "What is kept",
        value: "The picture and the color profile, so colors look the same",
      },
      {
        label: "Quality",
        value: "Unchanged for JPG and PNG. A sideways JPG is redrawn at quality 95",
      },
      {
        label: "Other formats",
        value: "WebP and other formats are redrawn, which also removes the metadata",
      },
      IMAGE_MAX_SIZE,
      IMAGE_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I remove the location from a photo?",
        a: "Pick the photo and press Remove metadata. The GPS location is stored in the EXIF data, so it is removed along with the rest of that data.",
      },
      {
        q: "Does removing EXIF data change the photo?",
        a: "For JPG and PNG, no. The metadata is cut out and the picture is left as it was. A JPG stored sideways is the one exception, because it is redrawn upright at quality 95.",
      },
      {
        q: "What does EXIF data include?",
        a: "EXIF can include the GPS location where a photo was taken, the date and time, and the camera or phone model.",
      },
      {
        q: "Is my photo uploaded when I remove the metadata?",
        a: "No. Your browser does the work, so the photo and its location are never sent to a server.",
      },
    ],
    relatedSlugs: [
      "resize-image",
      "png-to-jpg",
      "webp-to-jpg",
      "jpg-to-png",
    ],
  },
  {
    slug: "heic-to-jpg",
    category: "image",
    engine: "image",
    preset: { kind: "convert", outputFormat: "jpg" },
    input: HEIC_INPUT,
    options: [IMAGE_QUALITY],
    actionLabel: "Convert to JPG",
    primaryKeyword: "heic to jpg",
    secondaryKeywords: [
      "convert iphone photo to jpg",
      "heic to jpg converter",
      "open heic photo on windows",
      "heic image converter",
    ],
    title: "Convert HEIC to JPG online, with no upload",
    h1: "Convert HEIC to JPG",
    blurb: "Open iPhone photos on Windows and in upload forms",
    metaDescription:
      "Convert an iPhone HEIC photo to a JPG in your browser. Choose the JPG quality and download the file. Your photo is not sent to a server.",
    shortAnswer:
      "To convert iPhone photo to JPG and open HEIC photo on Windows, use this browser HEIC to JPG converter. Pick the HEIC file, choose a quality, and press Convert to JPG.",
    howItWorks: [
      "Pick a HEIC or HEIF photo from your iPhone or computer.",
      "Choose a JPG quality: 92 for the largest file, 80 balanced, or 60 for the smallest.",
      "Press Convert to JPG. This heic image converter decodes the photo in your browser.",
      "The photo is turned the right way up before it is saved.",
      "Download the JPG file when the conversion is done.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Input", value: "HEIC or HEIF photos, such as those saved by an iPhone" },
      { label: "Output", value: "JPG" },
      {
        label: "Quality",
        value: "92 for the largest file, 80 balanced, or 60 for the smallest file",
      },
      {
        label: "Decoding",
        value: "Safari reads HEIC itself. Other browsers download a decoder when the first photo is converted",
      },
      {
        label: "Several pictures",
        value: "A HEIC file that holds several pictures gives the main one",
      },
      {
        label: "Live Photos",
        value: "The video part of a Live Photo is not included",
      },
      IMAGE_MAX_SIZE,
      IMAGE_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I convert a HEIC photo to JPG?",
        a: "Pick the HEIC photo, choose a quality, and press Convert to JPG. Download the JPG when the conversion is done.",
      },
      {
        q: "Why does my iPhone photo not open on Windows?",
        a: "iPhones save photos as HEIC by default. Many Windows apps, websites and upload forms cannot open HEIC, so a JPG copy is easier to use.",
      },
      {
        q: "Can I convert several HEIC photos at once?",
        a: "No. The tool converts one photo at a time, so repeat the steps for each picture.",
      },
      {
        q: "Does the JPG keep the photo's orientation?",
        a: "Yes. The photo is turned the right way up before it is saved, so it does not come out sideways.",
      },
    ],
    relatedSlugs: [
      "png-to-jpg",
      "webp-to-jpg",
      "compress-image-to-200kb",
      "remove-exif",
    ],
  },
  {
    slug: "crop-image",
    category: "image",
    engine: "image",
    preset: { kind: "crop" },
    input: IMAGE_INPUT,
    cropPicker: true,
    actionLabel: "Crop image",
    primaryKeyword: "crop image online",
    secondaryKeywords: [
      "crop photo online",
      "cut out part of image",
      "crop picture to square",
      "crop image to pixel size",
    ],
    title: "Crop image online, with no upload",
    h1: "Crop image online",
    blurb: "Pick square or 16:9 shapes, or type exact pixels",
    metaDescription:
      "Crop an image online in your browser. Drag the box, pick a shape such as square or 16:9, or type exact pixel values. Your picture stays on your device.",
    shortAnswer:
      "To crop photo online, cut out part of image, or crop picture to square, pick the file, drag the box over the area to keep, and press Crop image. Pixels inside the box keep their original scale.",
    howItWorks: [
      "Pick an image. The page shows it with a crop box on top.",
      "Drag the box to move it, or drag a corner to resize it.",
      "Choose a shape: free, 1:1 square, 4:3, 3:4, 16:9 or 9:16.",
      "To crop image to pixel size, type the left, top, width and height in pixels for an exact box.",
      "Press Crop image, then download the result.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Shapes", value: "Free, 1:1 square, 4:3, 3:4, 16:9 or 9:16" },
      {
        label: "Exact size",
        value: "Left, top, width and height can be typed in pixels",
      },
      {
        label: "Keyboard",
        value: "Arrow keys move the box. Plus and minus keys resize it",
      },
      {
        label: "Output format",
        value: "JPG, PNG and WebP keep their format. Other formats come out as JPG",
      },
      { label: "Quality", value: "JPG and WebP are saved at quality 92" },
      {
        label: "Scaling",
        value: "None. The pixels inside the box keep their original size",
      },
      IMAGE_MAX_SIZE,
      IMAGE_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I crop a picture to a square?",
        a: "Choose the 1:1 square shape, then drag the box over the part you want to keep. Press Crop image to save it.",
      },
      {
        q: "Will cropping make my image smaller in pixels?",
        a: "The pixels inside the box keep their original size, so the output has the size of the box in pixels. Nothing is scaled up or down.",
      },
      {
        q: "Which formats stay the same after cropping?",
        a: "Cropped JPG, PNG and WebP files stay in their own format. Other formats come out as JPG files.",
      },
      {
        q: "Can I type exact pixel values for the crop?",
        a: "Yes. Type the left, top, width and height in pixels, and the box moves and resizes to match the numbers you enter.",
      },
    ],
    relatedSlugs: [
      "resize-image",
      "resize-photo-for-passport",
      "compress-image-to-100kb",
      "remove-exif",
    ],
  },
  {
    slug: "image-to-pdf",
    category: "image",
    engine: "image",
    preset: { kind: "pdf", operation: "from-images" },
    input: IMAGES_INPUT,
    options: [PDF_PAGE],
    actionLabel: "Make PDF",
    primaryKeyword: "image to pdf",
    secondaryKeywords: [
      "jpg to pdf",
      "photos to pdf",
      "combine images into pdf",
      "png to pdf",
    ],
    title: "Image to PDF online, with no upload",
    h1: "Convert image to PDF",
    blurb: "One image per page, set to A4, US Letter or image size",
    metaDescription:
      "Turn one image or several into a PDF, one image per page. Set the page order and choose A4, US Letter or the image's own shape. Made in your browser.",
    shortAnswer:
      "To convert JPG to PDF, PNG to PDF, or turn multiple photos to PDF, pick one or more images, arrange their order, and press Make PDF. Each image becomes one page built in your browser.",
    howItWorks: [
      "Pick one image or several to combine images into PDF. They appear in a list.",
      "Use Move up and Move down to set the page order, or Remove to drop an image from the list.",
      "Add more files with the Add more files button if you need them.",
      "Choose the page size: the image's own shape, A4 or US Letter.",
      "Press Make PDF and download the file.",
    ],
    facts: [
      RUNS_LOCALLY,
      {
        label: "Input",
        value: "JPG, PNG, WebP, HEIC and other common image formats",
      },
      { label: "Output", value: "One PDF with one image per page" },
      {
        label: "Page size",
        value: "Same shape as each image, A4 or US Letter",
      },
      {
        label: "Page layout",
        value: "On A4 and US Letter the image is centered with a margin. Wide images turn the page sideways",
      },
      {
        label: "Image quality",
        value: "Images are stored as JPG at quality 90. Very large images are reduced to 3000 pixels on the long side",
      },
      {
        label: "Limit",
        value: "Up to 50 images, 50 MB each on a computer and 30 MB each on a phone",
      },
      IMAGE_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I put several images into one PDF?",
        a: "Pick the images together, then put them in order with Move up and Move down. Press Make PDF, and each image becomes one page in the order shown.",
      },
      {
        q: "Can I change the page size?",
        a: "Yes. Choose the image's own shape, A4 or US Letter. On A4 and US Letter the image is centered with a margin.",
      },
      {
        q: "How many images can I add?",
        a: "Up to 50 images. Each image can be up to 50 MB on a computer or 30 MB on a phone.",
      },
      {
        q: "Does the PDF lose image quality?",
        a: "Images are stored as JPG at quality 90 inside the PDF. Very large images are first reduced to 3000 pixels on the long side.",
      },
    ],
    relatedSlugs: [
      "compress-image-to-200kb",
      "png-to-jpg",
      "heic-to-jpg",
      "resize-image",
    ],
  },
  {
    slug: "favicon-generator",
    category: "image",
    engine: "image",
    preset: { kind: "favicon" },
    input: FAVICON_INPUT,
    actionLabel: "Make favicon",
    primaryKeyword: "favicon generator",
    secondaryKeywords: [
      "make favicon from logo",
      "favicon.ico maker",
      "website icon generator",
      "apple touch icon generator",
    ],
    title: "Favicon generator, with a ZIP of site icons",
    h1: "Favicon generator",
    blurb: "favicon.ico and app icons in a ZIP, with HTML tags",
    metaDescription:
      "Make a favicon.ico, Apple touch icon and web app icons from one square logo. Download them as a ZIP with the HTML tags to paste into your page head.",
    shortAnswer:
      "Use this favicon.ico maker, Apple touch icon generator and website icon generator by picking a square logo and pressing Make favicon. It outputs a ZIP with all icon sizes and the HTML tags for your head.",
    howItWorks: [
      "To make favicon from logo, pick the logo as a PNG, SVG, JPG or WebP file. A square picture works best.",
      "The tool draws each icon size in your browser.",
      "Press Make favicon to build the ZIP.",
      "Open the text file and paste its tags into the head of your pages.",
      "Download the ZIP file.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Input", value: "A square logo as PNG, SVG, JPG or WebP" },
      {
        label: "What is in the ZIP",
        value: "favicon.ico with 16, 32 and 48 pixel sizes, apple-touch-icon.png at 180 pixels, icon-192.png, icon-512.png, site.webmanifest, and a text file with the HTML tags for the page head",
      },
      {
        label: "Picture that is not square",
        value: "Centered with see-through space around it. It is not stretched",
      },
      {
        label: "Apple touch icon",
        value: "Has a white background, because iPhones do not show transparency there",
      },
      {
        label: "Small sizes",
        value: "A simple, bold logo reads best at 16 pixels",
      },
      IMAGE_MAX_SIZE,
      IMAGE_BROWSERS,
    ],
    faqs: [
      {
        q: "Do I need to make each icon size myself?",
        a: "No. One logo is enough, and the tool makes each size from it.",
      },
      {
        q: "Why does my logo have space around it?",
        a: "A picture that is not square is centered with see-through space around it, so it is not stretched. A square logo avoids the extra space.",
      },
      {
        q: "Why is the Apple touch icon white behind my logo?",
        a: "iPhones do not show transparency in that icon, so the tool adds a white background to it.",
      },
      {
        q: "Which logo works best for a small favicon?",
        a: "A simple, bold logo reads best at 16 pixels. Fine lines and small text are hard to see at that size.",
      },
    ],
    relatedSlugs: [
      "svg-to-png",
      "png-to-jpg",
      "image-to-webp",
      "resize-image",
    ],
  },
  {
    slug: "resize-photo-for-passport",
    category: "image",
    engine: "image",
    preset: { kind: "crop", specs: "passport" },
    input: IMAGE_INPUT,
    cropPicker: true,
    actionLabel: "Make passport photo",
    primaryKeyword: "passport photo resize",
    secondaryKeywords: [
      "passport photo size online",
      "uk passport photo online",
      "canada passport photo size",
      "crop passport photo",
    ],
    title: "Passport photo resize for UK and Canada online",
    h1: "Passport photo resize",
    blurb: "UK and Canada online passport sizes, or a custom size",
    metaDescription:
      "Crop and resize a photo to a UK or Canada online passport size in your browser. Or type a custom size. Check the official page for the rules.",
    shortAnswer:
      "To crop passport photo dimensions to a UK passport photo online or a Canada passport photo size, pick a preset or Custom size, frame your head and shoulders, and press Make passport photo for a compliant JPG.",
    howItWorks: [
      "Choose a preset for your passport photo size online: UK passport online application or Canada passport online renewal. Or choose Custom size.",
      "Pick your photo. A crop box in the right shape appears on it.",
      "Drag the box so the head and shoulders are inside it.",
      "Press Make passport photo. The tool crops the photo and resizes it to the preset's pixel size.",
      "Download the JPG, then check the official page before you apply.",
    ],
    facts: [
      specFact("ukPassport"),
      specFact("canadaPassport"),
      {
        label: "Custom size",
        value: "Type any width, height and maximum file size",
      },
      {
        label: "What it does not check",
        value: "Background, lighting, expression and head size. Follow the official page for those",
      },
      { label: "Output", value: "JPG" },
      RUNS_LOCALLY,
      IMAGE_MAX_SIZE,
      IMAGE_BROWSERS,
    ],
    faqs: [
      {
        q: "Will the tool check my passport photo against the rules?",
        a: "No. It only crops and resizes the photo. It cannot check the background, lighting, expression or head size, so read the official page before you apply.",
      },
      {
        q: "Why are only two passport presets included?",
        a: "Only the UK and Canada presets are included for now, because their rules were confirmed on the official pages. For any other form, use Custom size and type the numbers from the page you are applying through.",
      },
      {
        q: "Does the tool change the background or lighting?",
        a: "No. The photo is cropped and resized only, so the background, lighting and face are not changed.",
      },
      {
        q: "Is the saved file a JPG?",
        a: "Yes. The result is a JPG whose file size falls inside the range of the preset or custom size you chose.",
      },
    ],
    relatedSlugs: [
      "resize-photo-and-signature",
      "crop-image",
      "compress-image-to-50kb",
      "resize-image",
    ],
  },
  {
    slug: "resize-photo-and-signature",
    category: "image",
    engine: "image",
    preset: { kind: "crop", specs: "form" },
    input: IMAGE_INPUT,
    cropPicker: true,
    actionLabel: "Resize for form",
    primaryKeyword: "resize photo and signature",
    secondaryKeywords: [
      "resize photo and signature for form",
      "upsc photo resize",
      "signature image size online",
      "resize signature for online form",
      "photo size for online application",
    ],
    title: "Resize photo and signature for form online",
    h1: "Resize photo and signature for form",
    blurb: "Photo and scanned signature to a form's size range",
    metaDescription:
      "Resize a photo and a scanned signature for an online application form, to the pixel size and file size range the form asks for. Done in your browser.",
    shortAnswer:
      "To resize photo and signature for form uploads, including UPSC photo resize, photo size for online application portals, and signature image size online limits, pick a preset or Custom size, crop the area, and save a checked JPG.",
    howItWorks: [
      "Choose a preset: UPSC online application photograph or UPSC online application signature. Or choose Custom size.",
      "Pick the photo and drag the crop box over the face.",
      "Press Resize for form. The tool resizes that part and saves a JPG.",
      "To resize signature for online form, repeat the steps for the signature, one picture at a time.",
      "Check the size and file size against your form's instructions.",
    ],
    facts: [
      specFact("upscPhoto"),
      specFact("upscSignature"),
      {
        label: "Custom size",
        value: "Type the width, height and maximum file size from your form's notice",
      },
      { label: "Output", value: "JPG" },
      {
        label: "Signing tip",
        value: "Use a dark pen so the strokes show clearly after resizing",
      },
      RUNS_LOCALLY,
      IMAGE_MAX_SIZE,
      IMAGE_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I resize a photo for an online form?",
        a: "Pick the photo, choose a preset or Custom size, and drag the crop box over the face. Press Resize for form to save a JPG inside the file size range.",
      },
      {
        q: "Can I resize the signature with the same settings?",
        a: "Choose the UPSC signature preset for a signature. Do the photo and the signature one after the other, because each one needs its own crop.",
      },
      {
        q: "What if my form is not listed as a preset?",
        a: "Choose Custom size and type the width, height and maximum file size from your form's own notice. Form rules change with each notification, so presets are not kept for every form.",
      },
      {
        q: "Does the tool check that my signature is valid?",
        a: "No. It only crops and resizes the picture. It does not check the signature, the photo or the form rules, so read the notice before you submit.",
      },
    ],
    relatedSlugs: [
      "resize-photo-for-passport",
      "crop-image",
      "compress-image-to-20kb",
      "resize-image",
    ],
  },
  {
    slug: "compress-image",
    category: "image",
    engine: "image",
    preset: {
      kind: "target-size",
      targetBytes: 500 * KB,
      userCanSetTarget: true,
    },
    input: IMAGE_INPUT,
    actionLabel: "Compress image",
    primaryKeyword: "compress image",
    secondaryKeywords: [
      "image compressor online",
      "reduce image file size",
      "shrink photo size",
      "compress photo to 500kb",
    ],
    title: "Compress image online to any KB size, no upload",
    h1: "Compress image",
    blurb: "Set any KB target, defaults to 500 KB for web photos",
    metaDescription:
      "Compress an image in your browser to 500 KB or any size you type. Quality drops before pixel dimensions are reduced. Nothing is uploaded.",
    shortAnswer:
      "To reduce image file size or shrink photo size with this browser image compressor online, pick a picture, keep the 500 KB default to compress photo to 500KB or type your own KB target, and press Compress image.",
    howItWorks: [
      "Pick a JPG, PNG, WebP or HEIC photo from your phone or computer.",
      "Keep the 500 KB default target or type the exact KB cap your site requires.",
      "The worker tests JPEG quality steps between 92 and 60 to preserve sharpness.",
      "Only if the photo still exceeds your target at quality 60 does it downscale pixel dimensions and check again.",
      "Preview the compressed JPG and download it directly from your browser.",
    ],
    facts: [
      {
        label: "Target size",
        value: "500 KB by default. Type any KB limit you need",
      },
      {
        label: "Typical use",
        value: "High-resolution web uploads, portfolio photos and email attachments",
      },
      { label: "Output format", value: "JPG" },
      {
        label: "Compression order",
        value: "Tests JPEG quality from 92 down to 60 before scaling width or height",
      },
      RUNS_LOCALLY,
      IMAGE_MAX_SIZE,
      IMAGE_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I compress an image without making it blurry?",
        a: "Start with a target like 500 KB so the tool only adjusts JPEG quality while keeping your original pixel width and height.",
      },
      {
        q: "Can I type a custom KB limit instead of 500 KB?",
        a: "Yes. Edit the KB box to any target you need, or use the dedicated 20 KB, 50 KB, 100 KB or 200 KB pages.",
      },
      {
        q: "What happens to transparent PNG backgrounds?",
        a: "Because target-size compression outputs a JPG, any transparent background pixels are filled with solid white.",
      },
    ],
    relatedSlugs: [
      "compress-image-to-200kb",
      "compress-image-to-100kb",
      "resize-image",
      "image-to-webp",
    ],
  },
  {
    slug: "heic-to-png",
    category: "image",
    engine: "image",
    preset: { kind: "convert", outputFormat: "png" },
    input: HEIC_INPUT,
    actionLabel: "Convert to PNG",
    primaryKeyword: "heic to png",
    secondaryKeywords: [
      "convert heic to png",
      "iphone photo to png",
      "lossless heic converter",
      "heif to png",
    ],
    title: "Convert HEIC to PNG lossless, free and no upload",
    h1: "Convert HEIC to PNG",
    blurb: "Lossless PNG output from iPhone HEIC and HEIF photos",
    metaDescription:
      "Convert HEIC or HEIF photos to lossless PNG in your browser. Keeps full pixel detail without JPEG compression artifacts. Nothing is uploaded.",
    shortAnswer:
      "To convert HEIC to PNG or turn an iPhone photo to PNG with this lossless HEIC converter, pick your HEIC or HEIF to PNG source file and press Convert to PNG.",
    howItWorks: [
      "Select a HEIC or HEIF picture from your iPhone, iPad or computer.",
      "Safari opens HEIC natively, while Chrome, Edge and Firefox load an on-device HEIC decoder.",
      "The picture is rotated upright using its orientation metadata before drawing.",
      "Press Convert to PNG to save a lossless PNG file with no extra JPEG artifacts.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Input format", value: "HEIC or HEIF photos" },
      { label: "Output format", value: "PNG, lossless compression" },
      {
        label: "Why PNG instead of JPG",
        value: "Avoids re-compressing pixels with lossy JPEG blocks when editing later",
      },
      IMAGE_MAX_SIZE,
      IMAGE_BROWSERS,
    ],
    faqs: [
      {
        q: "Why convert HEIC to PNG instead of JPG?",
        a: "PNG saves every decoded pixel losslessly, which is helpful if you plan to edit text, graphics or photos further without adding JPEG compression artifacts.",
      },
      {
        q: "Why is the output PNG larger than the original HEIC?",
        a: "HEIC uses modern lossy compression while PNG stores uncompressed pixel data losslessly, so a PNG copy from a camera photo is larger on disk.",
      },
      {
        q: "Are my iPhone HEIC photos sent to any server?",
        a: "No. Decoding and PNG encoding run inside a Web Worker on your own device.",
      },
    ],
    relatedSlugs: [
      "heic-to-jpg",
      "png-to-jpg",
      "remove-exif",
      "resize-image",
    ],
  },
  {
    slug: "png-to-webp",
    category: "image",
    engine: "image",
    preset: { kind: "convert", outputFormat: "webp" },
    input: PNG_INPUT,
    options: [IMAGE_QUALITY],
    actionLabel: "Convert to WebP",
    primaryKeyword: "png to webp",
    secondaryKeywords: [
      "convert png to webp",
      "transparent png to webp",
      "smaller webp from png",
      "optimize png for web",
    ],
    title: "Convert PNG to WebP with transparency, no upload",
    h1: "Convert PNG to WebP",
    blurb: "Shrinks PNG screenshots while keeping transparency",
    metaDescription:
      "Convert PNG to WebP in your browser while preserving transparent backgrounds. Ideal to shrink screenshots and UI graphics for fast websites.",
    shortAnswer:
      "To convert PNG to WebP and optimize PNG for web speed, pick your PNG file, choose a quality level, and press Convert to WebP to get a smaller WebP from PNG that preserves transparent PNG to WebP alpha channels.",
    howItWorks: [
      "Choose a PNG screenshot, logo or graphic from your device.",
      "Pick High (92), Balanced (80) or Lower (60) WebP quality.",
      "The canvas worker encodes the image as WebP while keeping alpha transparency intact.",
      "Download the WebP file for faster website page loads.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Input format", value: "PNG" },
      { label: "Output format", value: "WebP with alpha transparency" },
      { label: "Quality choices", value: "92 high, 80 balanced or 60 lower" },
      {
        label: "Browser support",
        value: "Chrome, Edge and Firefox save WebP directly. Safari cannot encode WebP from a canvas",
      },
      IMAGE_MAX_SIZE,
    ],
    faqs: [
      {
        q: "Does converting PNG to WebP preserve transparent backgrounds?",
        a: "Yes. WebP supports full alpha transparency just like PNG, so logos and cutouts keep their transparent edges.",
      },
      {
        q: "How much smaller is WebP compared to PNG?",
        a: "Lossy WebP at quality 80 or 92 is often several times smaller than a 24-bit PNG screenshot, helping pages load faster.",
      },
      {
        q: "Why does Safari show a message instead of converting?",
        a: "Safari does not allow OffscreenCanvas to export WebP images. Use Chrome, Edge or Firefox to save WebP files locally.",
      },
    ],
    relatedSlugs: [
      "webp-to-png",
      "jpg-to-webp",
      "image-to-webp",
      "png-to-jpg",
    ],
  },
  {
    slug: "jpg-to-webp",
    category: "image",
    engine: "image",
    preset: { kind: "convert", outputFormat: "webp" },
    input: JPG_INPUT,
    options: [IMAGE_QUALITY],
    actionLabel: "Convert to WebP",
    primaryKeyword: "jpg to webp",
    secondaryKeywords: [
      "convert jpg to webp",
      "jpeg to webp converter",
      "reduce photo size with webp",
      "webp for websites",
    ],
    title: "Convert JPG to WebP for faster websites, no upload",
    h1: "Convert JPG to WebP",
    blurb: "Smaller web photos from JPEG in Chrome, Edge and Firefox",
    metaDescription:
      "Convert JPG or JPEG photos to WebP in your browser. Reduce photo file sizes for faster web pages with no server upload.",
    shortAnswer:
      "To convert JPG to WebP and reduce photo size with WebP for websites, pick a JPEG photo in this JPEG to WebP converter, choose a quality setting, and press Convert to WebP.",
    howItWorks: [
      "Select a JPG or JPEG photograph from your computer or phone.",
      "Pick a WebP quality setting: 92 high, 80 balanced or 60 lower.",
      "Your browser decodes the JPEG at the right orientation and re-encodes it as WebP.",
      "Save the smaller WebP image to publish on your site.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Input format", value: "JPG or JPEG" },
      { label: "Output format", value: "WebP" },
      { label: "Quality choices", value: "92 high, 80 balanced or 60 lower" },
      {
        label: "Browser support",
        value: "Chrome, Edge and Firefox. Safari cannot export WebP from a canvas",
      },
      IMAGE_MAX_SIZE,
    ],
    faqs: [
      {
        q: "Should I convert JPG photos to WebP for my website?",
        a: "Yes. Every modern browser can display WebP, and WebP typically stores the same visual quality in fewer bytes than JPEG.",
      },
      {
        q: "Which quality setting works best for web photos?",
        a: "Quality 80 balanced usually gives a sharp reduction in bytes with very little visible difference on product or blog photos.",
      },
      {
        q: "Can I convert JPG to WebP on an iPhone?",
        a: "Not on iOS browsers, because WebKit does not support encoding WebP from canvas yet. Use Chrome, Edge or Firefox on desktop or Android.",
      },
    ],
    relatedSlugs: [
      "png-to-webp",
      "webp-to-jpg",
      "image-to-webp",
      "compress-image",
    ],
  },
  {
    slug: "webp-to-png",
    category: "image",
    engine: "image",
    preset: { kind: "convert", outputFormat: "png" },
    input: WEBP_INPUT,
    actionLabel: "Convert to PNG",
    primaryKeyword: "webp to png",
    secondaryKeywords: [
      "convert webp to png",
      "webp to transparent png",
      "save webp as png",
      "webp to png converter",
    ],
    title: "Convert WebP to PNG with transparency, free no upload",
    h1: "Convert WebP to PNG",
    blurb: "Keeps transparent backgrounds that JPG turns white",
    metaDescription:
      "Convert WebP to PNG in your browser while keeping transparent backgrounds intact. Works on every modern browser with no file upload.",
    shortAnswer:
      "To convert WebP to PNG and save WebP as PNG with transparent backgrounds kept intact, open your file in this WebP to PNG converter and press Convert to PNG for a WebP to transparent PNG download.",
    howItWorks: [
      "Pick a WebP image saved from the web or a design tool.",
      "Your browser decodes the WebP pixels, including any transparent alpha channel.",
      "Press Convert to PNG to encode the decoded image losslessly as PNG.",
      "Download the PNG for older editors, slides or apps that refuse WebP.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Input format", value: "WebP" },
      { label: "Output format", value: "PNG, lossless with transparency" },
      {
        label: "Difference from WebP to JPG",
        value: "WebP to PNG keeps see-through backgrounds instead of filling them white",
      },
      { label: "Animation", value: "Animated WebP saves only the first frame" },
      IMAGE_MAX_SIZE,
      IMAGE_BROWSERS,
    ],
    faqs: [
      {
        q: "Does WebP to PNG keep a transparent background?",
        a: "Yes. Unlike JPG, PNG supports an alpha channel, so transparent areas stay see-through after converting from WebP.",
      },
      {
        q: "Does this WebP to PNG converter work on Safari and iPhone?",
        a: "Yes. Modern Safari, Chrome, Edge and Firefox can all decode WebP and encode PNG directly in the browser.",
      },
      {
        q: "Why is the PNG file larger than the WebP?",
        a: "PNG uses lossless compression while many WebP images on websites are lossy, so converting back to PNG preserves pixels without shrinking them further.",
      },
    ],
    relatedSlugs: [
      "webp-to-jpg",
      "png-to-webp",
      "image-to-webp",
      "png-to-jpg",
    ],
  },
  {
    slug: "merge-pdf",
    category: "pdf",
    engine: "pdf",
    preset: { kind: "pdf", operation: "merge" },
    input: PDFS_INPUT,
    actionLabel: "Merge PDFs",
    primaryKeyword: "merge pdf",
    secondaryKeywords: [
      "combine pdf files",
      "join pdf files into one",
      "put pdfs together",
      "combine pdfs in order",
    ],
    title: "Merge PDF files in your browser, with no upload",
    h1: "Merge PDF files",
    blurb: "Up to 50 PDFs in your order, saved as merged.pdf",
    metaDescription:
      "Merge PDF files in the order you set. Pick up to 50 PDFs and download one file called merged.pdf. Runs in your browser, and nothing is uploaded.",
    shortAnswer:
      "To combine PDF files, join PDF files into one, and combine PDFs in order, pick two or more PDFs, arrange their sequence, and press Merge PDFs to download merged.pdf.",
    howItWorks: [
      "Pick two or more PDFs, up to 50 in all. They appear in a list.",
      "Use Up and Down to set the order, or Remove to drop a file from the list.",
      "Press Add more files if you need to add another PDF.",
      "Press Merge PDFs to put pdfs together. The pages are joined in the order of the list.",
      "Download merged.pdf.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Input", value: "Two or more PDFs, up to 50" },
      { label: "Output", value: "One PDF called merged.pdf" },
      {
        label: "Quality",
        value: "Pages are copied as they are, not redrawn, so text stays selectable and quality does not change",
      },
      {
        label: "Not kept",
        value: "Bookmarks. Fillable form fields may not work in the merged file",
      },
      {
        label: "Locked files",
        value: "A password-protected PDF must be unlocked before it can be merged. The tool says which file is locked",
      },
      PDF_MAX_SIZE,
      PDF_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I combine two PDF files into one?",
        a: "Pick both PDFs, put them in order with Up and Down, and press Merge PDFs. You download one file called merged.pdf.",
      },
      {
        q: "Does merging PDFs lower the quality?",
        a: "No. The pages are copied as they are rather than redrawn, so text stays selectable and the quality does not change.",
      },
      {
        q: "Can I change the order of the pages?",
        a: "Yes. The pages are joined in the order of the list, so use Up and Down to move a file before or after another.",
      },
      {
        q: "Why won't my PDF merge?",
        a: "A password-protected PDF has to be unlocked before it can be merged. The tool tells you which file is locked.",
      },
    ],
    relatedSlugs: [
      "split-pdf",
      "pdf-to-jpg",
      "image-to-pdf",
      "compress-image-to-100kb",
    ],
  },
  {
    slug: "split-pdf",
    category: "pdf",
    engine: "pdf",
    preset: { kind: "pdf", operation: "split" },
    input: PDF_INPUT,
    options: [SPLIT_MODE, SPLIT_PAGES],
    actionLabel: "Split PDF",
    primaryKeyword: "split pdf",
    secondaryKeywords: [
      "extract pages from pdf",
      "separate pdf pages",
      "cut pdf into pages",
      "pull pages out of a pdf",
    ],
    title: "Split PDF into pages or a page range, in your browser",
    h1: "Split PDF",
    blurb: "One file per page, or only the pages you type",
    metaDescription:
      "Split a PDF into one file per page, or keep only the pages you type, such as 1-3, 5, 8-10. Files are made in your browser and nothing is uploaded.",
    shortAnswer:
      "To separate PDF pages, cut PDF into pages, or pull pages out of a PDF, pick the file and choose either one PDF per page in a ZIP or a custom page range in one PDF.",
    howItWorks: [
      "To extract pages from PDF, pick one PDF. It is read in your browser.",
      "Choose How to split: every page as its own PDF, or only the pages you type.",
      "For typed pages, enter a list such as 1-3, 5, 8-10 in the Pages to keep field.",
      "Press Split PDF and download the result.",
    ],
    facts: [
      RUNS_LOCALLY,
      {
        label: "Modes",
        value: "Every page as its own PDF, or only the pages you type in one PDF",
      },
      {
        label: "Output for every page",
        value: "One ZIP file with names like page-001.pdf",
      },
      {
        label: "Output for typed pages",
        value: "One new PDF with the pages in the order typed. The same page can be typed twice",
      },
      {
        label: "Page format",
        value: "Commas between pages, a dash for a run, like 1-3, 5, 8-10",
      },
      {
        label: "Quality",
        value: "Pages are copied as they are, not redrawn, so quality does not change",
      },
      PDF_MAX_SIZE,
      PDF_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I split a PDF into single pages?",
        a: "Choose Every page as its own PDF and press Split PDF. You get one ZIP file with a PDF for each page, named like page-001.pdf.",
      },
      {
        q: "Can I pull out only some pages?",
        a: "Yes. Choose Only the pages I type, in one PDF, then enter pages such as 1-3, 5, 8-10. The pages come out in the order you typed them.",
      },
      {
        q: "What happens if I type a page number that is too high?",
        a: "The tool tells you how many pages the PDF has, so you can correct the list.",
      },
      {
        q: "Does splitting a PDF lower the quality of its pages?",
        a: "No. The pages are copied as they are, not redrawn, so quality does not change.",
      },
    ],
    relatedSlugs: ["merge-pdf", "pdf-to-jpg", "image-to-pdf", "resize-image"],
  },
  {
    slug: "pdf-to-jpg",
    category: "pdf",
    engine: "pdf",
    preset: { kind: "pdf", operation: "to-jpg" },
    input: PDF_INPUT,
    options: [PDF_DPI, PDF_JPG_PAGES],
    actionLabel: "Convert to JPG",
    primaryKeyword: "pdf to jpg",
    secondaryKeywords: [
      "pdf to picture",
      "convert pdf pages to images",
      "save pdf as jpeg",
      "pdf page to jpeg",
    ],
    title: "PDF to JPG converter, made in your browser",
    h1: "Convert PDF to JPG",
    blurb: "72, 150 or 300 DPI, up to 100 pages at a time",
    metaDescription:
      "Convert a PDF to JPG, one picture per page, at 72, 150 or 300 DPI. Pick pages, up to 100 at a time. Made in your browser, nothing is uploaded.",
    shortAnswer:
      "To save PDF as JPEG, turn a PDF page to JPEG, or convert any PDF to picture format, pick the file, choose 72, 150 or 300 DPI, and press Convert to JPG.",
    howItWorks: [
      "Pick a PDF. PDF.js, the PDF reader made by Mozilla, opens it in your browser.",
      "Choose a resolution: 72 DPI for a small file, 150 DPI for sharp on screen, or 300 DPI for printing.",
      "Leave Pages empty for all pages, or type pages like 1-3, 5.",
      "To convert PDF pages to images, press Convert to JPG. A one-page result downloads as a JPG, and more pages download as one ZIP file.",
    ],
    facts: [
      RUNS_LOCALLY,
      {
        label: "Resolution",
        value: "72 DPI for a small file, 150 DPI for sharp on screen (the default), or 300 DPI for printing",
      },
      {
        label: "Output",
        value: "One JPG for a one-page result, or one ZIP file with names like page-001.jpg for more pages",
      },
      { label: "Page limit", value: "Up to 100 pages at a time" },
      {
        label: "Background",
        value: "Pages get a white background, and JPGs are saved at quality 90",
      },
      {
        label: "Large pages",
        value: "Very large pages are reduced to stay under about 16 million pixels",
      },
      {
        label: "Text",
        value: "Text in the JPG is part of the picture, so it can no longer be selected or searched",
      },
      {
        label: "Passwords",
        value: "Password-protected PDFs are not supported",
      },
      PDF_MAX_SIZE,
      PDF_BROWSERS,
    ],
    faqs: [
      {
        q: "Which resolution should I pick for PDF to JPG?",
        a: "Use 150 DPI for most pages, since it looks sharp on screen. Pick 300 DPI if you plan to print the JPG, or 72 DPI when file size matters more.",
      },
      {
        q: "How do I convert only some pages to JPG?",
        a: "Type the pages in the Pages field, such as 1-3, 5. Leave it empty to convert all pages.",
      },
      {
        q: "Can I convert a password-protected PDF to JPG?",
        a: "No. Password-protected PDFs are not supported.",
      },
      {
        q: "Can I still select the text in the JPG?",
        a: "No. Text in the JPG is part of the picture, so it cannot be selected or searched.",
      },
    ],
    relatedSlugs: ["merge-pdf", "split-pdf", "image-to-pdf", "jpg-to-png"],
  },
  {
    slug: "word-counter",
    category: "text",
    engine: "text",
    preset: { kind: "utility", widget: "word-counter" },
    actionLabel: "Count words",
    primaryKeyword: "word counter",
    secondaryKeywords: [
      "count words in text",
      "character counter",
      "reading time calculator",
      "word count online",
    ],
    title: "Word counter for characters, words and reading time",
    h1: "Word counter",
    blurb: "Words, characters and reading time as you type",
    metaDescription:
      "Count words, characters, sentences and paragraphs as you type. The page also estimates reading and speaking time. Nothing you type leaves your browser.",
    shortAnswer:
      "To count words in text with this word count online tool and reading time calculator, type or paste into the box. Word, character, sentence and paragraph counts update as you type.",
    howItWorks: [
      "Type or paste your text into the box.",
      "This character counter updates the counts with every change, so you can see them move as you write.",
      "Read the reading time at 200 words a minute and the speaking time at 130 words a minute.",
      "Close the page when you are done. The text is not kept after that.",
    ],
    facts: [
      TEXT_PRIVACY,
      {
        label: "Counts shown",
        value: "Words, characters, characters without spaces, sentences and paragraphs",
      },
      {
        label: "Word rules",
        value: "The browser's own word rules, so languages without spaces between words are counted too",
      },
      {
        label: "Reading time",
        value: "Words divided by 200 a minute",
      },
      {
        label: "Speaking time",
        value: "Words divided by 130 a minute",
      },
    ],
    faqs: [
      {
        q: "How do I count words in a document?",
        a: "Paste or type the text into the box. The word count updates as you type.",
      },
      {
        q: "How is reading time calculated?",
        a: "Reading time divides the word count by 200 words a minute. Speaking time divides it by 130 words a minute.",
      },
      {
        q: "Does the word counter work in other languages?",
        a: "Yes. It uses the browser's own word rules, so it also counts words in languages that do not put spaces between words.",
      },
      {
        q: "Is the text I paste saved anywhere?",
        a: "No. The text is not saved or sent anywhere, and it is gone when you close the page.",
      },
    ],
    relatedSlugs: [
      "case-converter",
      "json-formatter",
      "base64-encode-decode",
      "percentage-calculator",
    ],
  },
  {
    slug: "case-converter",
    category: "text",
    engine: "text",
    preset: { kind: "utility", widget: "case-converter" },
    actionLabel: "Convert case",
    primaryKeyword: "case converter",
    secondaryKeywords: [
      "change text to uppercase",
      "title case converter",
      "camelcase converter",
      "snake case converter",
    ],
    title: "Case converter for title case, camelCase and snake_case",
    h1: "Case converter",
    blurb: "Sentence, Title, camelCase, snake_case and kebab-case",
    metaDescription:
      "Convert text to sentence case, lower case, UPPER CASE, Title Case, camelCase, snake_case or kebab-case. Copy the result with one button.",
    shortAnswer:
      "Use this title case converter, camelCase converter and snake case converter by pasting text and clicking the case you need. The result appears immediately for copying.",
    howItWorks: [
      "Paste your text into the box.",
      "Press one of the seven buttons: Sentence case, lower case, UPPER CASE, Title Case, camelCase, snake_case or kebab-case.",
      "Read the converted text in the second box. Use UPPER CASE to change text to uppercase.",
      "Use the Copy text button to take the result to your clipboard.",
    ],
    facts: [
      TEXT_PRIVACY,
      {
        label: "Buttons",
        value: "Sentence case, lower case, UPPER CASE, Title Case, camelCase, snake_case and kebab-case",
      },
      {
        label: "Title Case",
        value: "Keeps small words such as \"a\", \"and\", \"of\" and \"the\" in lower case unless they come first or last",
      },
      {
        label: "Code and file names",
        value: "camelCase, snake_case and kebab-case drop punctuation, so the result suits code and file names",
      },
    ],
    faqs: [
      {
        q: "How do I make text all uppercase?",
        a: "Paste the text, then press UPPER CASE. The converted text appears in the second box.",
      },
      {
        q: "What is camelCase used for?",
        a: "camelCase joins words without spaces and capitalizes each word after the first. The tool drops punctuation when it makes camelCase, so the result can be used as a name in code.",
      },
      {
        q: "Why are some words lower case in Title Case?",
        a: "Title Case keeps small words such as a, and, of and the in lower case. If one of them comes first or last, it is capitalized.",
      },
      {
        q: "Does the converted text leave my browser?",
        a: "No. The conversion runs in your browser, and nothing is sent to a server.",
      },
    ],
    relatedSlugs: [
      "word-counter",
      "json-formatter",
      "base64-encode-decode",
      "password-generator",
    ],
  },
  {
    slug: "qr-code-generator",
    category: "utility",
    engine: "none",
    preset: { kind: "utility", widget: "qr-code-generator" },
    actionLabel: "Make QR code",
    primaryKeyword: "qr code generator",
    secondaryKeywords: [
      "make qr code from link",
      "qr code maker",
      "free qr code png",
      "qr code svg download",
    ],
    title: "QR code generator with PNG and SVG download",
    h1: "QR code generator",
    blurb: "Downloads as PNG or SVG, and codes never expire",
    metaDescription:
      "Make a QR code from a link or any text. Choose the size and error correction, then download it as PNG or SVG. Codes are static and never expire.",
    shortAnswer:
      "To make QR code from link or text with this QR code maker, type your input and watch the preview update. Download a free QR code PNG or SVG at 256, 512 or 1024 pixels.",
    howItWorks: [
      "Type or paste a link or any text.",
      "The QR code preview updates with each change.",
      "Choose a size of 256, 512 or 1024 pixels, and an error correction level.",
      "Download the code as a PNG, or pick the QR code SVG download for a file that stays sharp at any size.",
    ],
    facts: [
      TEXT_PRIVACY,
      {
        label: "Sizes",
        value: "256, 512 or 1024 pixels",
      },
      {
        label: "Error correction",
        value: "Low (7 percent), Medium (15 percent), Quartile (25 percent) or High (30 percent), which is how much of the code can be damaged and still scan",
      },
      {
        label: "Capacity",
        value: "Up to 2,953 bytes at Low error correction, and less at higher levels",
      },
      {
        label: "Static codes",
        value: "The content is stored inside the code itself, so the codes never expire and scans never pass through this site",
      },
      {
        label: "Account",
        value: "No account and no watermark",
      },
    ],
    faqs: [
      {
        q: "How do I make a QR code for a link?",
        a: "Paste the link into the box. The preview updates as you type, and you can download the code as a PNG or SVG.",
      },
      {
        q: "Which error correction level should I choose?",
        a: "Higher levels let more of the code be damaged and still scan, but they hold less text. Pick the level that suits how the code will be used.",
      },
      {
        q: "Do QR codes made here expire?",
        a: "No. The codes are static. The content is stored inside the code itself, so the code never expires.",
      },
      {
        q: "Can I see how many people scanned my QR code?",
        a: "Not with these codes. The content is stored inside the code, so a scan goes straight to your link and never passes through this site. Only the site the link points to can see its own visits.",
      },
    ],
    relatedSlugs: [
      "favicon-generator",
      "image-to-pdf",
      "word-counter",
      "password-generator",
    ],
  },
  {
    slug: "password-generator",
    category: "utility",
    engine: "none",
    preset: { kind: "utility", widget: "password-generator" },
    actionLabel: "Make password",
    primaryKeyword: "password generator",
    secondaryKeywords: [
      "random password maker",
      "strong random password",
      "generate password with symbols",
      "password strength in bits",
    ],
    title: "Password generator with a strength reading in bits",
    h1: "Password generator",
    blurb: "Length 8 to 128, strength shown in bits, nothing saved",
    metaDescription:
      "Generate a random password from 8 to 128 characters. Pick uppercase, lowercase, numbers and symbols, and see its strength in bits. Nothing is saved.",
    shortAnswer:
      "To create a strong random password with this random password maker, pick a length and character sets, then press Make password. Your browser displays password strength in bits.",
    howItWorks: [
      "Choose a length from 8 to 128 characters. The default is 20.",
      "To generate password with symbols, tick the character sets to use: uppercase letters, lowercase letters, numbers and symbols.",
      "Optionally leave out characters that look alike, such as 0, O, l, 1 and I.",
      "Press Copy password to copy it, or Make new password for another one.",
    ],
    facts: [
      TEXT_PRIVACY,
      {
        label: "Length",
        value: "8 to 128 characters, 20 by default",
      },
      {
        label: "Random source",
        value: "The browser's cryptographic random number generator, crypto.getRandomValues",
      },
      {
        label: "Each set",
        value: "The password always includes at least one character from each set you chose",
      },
      {
        label: "Strength",
        value: "Shown in bits, worked out from the length and the number of possible characters",
      },
    ],
    faqs: [
      {
        q: "How long should a password be?",
        a: "The length is up to you. This tool goes from 8 to 128 characters, and 20 is the default. A longer password has more bits of strength.",
      },
      {
        q: "What does the strength in bits mean?",
        a: "It is worked out from the length and the number of possible characters. More bits means more possible combinations.",
      },
      {
        q: "Is the password saved or sent anywhere?",
        a: "No. The password is made in your browser and is not saved or sent anywhere. Copy it somewhere you trust before you close the page.",
      },
      {
        q: "Why can I leave out some characters?",
        a: "The option that avoids look-alike characters removes 0, O, l, 1 and I, which are easy to mix up when you type or read a password.",
      },
    ],
    relatedSlugs: [
      "qr-code-generator",
      "base64-encode-decode",
      "word-counter",
      "json-formatter",
    ],
  },
  {
    slug: "json-formatter",
    category: "developer",
    engine: "text",
    preset: { kind: "utility", widget: "json-formatter" },
    actionLabel: "Format JSON",
    primaryKeyword: "json formatter",
    secondaryKeywords: [
      "format json online",
      "json beautifier",
      "minify json",
      "json validator",
    ],
    title: "JSON formatter, minifier and validator",
    h1: "JSON formatter",
    blurb: "Indent with 2 or 4 spaces or tabs, sort keys A to Z",
    metaDescription:
      "Format or minify JSON in your browser. Indent with 2 spaces, 4 spaces or tabs, sort keys A to Z, and see the line and column of any error.",
    shortAnswer:
      "To format or check syntax with this JSON beautifier and JSON validator, paste your JSON and press Format JSON. You can choose an indent or press Minify JSON to strip whitespace.",
    howItWorks: [
      "Paste your JSON into the box.",
      "Pick an indent of 2 spaces, 4 spaces or tabs, and tick the option to sort keys if you need it.",
      "Press Format JSON, or press Minify JSON to remove all spaces and line breaks.",
      "If the JSON is not valid, read the error. It gives the line and column where the JSON goes wrong.",
      "Copy the result with the Copy text button.",
    ],
    facts: [
      TEXT_PRIVACY,
      {
        label: "Indent",
        value: "2 spaces, 4 spaces or tabs",
      },
      {
        label: "Sort keys",
        value: "An option sorts object keys from A to Z",
      },
      {
        label: "Checked by",
        value: "The browser's own JSON parser",
      },
      {
        label: "Errors",
        value: "The error message, with the line and column where the JSON goes wrong",
      },
    ],
    faqs: [
      {
        q: "How do I format JSON online?",
        a: "Paste the JSON, pick an indent, and press Format JSON. The indented JSON is the result, and you can copy it with the Copy text button.",
      },
      {
        q: "What is the difference between formatting and minifying JSON?",
        a: "Formatting adds indents and line breaks so people can read the JSON. Minifying removes all spaces and line breaks, which makes the JSON as short as it can be.",
      },
      {
        q: "Why does my JSON show an error?",
        a: "The text is not valid JSON. The error shows the line and column where it goes wrong, which is often a missing comma or quote, or an extra comma before a closing bracket.",
      },
      {
        q: "Does the JSON leave my browser?",
        a: "No. Your browser checks and formats the JSON, and nothing you paste is sent to a server.",
      },
    ],
    relatedSlugs: [
      "word-counter",
      "case-converter",
      "base64-encode-decode",
      "password-generator",
    ],
  },
  {
    slug: "base64-encode-decode",
    category: "developer",
    engine: "text",
    preset: { kind: "utility", widget: "base64-encode-decode" },
    actionLabel: "Encode",
    primaryKeyword: "base64 encode",
    secondaryKeywords: [
      "base64 decoder",
      "decode base64 text",
      "url safe base64",
      "utf-8 base64 converter",
    ],
    title: "Base64 encode and decode text, with UTF-8 support",
    h1: "Base64 encode and decode",
    blurb: "Text to Base64 and back, with a URL-safe option",
    metaDescription:
      "Encode text to Base64 or decode Base64 back to text in your browser. Accents and emoji work, and an option makes URL-safe Base64.",
    shortAnswer:
      "Use this UTF-8 Base64 converter and Base64 decoder to encode text or decode Base64 text in your browser. Base64 is an encoding rather than encryption, so anyone can decode it.",
    howItWorks: [
      "Type or paste the text into the box.",
      "Press Encode to Base64, or press Decode from Base64.",
      "Tick the URL safe base64 option if the result will go into a web address.",
      "Take the result with the Copy text button once it appears.",
    ],
    facts: [
      TEXT_PRIVACY,
      {
        label: "Text encoding",
        value: "UTF-8, so accents and emoji work",
      },
      {
        label: "URL-safe Base64",
        value: "Uses - and _ instead of + and /, and leaves out the = padding",
      },
      {
        label: "Decoding",
        value: "Accepts both kinds of Base64 and ignores spaces and line breaks",
      },
      {
        label: "Errors",
        value: "Says so when the input is not valid Base64, or when it decodes to data that is not text",
      },
    ],
    faqs: [
      {
        q: "Can someone decode Base64 without a key?",
        a: "Yes. Base64 is an encoding, not encryption, so anyone can decode it and no key is needed.",
      },
      {
        q: "Why does my Base64 show an error?",
        a: "The input is not valid Base64, or it decodes to data that is not text. Check that the whole value was copied.",
      },
      {
        q: "What is URL-safe Base64?",
        a: "It is Base64 that uses - and _ instead of + and /, and leaves out the = padding. Decoding accepts both kinds.",
      },
      {
        q: "Do accents and emoji work?",
        a: "Yes. The text is handled as UTF-8, so accents and emoji encode and decode correctly.",
      },
    ],
    relatedSlugs: [
      "json-formatter",
      "password-generator",
      "case-converter",
      "word-counter",
    ],
  },
  {
    slug: "percentage-calculator",
    category: "utility",
    engine: "none",
    preset: { kind: "utility", widget: "percentage-calculator" },
    actionLabel: "Calculate",
    primaryKeyword: "percentage calculator",
    secondaryKeywords: [
      "percent of a number",
      "percent increase calculator",
      "percent change formula",
      "what percent of",
    ],
    title: "Percentage calculator for three common percent questions",
    h1: "Percentage calculator",
    blurb: "Percent of a number, share, or change between two",
    metaDescription:
      "Work out a percent of a number, what percent one number is of another, or the percentage change between two numbers. Each answer shows its formula.",
    shortAnswer:
      "Pick the calculator you need for percent of a number, what percent of a whole one value represents, or this percent increase calculator. Every answer updates as you type and shows its formula.",
    howItWorks: [
      "Choose one of the three calculators on the page.",
      "Type your numbers. The answer updates as you type.",
      "With the percent change formula, the answer also says whether it is an increase or a decrease.",
      "Read the formula under the answer to see how it was worked out.",
    ],
    facts: [
      TEXT_PRIVACY,
      {
        label: "Percent of",
        value: "X percent of Y is X ÷ 100 × Y",
      },
      {
        label: "Share",
        value: "X as a percent of Y is X ÷ Y × 100",
      },
      {
        label: "Change",
        value: "Change from X to Y is (Y − X) ÷ X × 100, and the answer says whether it is an increase or a decrease",
      },
      {
        label: "Decimal mark",
        value: "A comma can be used as the decimal mark",
      },
    ],
    faqs: [
      {
        q: "How do I work out a percentage of a number?",
        a: "Use the first calculator. Type the percent and the number, and the answer appears. The formula is X ÷ 100 × Y.",
      },
      {
        q: "How do I find what percent one number is of another?",
        a: "Use the second calculator. Type the part and the whole, and the answer uses the formula X ÷ Y × 100.",
      },
      {
        q: "How is percentage change calculated?",
        a: "Subtract the starting number from the new number, divide by the starting number, and multiply by 100. The formula is (Y − X) ÷ X × 100.",
      },
      {
        q: "Can I use a comma in the numbers?",
        a: "Yes. A comma can be used as the decimal mark, so 2,5 is read as 2.5.",
      },
    ],
    relatedSlugs: [
      "word-counter",
      "password-generator",
      "json-formatter",
      "favicon-generator",
    ],
  },
  {
    slug: "mkv-to-mp4",
    category: "video",
    engine: "video",
    preset: { kind: "convert", outputFormat: "mp4" },
    input: MKV_INPUT,
    actionLabel: "Convert to MP4",
    primaryKeyword: "mkv to mp4",
    secondaryKeywords: [
      "convert mkv to mp4",
      "mkv to mp4 converter",
      "play mkv on iphone",
      "matroska to mp4",
    ],
    title: "MKV to MP4 converter, free and in your browser",
    h1: "Convert MKV to MP4",
    blurb: "H.264 inside is copied as it is, so nothing is lost",
    metaDescription:
      "Convert MKV to MP4 in your browser. H.264 video is copied with no quality loss, other video is re-encoded to H.264. The file is never uploaded.",
    shortAnswer:
      "To convert MKV to MP4, pick the file and press Convert to MP4. When the video inside is already H.264 it is copied as it is, so the MP4 looks exactly like the MKV and plays on phones, TVs and editors.",
    howItWorks: [
      "Pick an MKV file. Matroska to MP4 is a change of container, the wrapper around the video and sound.",
      "The tool reads which codecs are inside. H.264 video is copied with no re-encoding.",
      "Other video, such as VP9 or HEVC, is re-encoded to H.264 by your browser's built-in encoder.",
      "Sound that is not AAC is converted to AAC, so the MP4 plays everywhere.",
      "Download the MP4. This mkv to mp4 converter keeps the length and picture size as they were.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Input format", value: "MKV, also called Matroska" },
      { label: "Output format", value: "MP4 with H.264 video and AAC sound" },
      { label: "H.264 video", value: "Copied with no quality loss and no re-encoding" },
      {
        label: "Surround sound",
        value: "MKV files with AC-3, DTS or TrueHD sound cannot be converted here yet",
      },
      { label: "Subtitles", value: "Subtitle tracks inside the MKV are left out" },
      VIDEO_MAX_SIZE,
      VIDEO_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I convert MKV to MP4 without losing quality?",
        a: "If the MKV holds H.264 video, this tool copies it into the MP4 untouched, so nothing is lost. Other video has to be re-encoded, which keeps it close to the original.",
      },
      {
        q: "How can I play MKV on iPhone?",
        a: "The iPhone does not open MKV files in Photos or Files. Convert MKV to MP4 here, then the video plays in the built-in player.",
      },
      {
        q: "Why did my MKV fail to convert?",
        a: "Some MKV files carry AC-3 or DTS surround sound, which browsers cannot read. The tool says so instead of making a silent file.",
      },
      {
        q: "Are subtitles kept?",
        a: "No. Subtitle tracks are left out of the MP4. Only the main video and sound are kept.",
      },
    ],
    relatedSlugs: ["mov-to-mp4", "webm-to-mp4", "compress-video-to-size", "trim-video"],
    updatedAt: "2026-12-02",
  },
  {
    slug: "compress-video-for-x",
    category: "video",
    engine: "video",
    preset: {
      kind: "target-size",
      targetBytes: 512 * MB,
      userCanSetTarget: true,
      limitId: "xDm",
    },
    input: VIDEO_INPUT,
    actionLabel: "Compress video",
    primaryKeyword: "compress video for x",
    secondaryKeywords: [
      "compress video for twitter",
      "twitter video size limit",
      "send video in x dm",
      "reduce video size for twitter",
    ],
    title: "Compress video for X (Twitter), free in your browser",
    h1: "Compress video for X",
    blurb: "512 MB target fits X direct messages",
    metaDescription:
      "Compress a video for X, formerly Twitter. The 512 MB default fits direct messages, and you can type a smaller size for faster posts. Nothing is uploaded.",
    shortAnswer:
      "X takes videos up to 8 GB in a post but only 512 MB in a direct message on an account without Premium. To compress video for Twitter, keep the 512 MB target here or type a smaller one, and press Compress video.",
    howItWorks: [
      "Pick the video. It is read on your device and never sent anywhere.",
      "Keep the 512 MB target to send video in X DM, or type a smaller size for a quicker post.",
      "The tool picks a bitrate from the target and the length of the clip.",
      "If the picture would get blocky, it lowers the resolution first to reduce video size for Twitter cleanly.",
      "The result is checked against the target and retried lower if needed. Download the MP4.",
    ],
    facts: [
      limitFact("xPost"),
      limitFact("xDm"),
      {
        label: "Twitter video size limit in DMs",
        value: "Also 2 minutes 20 seconds long at most, so trim longer clips first",
      },
      { label: "Target on this page", value: "512 MB by default. You can type any size" },
      { label: "Output format", value: "MP4 with H.264 video and AAC sound" },
      RUNS_LOCALLY,
      VIDEO_MAX_SIZE,
      VIDEO_BROWSERS,
    ],
    faqs: [
      {
        q: "What is the X video size limit?",
        a: "8 GB and 20 minutes in a post on an account without Premium, according to X's developer documentation. Direct messages allow 512 MB and 2 minutes 20 seconds.",
      },
      {
        q: "Why compress a video for X if posts allow 8 GB?",
        a: "A smaller file uploads faster on a phone connection, and direct messages still stop at 512 MB.",
      },
      {
        q: "How do I send a long video in an X DM?",
        a: "Trim it to 2 minutes 20 seconds or less, then compress it under 512 MB here.",
      },
      {
        q: "Is my video uploaded while it is compressed?",
        a: "No. Your browser does the compression on your device. The video only goes to X when you post or send it.",
      },
    ],
    relatedSlugs: ["trim-video", "compress-video-to-size", "compress-video-for-discord", "mov-to-mp4"],
    updatedAt: "2026-12-02",
  },
  {
    slug: "rotate-video",
    category: "video",
    engine: "video",
    preset: { kind: "rotate" },
    input: VIDEO_INPUT,
    options: [
      {
        id: "angle",
        label: "Turn",
        choices: [
          { value: "90", label: "90 degrees clockwise" },
          { value: "270", label: "90 degrees counterclockwise" },
          { value: "180", label: "180 degrees, upside down" },
        ],
        defaultValue: "90",
      },
      {
        id: "method",
        label: "Method",
        choices: [
          { value: "fast", label: "Fast, no quality loss" },
          { value: "redraw", label: "Redraw every frame, works in every player" },
        ],
        defaultValue: "fast",
        hint: "Fast works in phones, browsers and most players. Pick Redraw if a player still shows it sideways.",
      },
    ],
    actionLabel: "Rotate video",
    primaryKeyword: "rotate video",
    secondaryKeywords: [
      "rotate video 90 degrees",
      "fix sideways video",
      "flip video upside down",
      "turn video vertical",
    ],
    title: "Rotate video online, free and with no upload",
    h1: "Rotate video",
    blurb: "Turn a sideways clip, with no quality loss",
    metaDescription:
      "Rotate a video 90 or 180 degrees in your browser. The fast method copies every frame with no quality loss. Nothing is uploaded and no account is needed.",
    shortAnswer:
      "To rotate a video, pick the file, choose 90 degrees clockwise, 90 degrees counterclockwise or 180 degrees, and press Rotate video. The fast method keeps every frame as it is and marks the MP4 to play turned.",
    howItWorks: [
      "Pick the video. People use this to fix sideways video recorded with the phone held the other way.",
      "Choose the turn: rotate video 90 degrees either way, or 180 degrees to flip video upside down.",
      "The fast method copies the frames and writes the turn into the MP4, so there is no quality loss.",
      "The Redraw method re-encodes each frame already turned, to turn video vertical in players that ignore the MP4 note.",
      "Download the MP4 and check it plays the right way up.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Turns", value: "90 degrees clockwise, 90 degrees counterclockwise or 180 degrees" },
      {
        label: "Fast method",
        value: "Frames are copied and the MP4 tells the player to turn them. No quality loss",
      },
      {
        label: "Redraw method",
        value: "Every frame is re-encoded already turned, as H.264. Takes longer",
      },
      { label: "Output format", value: "MP4" },
      VIDEO_MAX_SIZE,
      VIDEO_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I fix a sideways video?",
        a: "Pick it here, choose the turn that makes it upright, and press Rotate video. Use 90 degrees clockwise if the top of the picture is on the left.",
      },
      {
        q: "Does rotating a video lose quality?",
        a: "Not with the fast method. The frames are copied as they are and only a rotation note is added to the MP4.",
      },
      {
        q: "Why does my rotated video still play sideways somewhere?",
        a: "A few players ignore the rotation note in an MP4. Run it again with Redraw every frame, which bakes the turn into the picture.",
      },
      {
        q: "Can I mirror or flip a video left to right?",
        a: "Not yet. This tool turns the picture. Turning 180 degrees flips it upside down, which is different from a mirror image.",
      },
    ],
    relatedSlugs: ["trim-video", "mov-to-mp4", "compress-video-to-size", "mute-video"],
    updatedAt: "2026-12-02",
  },
  {
    slug: "flac-to-mp3",
    category: "audio",
    engine: "video",
    preset: { kind: "convert", outputFormat: "mp3" },
    input: FLAC_INPUT,
    options: [mp3Quality("256")],
    actionLabel: "Convert to MP3",
    primaryKeyword: "flac to mp3",
    secondaryKeywords: [
      "convert flac to mp3",
      "flac to mp3 converter",
      "lossless to mp3",
      "play flac on iphone",
    ],
    title: "FLAC to MP3 converter, free and in your browser",
    h1: "Convert FLAC to MP3",
    blurb: "Lossless albums become MP3s at 256 kbps by default",
    metaDescription:
      "Convert FLAC to MP3 in your browser. Lossless FLAC becomes an MP3 at 256 kbps by default, about a quarter of the size. Nothing is uploaded.",
    shortAnswer:
      "To convert FLAC to MP3, pick the FLAC file and press Convert to MP3. It is encoded at 256 kbps by default, which keeps music close to the lossless original at a fraction of the size.",
    howItWorks: [
      "Pick a FLAC file. FLAC is lossless, so it is large but keeps every detail of the recording.",
      "Your browser's own audio decoder reads it. The tool checks first and says so if this browser cannot.",
      "This flac to mp3 converter encodes the sound with the LAME encoder inside your browser.",
      "Pick the bitrate. 256 kbps is the default for lossless to MP3, since the source has full detail.",
      "Download the MP3.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Input format", value: "FLAC, lossless sound" },
      { label: "Output format", value: "MP3" },
      { label: "Quality choices", value: "64 to 320 kbps. The default is 256 kbps" },
      {
        label: "Size",
        value: "CD-quality FLAC is usually around 700 to 1,000 kbps, so a 256 kbps MP3 is roughly a quarter to a third of it",
      },
      { label: "Tags", value: "Title, artist and album tags are not copied to the MP3" },
      VIDEO_MAX_SIZE,
      AUDIO_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I convert FLAC to MP3 for free?",
        a: "Pick the FLAC file on this page and press Convert to MP3. It runs in your browser, with no account and no charge.",
      },
      {
        q: "How can I play FLAC on iPhone?",
        a: "The Music app does not import FLAC. Converting it to MP3 gives you a file that plays in every app.",
      },
      {
        q: "What bitrate should I pick for FLAC to MP3?",
        a: "256 kbps keeps music very close to the original. 320 kbps is the highest MP3 allows, and 192 kbps makes smaller files.",
      },
      {
        q: "Why does the tool say my browser cannot read FLAC?",
        a: "FLAC is read with the browser's own decoder, and not every browser includes one. Try a current version of Chrome or Edge.",
      },
    ],
    relatedSlugs: ["wav-to-mp3", "m4a-to-mp3", "compress-mp3", "ogg-to-mp3"],
    updatedAt: "2026-12-02",
  },
  {
    slug: "ogg-to-mp3",
    category: "audio",
    engine: "video",
    preset: { kind: "convert", outputFormat: "mp3" },
    input: OGG_INPUT,
    options: [mp3Quality("192")],
    actionLabel: "Convert to MP3",
    primaryKeyword: "ogg to mp3",
    secondaryKeywords: [
      "convert ogg to mp3",
      "ogg to mp3 converter",
      "opus to mp3",
      "whatsapp voice note to mp3",
    ],
    title: "OGG to MP3 converter, free and in your browser",
    h1: "Convert OGG to MP3",
    blurb: "Vorbis and Opus files, voice notes included",
    metaDescription:
      "Convert OGG to MP3 in your browser, for Vorbis music and Opus voice notes. Pick the quality, and the file is never uploaded. No account needed.",
    shortAnswer:
      "To convert OGG to MP3, pick the .ogg or .opus file and press Convert to MP3. Both Vorbis and Opus sound work, including voice notes saved from chat apps.",
    howItWorks: [
      "Pick an OGG or OPUS file. OGG is a container that usually holds Vorbis or Opus sound.",
      "The browser's own decoder reads the sound. This ogg to mp3 converter checks it can before starting.",
      "The sound is encoded to MP3 with the LAME encoder, which runs in your browser.",
      "Pick the bitrate. 192 kbps is the default, and 64 kbps is plenty for speech.",
      "Download the MP3.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Input formats", value: "OGG, OGA and OPUS files with Vorbis or Opus sound" },
      { label: "Output format", value: "MP3" },
      { label: "Quality choices", value: "64 to 320 kbps. The default is 192 kbps" },
      {
        label: "Voice notes",
        value: "Saved voice messages are often Opus files. For a WhatsApp voice note to MP3, 64 kbps keeps speech clear",
      },
      VIDEO_MAX_SIZE,
      AUDIO_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I convert an OGG file to MP3?",
        a: "Pick the file here and press Convert to MP3. The MP3 downloads to your device, and nothing is uploaded.",
      },
      {
        q: "Can I convert Opus to MP3?",
        a: "Yes. Pick the .opus file. Opus to MP3 works the same way as Vorbis OGG files.",
      },
      {
        q: "Why will my OGG file not play on my phone?",
        a: "Some phones and car stereos have no OGG support. MP3 plays on nearly everything, which is why people convert.",
      },
    ],
    relatedSlugs: ["flac-to-mp3", "m4a-to-mp3", "wav-to-mp3", "compress-mp3"],
    updatedAt: "2026-12-02",
  },
  {
    slug: "aac-to-mp3",
    category: "audio",
    engine: "video",
    preset: { kind: "convert", outputFormat: "mp3" },
    input: AAC_INPUT,
    options: [mp3Quality("192")],
    actionLabel: "Convert to MP3",
    primaryKeyword: "aac to mp3",
    secondaryKeywords: [
      "convert aac to mp3",
      "aac to mp3 converter",
      "raw aac file",
      "adts audio",
    ],
    title: "AAC to MP3 converter, free and in your browser",
    h1: "Convert AAC to MP3",
    blurb: "Plain .aac files become MP3 at the quality you pick",
    metaDescription:
      "Convert an AAC file to MP3 in your browser. Pick the quality, from 64 to 320 kbps. The file stays on your device and no account is needed.",
    shortAnswer:
      "To convert AAC to MP3, pick the .aac file and press Convert to MP3. The sound is decoded by your browser and encoded as MP3 at 192 kbps by default.",
    howItWorks: [
      "Pick a .aac file. A raw AAC file holds only sound, stored as ADTS audio frames.",
      "Your browser's own AAC decoder reads it, on your device.",
      "This aac to mp3 converter encodes the sound with LAME in your browser.",
      "Pick the bitrate. Matching the original AAC bitrate or a little higher keeps the sound close.",
      "Download the MP3.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Input format", value: "AAC in a .aac file, also called ADTS" },
      { label: "Output format", value: "MP3" },
      { label: "Quality choices", value: "64 to 320 kbps. The default is 192 kbps" },
      {
        label: "M4A files",
        value: "AAC inside an .m4a file has its own M4A to MP3 tool",
      },
      VIDEO_MAX_SIZE,
      AUDIO_BROWSERS,
    ],
    faqs: [
      {
        q: "What is a raw AAC file?",
        a: "A .aac file holds AAC sound on its own, without the MP4 wrapper that .m4a files use. Some recorders and radio downloads save it this way.",
      },
      {
        q: "Will converting AAC to MP3 lower the quality?",
        a: "A little, since both are lossy. Pick a bitrate at or above the original, such as 192 kbps for a 128 kbps AAC, to keep the loss small.",
      },
      {
        q: "Why convert AAC to MP3 at all?",
        a: "Some older players, car stereos and editing apps read MP3 but not raw AAC files.",
      },
    ],
    relatedSlugs: ["m4a-to-mp3", "flac-to-mp3", "compress-mp3", "trim-audio"],
    updatedAt: "2026-12-02",
  },
  {
    slug: "avif-to-jpg",
    category: "image",
    engine: "image",
    preset: { kind: "convert", outputFormat: "jpg" },
    input: AVIF_INPUT,
    options: [IMAGE_QUALITY],
    actionLabel: "Convert to JPG",
    primaryKeyword: "avif to jpg",
    secondaryKeywords: [
      "convert avif to jpg",
      "avif to jpg converter",
      "open an avif file",
      "avif image from a website",
    ],
    title: "AVIF to JPG converter, free and in your browser",
    h1: "Convert AVIF to JPG",
    blurb: "Saved web images become JPGs any app can open",
    metaDescription:
      "Convert AVIF to JPG in your browser. Images saved from websites become JPGs that every app opens. Pick the quality, and nothing is uploaded.",
    shortAnswer:
      "To convert AVIF to JPG, pick the .avif file and press Convert to JPG. Your browser decodes the image and saves it as a JPG at quality 92 by default, which every app and upload form accepts.",
    howItWorks: [
      "Pick an AVIF image, such as an avif image from a website you saved.",
      "Your browser decodes it. If this browser cannot open AVIF, the tool says so.",
      "This avif to jpg converter draws the picture and saves it as a JPG.",
      "See-through areas become white, since JPG has no transparency.",
      "Download the JPG.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Input format", value: "AVIF images" },
      { label: "Output format", value: "JPG" },
      { label: "Quality", value: "92 by default. Lower makes a smaller file" },
      { label: "Transparency", value: "Becomes a white background" },
      IMAGE_MAX_SIZE,
      { label: "Browsers", value: "Current versions of Chrome, Edge, Firefox and Safari" },
    ],
    faqs: [
      {
        q: "How do I open an AVIF file?",
        a: "Current browsers open AVIF, but many photo apps and upload forms do not. Converting it to JPG gives you a file they all accept.",
      },
      {
        q: "Why do websites save images as AVIF?",
        a: "AVIF makes smaller files than JPG at the same look, so pages load faster. Right-click saving keeps that format.",
      },
      {
        q: "Is the JPG bigger than the AVIF?",
        a: "Usually yes, because JPG compresses less tightly. Lower the quality setting for a smaller file.",
      },
    ],
    relatedSlugs: ["webp-to-jpg", "heic-to-jpg", "png-to-jpg", "compress-image"],
    updatedAt: "2026-12-02",
  },
  {
    slug: "compress-image-to-10kb",
    category: "image",
    engine: "image",
    preset: { kind: "target-size", targetBytes: 10 * KB, userCanSetTarget: true },
    input: IMAGE_INPUT,
    actionLabel: "Compress image",
    primaryKeyword: "compress image to 10kb",
    secondaryKeywords: [
      "reduce image size to 10kb",
      "10kb photo",
      "image under 10 kb",
      "tiny thumbnail",
    ],
    title: "Compress image to 10KB, free and in your browser",
    h1: "Compress image to 10KB",
    blurb: "For the strictest form limits and tiny thumbnails",
    metaDescription:
      "Compress an image to 10KB in your browser, for forms with very strict limits and tiny thumbnails. No upload and no account. The size is checked.",
    shortAnswer:
      "To reduce image size to 10KB, pick the picture and press Compress image. At 10KB the tool has to shrink the picture in pixels as well as lower its quality, so expect a small but readable image under 10 KB.",
    howItWorks: [
      "Pick the photo or scan you need to shrink. Nothing leaves your device.",
      "The target starts at 10KB. Type another size if the form asks for one.",
      "Quality is lowered first, down to 60.",
      "At 10KB that is rarely enough, so the picture is then made smaller in pixels until a 10kb photo fits.",
      "The JPG is checked to be under the target before you download it.",
    ],
    facts: [
      { label: "Target size", value: "10KB by default. You can type another size" },
      {
        label: "Typical result",
        value: "A small picture, often a few hundred pixels wide, so faces and text stay readable but not sharp",
      },
      { label: "Typical use", value: "Forms with very strict limits, and a tiny thumbnail or avatar" },
      { label: "Output format", value: "JPG" },
      RUNS_LOCALLY,
      IMAGE_MAX_SIZE,
      IMAGE_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I compress a photo to 10KB?",
        a: "Pick it here and keep the 10KB target. The tool lowers quality, then size in pixels, and checks the result is under 10KB.",
      },
      {
        q: "Why is my 10KB image so small on screen?",
        a: "10KB holds very little detail, so the picture has to have fewer pixels. Crop it to just the face or signature first to keep more detail where it matters.",
      },
      {
        q: "My form says between 5KB and 10KB. Will this work?",
        a: "Usually, since the tool aims just under the target. If the result is below 5KB, type a target of 9KB and run it again.",
      },
    ],
    relatedSlugs: ["compress-image-to-20kb", "crop-image", "resize-photo-and-signature", "compress-image-to-30kb"],
    updatedAt: "2026-12-02",
  },
  {
    slug: "compress-image-to-30kb",
    category: "image",
    engine: "image",
    preset: { kind: "target-size", targetBytes: 30 * KB, userCanSetTarget: true },
    input: IMAGE_INPUT,
    actionLabel: "Compress image",
    primaryKeyword: "compress image to 30kb",
    secondaryKeywords: [
      "reduce photo size to 30kb",
      "30kb image",
      "photo under 30 kb",
      "id photo for online form",
    ],
    title: "Compress image to 30KB, free and in your browser",
    h1: "Compress image to 30KB",
    blurb: "For ID photos and signatures on application forms",
    metaDescription:
      "Compress an image to 30KB in your browser for ID photos and signatures on online forms. Nothing is uploaded, and the size is checked first.",
    shortAnswer:
      "To reduce photo size to 30KB, pick the picture, keep the 30KB target, and press Compress image. A passport-style face photo usually fits at 30KB with good detail.",
    howItWorks: [
      "Pick the photo, for example an id photo for online form uploads.",
      "Keep the 30KB target, or type the exact limit your form gives.",
      "The tool lowers JPEG quality first and keeps the best quality that fits.",
      "If a 30kb image still cannot be reached, the picture is made smaller in pixels.",
      "The result is checked to be a photo under 30 KB. Download the JPG.",
    ],
    facts: [
      { label: "Target size", value: "30KB by default. You can type another size" },
      {
        label: "Typical result",
        value: "A head and shoulders photo keeps clear detail at this size",
      },
      { label: "Typical use", value: "Photos and signatures on exam, job and visa forms" },
      { label: "Output format", value: "JPG" },
      RUNS_LOCALLY,
      IMAGE_MAX_SIZE,
      IMAGE_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I make a photo 30KB?",
        a: "Pick it here, keep the 30KB target, and press Compress image. The JPG is checked to be under 30KB before you download it.",
      },
      {
        q: "My form wants a photo between 20KB and 30KB. What target should I use?",
        a: "Keep 30KB. The tool aims just under the target, so the result lands above 20KB in most cases.",
      },
      {
        q: "Should I crop the photo first?",
        a: "Yes, if the form wants a face photo. Cropping to the head and shoulders leaves more of the 30KB for the face.",
      },
    ],
    relatedSlugs: ["compress-image-to-20kb", "compress-image-to-50kb", "resize-photo-for-passport", "crop-image"],
    updatedAt: "2026-12-02",
  },
  {
    slug: "compress-image-to-1mb",
    category: "image",
    engine: "image",
    preset: { kind: "target-size", targetBytes: 1 * MB, userCanSetTarget: true },
    input: IMAGE_INPUT,
    actionLabel: "Compress image",
    primaryKeyword: "compress image to 1mb",
    secondaryKeywords: [
      "reduce image size to 1mb",
      "photo under 1mb",
      "1mb image compressor",
      "upload limit of 1 mb",
    ],
    title: "Compress image to 1MB, free and in your browser",
    h1: "Compress image to 1MB",
    blurb: "Full-size phone photos under a 1 MB upload limit",
    metaDescription:
      "Compress a photo to 1MB in your browser and keep it full size and sharp. Made for upload forms with a 1 MB limit. Nothing is uploaded here.",
    shortAnswer:
      "To reduce image size to 1MB, pick the photo and press Compress image. Most phone photos fit under 1 MB with only a lower JPEG quality, so they keep their full size in pixels.",
    howItWorks: [
      "Pick the photo that is too big for an upload limit of 1 MB.",
      "The target starts at 1MB. Type another size if you need one.",
      "This 1mb image compressor lowers JPEG quality first, which is usually enough at this size.",
      "Only if quality 60 is still too big does the picture get fewer pixels.",
      "The result is checked to be a photo under 1MB. Download the JPG.",
    ],
    facts: [
      { label: "Target size", value: "1MB by default. You can type another size" },
      {
        label: "Typical result",
        value: "Full size in pixels for most phone photos, with a lower JPEG quality",
      },
      { label: "Typical use", value: "Upload forms, listings and profiles that cap files at 1 MB" },
      { label: "Output format", value: "JPG" },
      RUNS_LOCALLY,
      IMAGE_MAX_SIZE,
      IMAGE_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I compress a photo to under 1MB?",
        a: "Pick it here and press Compress image. The tool finds the highest JPEG quality that fits under 1MB and checks the size.",
      },
      {
        q: "Will a 1MB photo still look sharp?",
        a: "Yes, for most photos. 1MB is enough to keep a phone photo at full size with a JPEG quality that looks the same on screen.",
      },
      {
        q: "Can I compress an iPhone HEIC photo to 1MB?",
        a: "Yes. The tool opens HEIC in browsers that support it and saves a JPG, which upload forms accept more often.",
      },
    ],
    relatedSlugs: ["compress-image", "compress-image-to-200kb", "compress-multiple-images", "heic-to-jpg"],
    updatedAt: "2026-12-02",
  },
  {
    slug: "pdf-to-png",
    category: "pdf",
    engine: "pdf",
    preset: { kind: "pdf", operation: "to-png" },
    input: PDF_INPUT,
    options: [PDF_DPI, PDF_JPG_PAGES],
    actionLabel: "Convert to PNG",
    primaryKeyword: "pdf to png",
    secondaryKeywords: [
      "convert pdf to png",
      "pdf to png converter",
      "pdf page as png",
      "sharp text in images",
    ],
    title: "PDF to PNG converter, free and in your browser",
    h1: "Convert PDF to PNG",
    blurb: "Lossless page images with crisp text",
    metaDescription:
      "Convert PDF pages to PNG in your browser at 72, 150 or 300 DPI. PNG keeps text and lines crisp. One page or a ZIP of pages, with no upload.",
    shortAnswer:
      "To convert PDF to PNG, pick the PDF, choose a resolution, and press Convert to PNG. Each page becomes a lossless PNG, which keeps sharp text in images better than JPG.",
    howItWorks: [
      "Pick a PDF. PDF.js, Mozilla's PDF reader, opens it in your browser.",
      "Choose 72, 150 or 300 DPI. Higher means larger, sharper pictures.",
      "Leave Pages empty for all of them, or type pages like 1-3, 5 to save one pdf page as PNG or a few.",
      "Press Convert to PNG. This pdf to png converter draws each page on a white background.",
      "One page downloads as a PNG. More pages download as one ZIP file.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Resolution", value: "72, 150 or 300 DPI. The default is 150 DPI" },
      { label: "Output", value: "One PNG, or a ZIP with names like page-001.png" },
      {
        label: "PNG or JPG",
        value: "PNG is lossless, so text and lines stay crisp. Files are larger than JPG",
      },
      { label: "Page limit", value: "Up to 100 pages at a time" },
      { label: "Background", value: "White. Pages are not see-through" },
      PDF_MAX_SIZE,
      PDF_BROWSERS,
    ],
    faqs: [
      {
        q: "Should I convert PDF to PNG or JPG?",
        a: "PNG for pages with text, charts or line drawings, since it is lossless. JPG for scanned photos, since its files are smaller.",
      },
      {
        q: "How do I convert one page of a PDF to PNG?",
        a: "Type the page number in the Pages field, like 4, and press Convert to PNG. You get a single PNG.",
      },
      {
        q: "Which resolution should I choose?",
        a: "150 DPI is sharp on screens. 300 DPI suits printing. 72 DPI makes the smallest files.",
      },
    ],
    relatedSlugs: ["pdf-to-jpg", "split-pdf", "compress-pdf", "merge-pdf"],
    updatedAt: "2026-12-02",
  },
  {
    slug: "rotate-pdf",
    category: "pdf",
    engine: "pdf",
    preset: { kind: "pdf", operation: "rotate" },
    input: PDF_INPUT,
    options: [
      {
        id: "angle",
        label: "Turn",
        choices: [
          { value: "90", label: "90 degrees clockwise" },
          { value: "270", label: "90 degrees counterclockwise" },
          { value: "180", label: "180 degrees, upside down" },
        ],
        defaultValue: "90",
      },
      {
        id: "pages",
        label: "Pages",
        type: "text",
        defaultValue: "",
        placeholder: "All pages",
        hint: "Leave empty to turn every page, or type pages like 2, 5-7.",
      },
    ],
    actionLabel: "Rotate PDF",
    primaryKeyword: "rotate pdf",
    secondaryKeywords: [
      "rotate pdf pages",
      "turn a pdf sideways",
      "fix upside down scan",
      "rotate one page in a pdf",
    ],
    title: "Rotate PDF pages online, free and with no upload",
    h1: "Rotate PDF",
    blurb: "Turn every page or only the ones you type",
    metaDescription:
      "Rotate PDF pages 90 or 180 degrees in your browser. Turn every page or only the ones you type. Text stays selectable, and nothing is uploaded.",
    shortAnswer:
      "To rotate PDF pages, pick the PDF, choose the turn, and press Rotate PDF. Leave Pages empty to turn the whole file, or type page numbers to rotate one page in a PDF. Text stays selectable.",
    howItWorks: [
      "Pick the PDF with the pages that face the wrong way.",
      "Choose 90 degrees clockwise, 90 degrees counterclockwise or 180 degrees to fix upside down scan pages.",
      "Leave Pages empty, or type pages like 2, 5-7 to rotate PDF pages one by one.",
      "Each page gets a new turn added to the one it already had. Nothing is redrawn.",
      "Download the PDF.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Turns", value: "90 degrees either way or 180 degrees" },
      { label: "Pages", value: "Every page, or only the pages you type" },
      {
        label: "Quality",
        value: "Pages are not redrawn. Text stays selectable and images keep their quality",
      },
      { label: "Output", value: "One PDF with the same number of pages" },
      PDF_MAX_SIZE,
      PDF_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I turn a PDF sideways?",
        a: "Pick it here, choose 90 degrees clockwise or counterclockwise, and press Rotate PDF.",
      },
      {
        q: "Can I rotate only one page?",
        a: "Yes. Type that page number in the Pages field. The other pages are left as they are.",
      },
      {
        q: "Does rotating change the PDF quality?",
        a: "No. Only the page's turn setting changes, so text, images and links stay exactly as they were.",
      },
    ],
    relatedSlugs: ["delete-pdf-pages", "split-pdf", "merge-pdf", "compress-pdf"],
    updatedAt: "2026-12-02",
  },
  {
    slug: "delete-pdf-pages",
    category: "pdf",
    engine: "pdf",
    preset: { kind: "pdf", operation: "delete" },
    input: PDF_INPUT,
    options: [
      {
        id: "pages",
        label: "Pages to delete",
        type: "text",
        defaultValue: "",
        placeholder: "2, 5-7",
        hint: "Use commas between pages and a dash for a run of pages.",
      },
    ],
    actionLabel: "Delete pages",
    primaryKeyword: "delete pdf pages",
    secondaryKeywords: [
      "remove pages from pdf",
      "delete a page from a pdf",
      "remove blank pages",
      "pdf page remover",
    ],
    title: "Delete PDF pages online, free and with no upload",
    h1: "Delete PDF pages",
    blurb: "Type the pages to drop and keep the rest",
    metaDescription:
      "Delete pages from a PDF in your browser. Type the pages to remove, like 2 or 5-7, and keep the rest in order. Text stays selectable. No upload.",
    shortAnswer:
      "To remove pages from PDF files, pick the PDF, type the pages to delete, such as 2 or 5-7, and press Delete pages. The pages you keep stay in their order and are not redrawn.",
    howItWorks: [
      "Pick the PDF. It opens in your browser.",
      "Type the pages to delete. To delete a page from a PDF, type just its number.",
      "Use commas and dashes for more, for example to remove blank pages 3, 8 and 12.",
      "This pdf page remover keeps every other page in its original order.",
      "Download the new PDF.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Page list", value: "Numbers and runs, like 2, 5-7, 12" },
      { label: "Quality", value: "Kept pages are not redrawn, so text stays selectable" },
      { label: "Rule", value: "At least one page must be kept" },
      { label: "Output", value: "One PDF with the remaining pages" },
      PDF_MAX_SIZE,
      PDF_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I delete one page from a PDF?",
        a: "Pick the PDF, type that page number, and press Delete pages. Download the new file.",
      },
      {
        q: "Can I delete several pages at once?",
        a: "Yes. Type them with commas and dashes, like 2, 5-7, 12.",
      },
      {
        q: "Is the original PDF changed?",
        a: "No. You download a new PDF, and the file on your device stays as it was.",
      },
    ],
    relatedSlugs: ["split-pdf", "rotate-pdf", "merge-pdf", "compress-pdf"],
    updatedAt: "2026-12-02",
  },
  {
    slug: "compress-pdf",
    category: "pdf",
    engine: "pdf",
    preset: { kind: "pdf", operation: "compress" },
    input: PDF_INPUT,
    options: [
      {
        id: "level",
        label: "Compression",
        choices: [
          { value: "light", label: "Light: 150 DPI, best quality" },
          { value: "medium", label: "Medium: 110 DPI, balanced" },
          { value: "strong", label: "Strong: 72 DPI, smallest file" },
        ],
        defaultValue: "medium",
      },
    ],
    actionLabel: "Compress PDF",
    primaryKeyword: "compress pdf",
    secondaryKeywords: [
      "reduce pdf size",
      "make a scanned pdf smaller",
      "pdf compressor",
      "shrink pdf for email",
    ],
    title: "Compress PDF online, free and with no upload",
    h1: "Compress PDF",
    blurb: "Best for scans and photo-heavy PDFs",
    metaDescription:
      "Compress a PDF in your browser by saving each page as a smaller picture. Best for scans and photo PDFs. Nothing is uploaded, and the size is checked.",
    shortAnswer:
      "To reduce PDF size, pick the file, choose Light, Medium or Strong, and press Compress PDF. Each page is saved as a JPEG picture at a lower resolution, which shrinks scans a lot. Text becomes part of the picture, so it can no longer be selected.",
    howItWorks: [
      "Pick the PDF. PDF.js opens it in your browser.",
      "Choose a level. Medium, at 110 DPI, is the default and works to make a scanned PDF smaller while staying readable.",
      "This pdf compressor draws every page as a JPEG picture and builds a new PDF with the same page sizes.",
      "If the result is not smaller, for example a PDF that is mostly text, the tool tells you and keeps nothing.",
      "Download the smaller PDF, for example to shrink PDF for email.",
    ],
    facts: [
      RUNS_LOCALLY,
      { label: "Method", value: "Each page is redrawn as a JPEG picture at the chosen resolution" },
      { label: "Levels", value: "Light 150 DPI, Medium 110 DPI, Strong 72 DPI" },
      { label: "Best for", value: "Scanned documents and PDFs full of photos" },
      {
        label: "Text",
        value: "Becomes part of the picture, so it can no longer be selected, searched or copied",
      },
      { label: "Page limit", value: "Up to 300 pages at a time" },
      PDF_MAX_SIZE,
      PDF_BROWSERS,
    ],
    faqs: [
      {
        q: "How do I make a PDF smaller for email?",
        a: "Pick it here and press Compress PDF. For scans, Medium usually brings the file well under 25 MB. Then check the size against your email's limit.",
      },
      {
        q: "Why can I not select text after compressing?",
        a: "Every page is saved as a picture, which is what makes scans much smaller. Keep the original if you need to copy text.",
      },
      {
        q: "Why did my PDF not get smaller?",
        a: "PDFs that are mostly typed text are already compact. Turning them into pictures would make them bigger, so the tool stops and tells you.",
      },
      {
        q: "Is my PDF uploaded to compress it?",
        a: "No. The pages are drawn and saved in your browser, so the file stays on your device.",
      },
    ],
    relatedSlugs: ["split-pdf", "pdf-to-jpg", "merge-pdf", "delete-pdf-pages"],
    updatedAt: "2026-12-02",
  },
  {
    slug: "csv-to-json",
    category: "developer",
    engine: "none",
    preset: { kind: "utility", widget: "csv-to-json" },
    actionLabel: "Convert to JSON",
    primaryKeyword: "csv to json",
    secondaryKeywords: [
      "convert csv to json",
      "csv to json converter",
      "spreadsheet to json",
      "quoted fields",
    ],
    title: "CSV to JSON converter, free and in your browser",
    h1: "Convert CSV to JSON",
    blurb: "Headers become keys, with quotes handled correctly",
    metaDescription:
      "Convert CSV to JSON in your browser. The header row becomes keys, quoted fields and line breaks are handled, and nothing you paste is uploaded.",
    shortAnswer:
      "To convert CSV to JSON, paste the CSV or choose a file and press Convert to JSON. With the first row as the header, each line becomes an object with those keys, and the JSON can be copied or downloaded.",
    howItWorks: [
      "Paste CSV or choose a .csv file. Spreadsheet to JSON works by exporting the sheet as CSV first.",
      "The separator is detected from the first line: comma, semicolon or tab. You can also set it.",
      "Quoted fields are read the standard way, so commas, quotes and line breaks inside them stay in the value.",
      "This csv to json converter turns each row into an object keyed by the header. Turn on values to make numbers and true or false real JSON values.",
      "Copy the JSON or download it as data.json.",
    ],
    facts: [
      TEXT_PRIVACY,
      { label: "Separators", value: "Comma, semicolon or tab, detected automatically" },
      {
        label: "Quoting",
        value: "Follows RFC 4180: quoted fields may hold separators, line breaks and doubled quotes",
      },
      { label: "Header row", value: "Becomes the keys. Turn it off to get an array of arrays" },
      { label: "Uneven rows", value: "Missing fields become empty text, and the tool lists the rows" },
      { label: "File size", value: "CSV files up to 20 MB" },
    ],
    faqs: [
      {
        q: "How do I convert a CSV file to JSON?",
        a: "Choose the file or paste its text, then press Convert to JSON. Download the result as data.json or copy it.",
      },
      {
        q: "How do I turn an Excel or Google Sheets file into JSON?",
        a: "Export the sheet as CSV first, from File, Download or Save as. Then convert that CSV here.",
      },
      {
        q: "Why are my numbers in quotes in the JSON?",
        a: "CSV has no types, so every value is text by default. Tick Turn numbers and true or false into values to get real numbers and booleans.",
      },
      {
        q: "Is my data uploaded?",
        a: "No. The CSV is read and converted in your browser tab, and nothing is sent anywhere.",
      },
    ],
    relatedSlugs: ["json-to-csv", "json-formatter", "base64-encode-decode", "word-counter"],
    updatedAt: "2026-12-02",
  },
  {
    slug: "json-to-csv",
    category: "developer",
    engine: "none",
    preset: { kind: "utility", widget: "json-to-csv" },
    actionLabel: "Convert to CSV",
    primaryKeyword: "json to csv",
    secondaryKeywords: [
      "convert json to csv",
      "json to csv converter",
      "open json in excel",
      "array of objects",
    ],
    title: "JSON to CSV converter, free and in your browser",
    h1: "Convert JSON to CSV",
    blurb: "An array of objects becomes rows Excel can open",
    metaDescription:
      "Convert a JSON array to CSV in your browser. Keys become columns, nested values are kept as JSON text, and the file opens in Excel. No upload.",
    shortAnswer:
      "To convert JSON to CSV, paste a JSON array and press Convert to CSV. Every key found in the objects becomes a column, and the CSV downloads with UTF-8 marking so Excel shows accents correctly.",
    howItWorks: [
      "Paste a JSON array, usually an array of objects, or choose a .json file.",
      "This json to csv converter collects every key it finds, in the order first seen, as the columns.",
      "Nested objects and lists are written as JSON text in their cell. Empty and null values become empty cells.",
      "Values with separators, quotes or line breaks are quoted the standard way.",
      "Copy the CSV, or download data.csv to open JSON in Excel or Google Sheets.",
    ],
    facts: [
      TEXT_PRIVACY,
      { label: "Input", value: "A JSON array of objects, of arrays, or of plain values" },
      { label: "Columns", value: "Every key found, in the order it first appears" },
      { label: "Nested values", value: "Written as JSON text inside the cell" },
      { label: "Separators", value: "Comma, semicolon or tab" },
      { label: "Excel", value: "The download starts with a UTF-8 mark so accents show correctly" },
    ],
    faqs: [
      {
        q: "How do I convert JSON to CSV?",
        a: "Paste the JSON array and press Convert to CSV. Download data.csv or copy the text.",
      },
      {
        q: "How do I open a JSON file in Excel?",
        a: "Convert it to CSV here, then open data.csv in Excel. Use the semicolon separator if your Excel uses commas for decimals.",
      },
      {
        q: "What happens to nested objects?",
        a: "They are kept as JSON text in one cell, so no data is lost. Flatten them first if you need separate columns.",
      },
      {
        q: "Why does it say to paste a JSON array?",
        a: "CSV is a table, so the tool needs a list of rows. Wrap a single object in square brackets to make it a one row array.",
      },
    ],
    relatedSlugs: ["csv-to-json", "json-formatter", "url-encode-decode", "hash-generator"],
    updatedAt: "2026-12-02",
  },
  {
    slug: "regex-tester",
    category: "developer",
    engine: "none",
    preset: { kind: "utility", widget: "regex-tester" },
    actionLabel: "Test regex",
    primaryKeyword: "regex tester",
    secondaryKeywords: [
      "test a regular expression online",
      "javascript regex",
      "capture groups",
      "regex replace",
    ],
    title: "Regex tester online, free with JavaScript regex",
    h1: "Regex tester",
    blurb: "Live matches, groups and replace, JavaScript syntax",
    metaDescription:
      "Test a regular expression online with JavaScript regex. See every match highlighted, capture groups, and a replace preview as you type. Nothing is sent.",
    shortAnswer:
      "To test a regular expression online, type the pattern, pick flags, and paste your text. Matches are highlighted as you type, with each match's position and capture groups, and an optional replace preview.",
    howItWorks: [
      "Type a pattern. This regex tester uses JavaScript regex, the same engine as your browser.",
      "Pick flags: all matches, ignore case, multiline, dot matches new line, Unicode or sticky.",
      "Paste the test text. Matches are highlighted and listed with their position.",
      "Capture groups, numbered and named, show under each match.",
      "Type a replacement to preview regex replace, using $1 or $<name> for groups.",
    ],
    facts: [
      TEXT_PRIVACY,
      { label: "Syntax", value: "JavaScript regular expressions, as in your browser" },
      { label: "Flags", value: "g, i, m, s, u and y" },
      { label: "Match list", value: "Up to 1,000 matches counted, the first 50 listed with groups" },
      {
        label: "Safety",
        value: "Each test runs in a worker and is stopped after 1.5 seconds, so a runaway pattern cannot freeze the page",
      },
      { label: "Text limit", value: "200,000 characters" },
    ],
    faqs: [
      {
        q: "Which regex flavor does this tester use?",
        a: "JavaScript, through your browser's own engine. Most simple patterns behave the same in Python, PHP and Java, but lookbehind and named groups can differ.",
      },
      {
        q: "How do I see capture groups?",
        a: "Wrap part of the pattern in parentheses. Each match lists its groups underneath, and named groups like (?<year>\\d{4}) show their names.",
      },
      {
        q: "Why does my pattern only find one match?",
        a: "Without the g flag, JavaScript stops at the first match. Tick All matches.",
      },
      {
        q: "What does 'took too long' mean?",
        a: "The pattern backtracks too much on this text, which can freeze a page. Make repeated parts more specific, for example [^,]* instead of .*.",
      },
    ],
    relatedSlugs: ["json-formatter", "url-encode-decode", "case-converter", "word-counter"],
    updatedAt: "2026-12-02",
  },
  {
    slug: "uuid-generator",
    category: "developer",
    engine: "none",
    preset: { kind: "utility", widget: "uuid-generator" },
    actionLabel: "Generate UUIDs",
    primaryKeyword: "uuid generator",
    secondaryKeywords: [
      "generate uuid",
      "uuid v4",
      "uuid v7",
      "guid generator",
    ],
    title: "UUID generator: version 4 and 7, free in your browser",
    h1: "UUID generator",
    blurb: "Random v4 or time-sorted v7, up to 100 at once",
    metaDescription:
      "Generate UUID v4 or UUID v7 in your browser, up to 100 at once, with upper case and no-dash options. Made with the browser's secure random generator.",
    shortAnswer:
      "To generate UUIDs, pick version 4 for fully random IDs or version 7 for IDs that sort by time, choose how many, and press Generate UUIDs. They come from your browser's secure random generator.",
    howItWorks: [
      "Pick UUID v4, which is random, or UUID v7, which starts with the time so new IDs sort last.",
      "Choose how many, from 1 to 100.",
      "Tick upper case or no dashes if your system needs that format. A GUID generator in Windows uses the same format.",
      "Press Generate UUIDs. The random part comes from crypto.getRandomValues.",
      "Copy all of them at once.",
    ],
    facts: [
      TEXT_PRIVACY,
      { label: "Versions", value: "Version 4, random, and version 7, sorted by time, from RFC 9562" },
      { label: "Randomness", value: "The browser's secure random generator, crypto.getRandomValues" },
      { label: "Format", value: "36 characters with dashes, or 32 without. Lower or upper case" },
      { label: "Batch", value: "1, 5, 10, 50 or 100 at a time" },
    ],
    faqs: [
      {
        q: "Should I use UUID v4 or v7?",
        a: "Use v7 for database keys, since IDs made later sort later and keep indexes tidy. Use v4 when the ID should reveal nothing, not even the time.",
      },
      {
        q: "Is a GUID the same as a UUID?",
        a: "Yes. GUID is Microsoft's name for the same 128-bit format.",
      },
      {
        q: "Can two generated UUIDs be the same?",
        a: "In practice no. A v4 UUID has 122 random bits, so a repeat is far less likely than a hardware fault.",
      },
    ],
    relatedSlugs: ["hash-generator", "password-generator", "base64-encode-decode", "unix-timestamp-converter"],
    updatedAt: "2026-12-02",
  },
  {
    slug: "hash-generator",
    category: "developer",
    engine: "none",
    preset: { kind: "utility", widget: "hash-generator" },
    actionLabel: "Make hashes",
    primaryKeyword: "hash generator",
    secondaryKeywords: [
      "sha256 hash",
      "md5 hash",
      "file checksum",
      "sha512",
    ],
    title: "Hash generator: MD5, SHA-1, SHA-256 and SHA-512",
    h1: "Hash generator",
    blurb: "MD5 and SHA hashes of text or a file",
    metaDescription:
      "Make MD5, SHA-1, SHA-256, SHA-384 and SHA-512 hashes of text or a file in your browser. Check a download's file checksum. Nothing is uploaded.",
    shortAnswer:
      "To make a hash, type text or choose a file. This hash generator shows the MD5, SHA-1, SHA-256, SHA-384 and SHA-512 at once, so you can compare a file checksum with the one a download page gives.",
    howItWorks: [
      "Type or paste text, or choose a file of up to 200 MB.",
      "Text is read as UTF-8 bytes, the way most systems hash it.",
      "Each SHA256 hash and the other SHA versions are made by the browser's Web Crypto.",
      "The MD5 hash is computed by the page itself, since browsers do not include MD5.",
      "Copy any hash, or compare it with the checksum on a download page. SHA512 is the longest, at 128 hex characters.",
    ],
    facts: [
      TEXT_PRIVACY,
      { label: "Algorithms", value: "MD5, SHA-1, SHA-256, SHA-384 and SHA-512" },
      { label: "Input", value: "Text as UTF-8, or a file up to 200 MB" },
      { label: "Output", value: "Lower case hexadecimal" },
      {
        label: "Security note",
        value: "MD5 and SHA-1 are fine for checking downloads but not for passwords or signatures",
      },
    ],
    faqs: [
      {
        q: "How do I check a file's SHA-256 checksum?",
        a: "Choose the file here and compare the SHA-256 line with the value on the download page. If any character differs, the file is not the same.",
      },
      {
        q: "Is MD5 still safe to use?",
        a: "For spotting a damaged download, yes. For passwords or anything an attacker could forge, no. Use SHA-256 or a password hashing function.",
      },
      {
        q: "Why is my hash different from another tool's?",
        a: "Usually a hidden difference in the text, such as a trailing space or line break, or a different text encoding. This tool uses UTF-8.",
      },
      {
        q: "Is my file uploaded to be hashed?",
        a: "No. The file is read and hashed in your browser.",
      },
    ],
    relatedSlugs: ["uuid-generator", "password-generator", "base64-encode-decode", "image-to-base64"],
    updatedAt: "2026-12-02",
  },
  {
    slug: "url-encode-decode",
    category: "developer",
    engine: "none",
    preset: { kind: "utility", widget: "url-encode-decode" },
    actionLabel: "Encode",
    primaryKeyword: "url encode",
    secondaryKeywords: [
      "url decode",
      "percent encoding",
      "encodeuricomponent",
      "query string",
    ],
    title: "URL encode and decode online, free in your browser",
    h1: "URL encode and decode",
    blurb: "Percent-encode a link part or decode one back",
    metaDescription:
      "URL encode or decode text in your browser. Encode a query string value or a whole URL with percent encoding, or decode it back. Nothing is sent.",
    shortAnswer:
      "To URL encode text, paste it and press Encode. Spaces, accents and symbols become percent encoding like %20, so the text is safe in a link. Press Decode to turn it back. URL decode also turns + into spaces when the box is ticked.",
    howItWorks: [
      "Paste the text or link.",
      "Choose what you are encoding: a part of a URL, such as one value in a query string, or a whole URL.",
      "Press Encode. A part uses encodeURIComponent, which also encodes / ? & and =.",
      "A whole URL uses encodeURI, which keeps the characters that give a link its structure.",
      "Press Decode to reverse it. A % not followed by two hex digits is reported.",
    ],
    facts: [
      TEXT_PRIVACY,
      { label: "Part of a URL", value: "encodeURIComponent: everything except letters, digits and - _ . ! ~ * ' ( )" },
      { label: "Whole URL", value: "encodeURI: keeps / ? & = # : and other link characters" },
      { label: "Text encoding", value: "UTF-8, so é becomes %C3%A9" },
      { label: "Plus signs", value: "Read as spaces when decoding, if the box is ticked" },
    ],
    faqs: [
      {
        q: "What is URL encoding?",
        a: "Replacing characters that are not allowed in a link with a % and two hex digits. A space becomes %20, for example.",
      },
      {
        q: "Should I encode the whole URL or just a part?",
        a: "Usually a part. Encode each value you put in a query string, so a & or = in it does not break the link.",
      },
      {
        q: "Why do some links use + for spaces?",
        a: "HTML forms send spaces as +. Tick the box to read + as a space when decoding such links.",
      },
    ],
    relatedSlugs: ["base64-encode-decode", "json-formatter", "regex-tester", "qr-code-generator"],
    updatedAt: "2026-12-02",
  },
  {
    slug: "unix-timestamp-converter",
    category: "developer",
    engine: "none",
    preset: { kind: "utility", widget: "unix-timestamp-converter" },
    actionLabel: "Convert timestamp",
    primaryKeyword: "unix timestamp converter",
    secondaryKeywords: [
      "epoch converter",
      "timestamp to date",
      "date to timestamp",
      "milliseconds",
    ],
    title: "Unix timestamp converter: epoch to date and back",
    h1: "Unix timestamp converter",
    blurb: "Epoch seconds or milliseconds to a date and back",
    metaDescription:
      "Convert a Unix timestamp to a date in UTC and your time zone, or a date to a timestamp. Seconds and milliseconds are detected for you. Free and private.",
    shortAnswer:
      "To convert a Unix timestamp to a date, paste the number. The tool reads it as seconds or milliseconds and shows the date in UTC, in your time zone and as ISO 8601. It also turns a date and time into a timestamp.",
    howItWorks: [
      "The current Unix time is shown at the top and updates every second.",
      "For timestamp to date, paste a number. Values of 100 billion or more are read as milliseconds.",
      "This epoch converter shows UTC, your local time, ISO 8601 and how long ago or from now it is.",
      "For date to timestamp, pick a date and time and say if it is in your time zone or UTC.",
      "Copy the seconds or milliseconds.",
    ],
    facts: [
      TEXT_PRIVACY,
      { label: "Unix time", value: "Seconds since 1 January 1970 at 00:00 UTC, without leap seconds" },
      { label: "Units", value: "Seconds or milliseconds, detected from the size of the number" },
      { label: "Outputs", value: "UTC, your time zone, ISO 8601 and relative time" },
      { label: "Time zone", value: "Read from your browser's settings" },
    ],
    faqs: [
      {
        q: "What is a Unix timestamp?",
        a: "The number of seconds since 1 January 1970 at midnight UTC. It is the same number everywhere, whatever the time zone.",
      },
      {
        q: "Is my timestamp in seconds or milliseconds?",
        a: "Today a timestamp in seconds has 10 digits and one in milliseconds has 13. The tool detects which one you pasted.",
      },
      {
        q: "What happens in 2038?",
        a: "Systems that store Unix time in a signed 32-bit number overflow on 19 January 2038. Browsers and modern systems use larger numbers, so they are not affected.",
      },
    ],
    relatedSlugs: ["uuid-generator", "json-formatter", "regex-tester", "percentage-calculator"],
    updatedAt: "2026-12-02",
  },
  {
    slug: "image-to-base64",
    category: "developer",
    engine: "none",
    preset: { kind: "utility", widget: "image-to-base64" },
    actionLabel: "Convert image",
    primaryKeyword: "image to base64",
    secondaryKeywords: [
      "convert image to base64",
      "data url",
      "base64 image for css",
      "embed image in html",
    ],
    title: "Image to Base64 converter, free and in your browser",
    h1: "Convert image to Base64",
    blurb: "Data URL, plain Base64, CSS or an img tag",
    metaDescription:
      "Convert an image to Base64 in your browser. Copy it as a data URL, plain Base64, a CSS background or an HTML img tag. The image is never uploaded.",
    shortAnswer:
      "To convert image to Base64, drop or choose the picture. The tool shows it as a data URL ready to paste, or as plain Base64, a CSS background rule or an HTML img tag.",
    howItWorks: [
      "Drop, paste or choose a PNG, JPG, WebP, GIF or SVG of up to 10 MB.",
      "The browser reads the file and encodes it as a data URL, the image written as text.",
      "Pick how to copy it: the data URL, plain Base64, a base64 image for CSS, or a tag to embed image in HTML.",
      "Copy the text and paste it into your code.",
    ],
    facts: [
      { label: "Where it runs", value: "In your browser. The image is never uploaded" },
      { label: "Formats", value: "PNG, JPG, WebP, GIF, SVG and other image types" },
      { label: "Size", value: "Base64 text is about a third larger than the image itself" },
      { label: "Max image size", value: "10 MB" },
      { label: "Copy formats", value: "Data URL, plain Base64, CSS background-image or an HTML img tag" },
    ],
    faqs: [
      {
        q: "When should I embed an image as Base64?",
        a: "For small icons and images in emails, CSS or a single HTML file, where one fewer download helps. Large photos are better as normal files, since Base64 makes them a third bigger.",
      },
      {
        q: "What is a data URL?",
        a: "A link that holds the file itself, starting with data:image/png;base64, followed by the encoded image. Browsers show it like any image link.",
      },
      {
        q: "How do I turn Base64 back into an image?",
        a: "Paste the full data URL into a browser's address bar and save the image that opens.",
      },
    ],
    relatedSlugs: ["base64-encode-decode", "favicon-generator", "compress-image", "hash-generator"],
    updatedAt: "2026-12-02",
  },
];

export function getCategory(id: string): CategoryInfo | undefined {
  return CATEGORIES.find((category) => category.id === id);
}

export function toolsIn(category: Category): Tool[] {
  return tools.filter((tool) => tool.category === category);
}

export function getTool(slug: string): Tool | undefined {
  return tools.find((tool) => tool.slug === slug);
}

export function getRelatedTools(tool: Tool): Tool[] {
  return tool.relatedSlugs
    .map((slug) => getTool(slug))
    .filter((related): related is Tool => related !== undefined);
}

export function toolUpdatedAt(tool: Tool): string {
  if (tool.updatedAt) return tool.updatedAt;
  if (tool.preset.kind === "target-size" && tool.preset.limitId) {
    const checked = limits[tool.preset.limitId].checked;
    return checked > SITE_UPDATED_AT ? checked : SITE_UPDATED_AT;
  }
  return SITE_UPDATED_AT;
}

export function categoryUpdatedAt(category: CategoryInfo): string {
  return category.updatedAt ?? SITE_UPDATED_AT;
}
