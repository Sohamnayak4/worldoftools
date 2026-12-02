// Hashes and UUIDs. Pure functions with no React, so they run on the page
// directly. Nothing here sends data anywhere.

// ---- MD5 (RFC 1321) ----

// Per-round shift amounts and sine-derived constants from RFC 1321.
const SHIFTS = [
  7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
  5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
  4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
  6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21,
];
const CONSTANTS = Array.from(
  { length: 64 },
  (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296) | 0,
);

// Runs one 64-byte block of `src`, starting at `offset`, into the state `h`.
function md5Block(h: Int32Array, words: Int32Array, src: Uint8Array, offset: number): void {
  for (let j = 0; j < 16; j++) {
    const o = offset + j * 4;
    words[j] = src[o] | (src[o + 1] << 8) | (src[o + 2] << 16) | (src[o + 3] << 24);
  }
  let a = h[0];
  let b = h[1];
  let c = h[2];
  let d = h[3];
  for (let i = 0; i < 64; i++) {
    let f: number;
    let g: number;
    if (i < 16) {
      f = (b & c) | (~b & d);
      g = i;
    } else if (i < 32) {
      f = (d & b) | (~d & c);
      g = (5 * i + 1) & 15;
    } else if (i < 48) {
      f = b ^ c ^ d;
      g = (3 * i + 5) & 15;
    } else {
      f = c ^ (b | ~d);
      g = (7 * i) & 15;
    }
    const sum = (a + f + CONSTANTS[i] + words[g]) | 0;
    const shift = SHIFTS[i];
    const rotated = (sum << shift) | (sum >>> (32 - shift));
    a = d;
    d = c;
    c = b;
    b = (b + rotated) | 0;
  }
  h[0] = (h[0] + a) | 0;
  h[1] = (h[1] + b) | 0;
  h[2] = (h[2] + c) | 0;
  h[3] = (h[3] + d) | 0;
}

// MD5 of the bytes as 32 lowercase hex characters.
export function md5(bytes: Uint8Array): string {
  const h = new Int32Array([0x67452301, 0xefcdab89 | 0, 0x98badcfe | 0, 0x10325476]);
  const words = new Int32Array(16);

  // Full blocks are read straight from the input, so large files are not copied.
  const fullBlocks = Math.floor(bytes.length / 64);
  for (let i = 0; i < fullBlocks; i++) md5Block(h, words, bytes, i * 64);

  // The last block gets the 0x80 marker, zero padding and the length in bits
  // as a 64-bit little-endian number. It takes two blocks when the rest does
  // not leave room for the length.
  const rest = bytes.length - fullBlocks * 64;
  const tail = new Uint8Array(rest < 56 ? 64 : 128);
  tail.set(bytes.subarray(fullBlocks * 64));
  tail[rest] = 0x80;
  const bitLength = bytes.length * 8;
  const low = bitLength % 4294967296;
  const high = Math.floor(bitLength / 4294967296);
  for (let k = 0; k < 4; k++) {
    tail[tail.length - 8 + k] = (low >>> (8 * k)) & 0xff;
    tail[tail.length - 4 + k] = (high >>> (8 * k)) & 0xff;
  }
  for (let o = 0; o < tail.length; o += 64) md5Block(h, words, tail, o);

  let hex = "";
  for (let i = 0; i < 4; i++) {
    for (let k = 0; k < 4; k++) {
      hex += ((h[i] >>> (8 * k)) & 0xff).toString(16).padStart(2, "0");
    }
  }
  return hex;
}

// ---- SHA family (Web Crypto) ----

export async function sha(
  algorithm: "SHA-1" | "SHA-256" | "SHA-384" | "SHA-512",
  bytes: Uint8Array,
): Promise<string> {
  const digest = await crypto.subtle.digest(algorithm, bytes as Uint8Array<ArrayBuffer>);
  return toHex(new Uint8Array(digest));
}

// ---- UUIDs ----

function toHex(bytes: Uint8Array): string {
  let hex = "";
  for (const byte of bytes) hex += byte.toString(16).padStart(2, "0");
  return hex;
}

// Formats 16 bytes as 8-4-4-4-12 hex groups.
function formatUuid(bytes: Uint8Array): string {
  const hex = toHex(bytes);
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

// A random version 4 UUID (RFC 9562).
export function uuidV4(): string {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40; // version 4
  bytes[8] = (bytes[8] & 0x3f) | 0x80; // RFC variant
  return formatUuid(bytes);
}

// A time-ordered version 7 UUID (RFC 9562): 48-bit Unix milliseconds, then random bits.
export function uuidV7(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  const ms = Date.now();
  for (let i = 0; i < 6; i++) {
    bytes[5 - i] = Math.floor(ms / 256 ** i) % 256;
  }
  bytes[6] = (bytes[6] & 0x0f) | 0x70; // version 7
  bytes[8] = (bytes[8] & 0x3f) | 0x80; // RFC variant
  return formatUuid(bytes);
}
