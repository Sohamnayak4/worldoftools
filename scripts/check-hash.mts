// Known-answer checks for lib/engines/hash. Run with: npx tsx scripts/check-hash.mts
import { md5, sha, uuidV4, uuidV7 } from "../lib/engines/hash";

function expect(label: string, actual: string, expected: string): void {
  if (actual !== expected) {
    throw new Error(`${label}: expected ${expected}, got ${actual}`);
  }
}

const encoder = new TextEncoder();
const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const UUID_V7 = /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

expect("md5 empty", md5(new Uint8Array()), "d41d8cd98f00b204e9800998ecf8427e");
expect("md5 abc", md5(encoder.encode("abc")), "900150983cd24fb0d6963f7d28e17f72");
expect(
  "md5 fox",
  md5(encoder.encode("The quick brown fox jumps over the lazy dog")),
  "9e107d9d372bb6826bd81d3542a419d6",
);
expect("md5 million a", md5(new Uint8Array(1_000_000).fill(0x61)), "7707d6ae4e027c70eea2a935c2296f21");

expect(
  "sha256 abc",
  await sha("SHA-256", encoder.encode("abc")),
  "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
);

const v4 = uuidV4();
if (!UUID_V4.test(v4)) throw new Error(`uuidV4 shape: ${v4}`);

const before = Date.now();
const v7 = uuidV7();
const after = Date.now();
if (!UUID_V7.test(v7)) throw new Error(`uuidV7 shape: ${v7}`);
const stamp = parseInt(v7.slice(0, 8) + v7.slice(9, 13), 16);
if (stamp < before - 1000 || stamp > after + 1000) {
  throw new Error(`uuidV7 time: ${stamp} is not near ${before}`);
}

console.log("hash ok");
