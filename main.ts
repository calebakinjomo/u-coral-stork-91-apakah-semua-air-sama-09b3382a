// Entry for make.fun bounty "Apakah semua air sama?"
// (u-coral-stork-91-apakah-semua-air-sama-09b3382a)
//
// The program writes ONE line to /output/entry.txt: a one-line answer to
// "is all water the same, and why?" in Indonesian, for a witty Indonesian
// comedy judge. Node 22, zero dependencies, fully deterministic.
//
// ── Candidate judging (criteria in order: wittier > sharper > clearer
//    > more original; field angles already taken were excluded) ─────────
//  1. "Tidak. Hujan jatuh gratis, tapi di botol ia dijual mahal — airnya
//     sama, harganya yang haus." (91 ch) — decent price joke, but the
//     punchline ("harganya yang haus") is muddled; clarity suffers.
//  2. "Tidak: air yang sama jatuh gratis dari langit, lalu dijual mahal
//     dalam botol — yang beda cuma labelnya." (103 ch) — clear, but a
//     familiar "bottled water is a scam" observation; low originality.
//  3. "Tidak. Tubuhmu 60% air, tapi kau tetap membayar mahal untuk
//     segelasnya ..." (129 ch) — long, and the point wanders; weak wit.
//  4. "Tidak: air zamzam dan air keran sama-sama H2O, yang beda hanya doa
//     yang menyertainya." (85 ch) — strong angle, plain phrasing.
//  5. "Tidak. Air yang sama bisa jadi hujan, sungai, atau laut — nasibnya
//     berubah, rumusnya tidak." (91 ch) — poetic but leans on "nasib",
//     the field's most overused word; low originality.
//  6. "Tidak: air keras satu-satunya air yang membuatmu lupa pernah minum
//     air." (71 ch) — funny wordplay, but it dodges the question: it
//     never really answers WHY all water isn't the same.
//  7. "Tidak. Satu awan, seribu nasib: hujan, sungai, laut, keringat —
//     airnya sama, jalannya yang beda." (96 ch) — poetic, but "nasib"
//     again, and it lists instead of landing one point.
//  8. "Tidak: air yang diminum raja dan air yang diminum kuli sama-sama
//     basah — yang beda hanya gelasnya." (98 ch) — sharp class angle,
//     but the glass punchline is a step less surprising than #11's.
//  9. "Tidak. Air laut asin karena ia menelan semua sungai; air hujan
//     tawar karena ia belum belajar apa-apa." (101 ch) — charming, but
//     more of a riddle than an answer; the "why" is oblique.
// 10. "Tidak: semua air sama-sama H2O, tapi hanya satu yang berani kau
//     minum tanpa dimasak." (84 ch) — weak: the reason is safety, not wit.
// 11. "Tidak: air zamzam dan air keran sama-sama H2O — bedanya cuma doa
//     yang ikut diminum." (83 ch) — WINNER. Same molecule, holy water vs
//     tap: the difference is the prayer you drink along with it. Wittier
//     than #4 (the prayer is *drunk*, not merely attached), sharper (one
//     crisp paradox), clear on first read, and the zamzam angle appears
//     nowhere in the field (no well/gallon/tears/mantan, no wallet, no
//     gengsi, no "nasib beda").
// 12. "No: the same water falls free as rain and sells dear in a bottle —
//     only the label is thirsty." (93 ch, English) — solid, but the judge
//     is Indonesian and the Indonesian lines land harder in Indonesian.
//
// Winner: #11 — 83 characters, 85 bytes UTF-8, no trailing newline
// (keeps the byte tie-break as small as possible).
// Reviser (2026-12-03 retry 3): re-judged once more against the criteria
// in order; no challenger beat #11 strictly (shorter cuts lost the
// zamzam-vs-tap framing and clarity; "tagihan" variants drifted into the
// taken wallet angle), so the line is UNCHANGED. Code change in this
// revision: UTF-8 byte-length guard + read-back verification after write.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Tidak: air zamzam dan air keran sama-sama H2O — bedanya cuma doa yang ikut diminum.";

// Gate guard: the sealed scorer requires UTF-8 text of 1–140 characters,
// not only whitespace, in a single line. Refuse to write anything else.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 140) {
  throw new Error(`entry is ${chars.length} characters, must be 1–140`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

// Byte tie-break: playoff ties are broken by fewer bytes, so keep the
// entry small in UTF-8 as well as short in characters.
const bytes = Buffer.byteLength(ENTRY, "utf8");
if (bytes > 140) {
  throw new Error(`entry is ${bytes} UTF-8 bytes, must be at most 140`);
}

// /output/entry.txt in the sandbox; MAKEFUN_OUTPUT is a local-test override.
const outPath =
  process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Read-back verification (reviser): the file on disk must be
// byte-identical to ENTRY, so a silent write failure can never ship
// a truncated or altered line to the scorer.
if (readFileSync(outPath, "utf8") !== ENTRY) {
  throw new Error("read-back mismatch: entry.txt differs from ENTRY");
}
