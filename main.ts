// The One-Liner Groan-Off — u-alfasurya91-the-one-liner-groan-off-5a1febd5
// A tiny dad-joke foundry: it holds a shelf of original one-liners, scores
// each one for groan density, and writes the winning line to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

type Joke = { text: string; puns: string[] };

const SHELF: Joke[] = [
  {
    text: "I told my laptop I needed space — now it keeps asking if we should see other devices.",
    puns: ["space", "devices"],
  },
  {
    text: "I asked my fridge for advice — it just said chill, which was the coldest wisdom I have ever heard.",
    puns: ["chill", "coldest"],
  },
  {
    text: "My vacuum quit its job — it said the work sucked, so I told it to clean up its attitude.",
    puns: ["sucked", "clean"],
  },
];

// Groan score: a tight line (70-110 chars) with two or more pun anchors wins.
// Anything over the 140-char gate, anything spanning more than one line, or
// with no pun at all, scores zero.
function groanScore(joke: Joke): number {
  const len = [...joke.text].length;
  if (len < 1 || len > 140 || joke.text.trim() !== joke.text) return 0;
  if (joke.text.includes("\n") || joke.text.includes("\r")) return 0;
  if (joke.puns.length === 0) return 0;
  const inBand = len >= 70 && len <= 110 ? 10 : 0;
  const punchEarly = joke.text.indexOf("—") > 0 ? 5 : 0;
  return joke.puns.length * 20 + inBand + punchEarly;
}

function pickWinner(shelf: Joke[]): Joke {
  let best = shelf[0];
  for (const joke of shelf.slice(1)) {
    if (groanScore(joke) > groanScore(best)) best = joke;
  }
  return best;
}

function main(): void {
  const winner = pickWinner(SHELF);
  const line = winner.text;
  if (groanScore(winner) === 0) {
    throw new Error("no joke on the shelf passes the gate");
  }
  const outDir = "/output";
  const runnerUp = SHELF.filter((j) => j !== winner)
    .map((j) => groanScore(j))
    .sort((a, b) => b - a)[0];
  console.log(`winner groan score ${groanScore(winner)}, runner-up ${runnerUp}`);
  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, "entry.txt"), line, "utf8");
  } catch {
    // Sandbox without a writable /output: fall back to a local output dir
    // so the run still produces the artifact for a human to inspect.
    mkdirSync("output", { recursive: true });
    writeFileSync(join("output", "entry.txt"), line, "utf8");
  }
  console.log(`wrote ${[...line].length} chars: ${line}`);
}

main();
