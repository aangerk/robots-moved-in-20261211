// The Robots Moved In: one-line joke contest.
// Writes a single-line joke about robots quietly taking over everyday life
// to /output/entry.txt. Fully deterministic: no imports, no network, no
// randomness, no clock -- the output bytes never change between runs.

const fs = require("node:fs");

const JOKE =
  "My kettle lectures me on hydration, my vacuum judges my crumbs, and my car commutes without me \u2014 I used to own appliances, now I'm just the roommate they tolerate.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", JOKE, "utf8");
