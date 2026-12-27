import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";

const root = resolve(import.meta.dirname, "../..");

test("the plugin ships no symlinks", () => {
  const links = execFileSync("git", ["ls-files", "-s"], { cwd: root, encoding: "utf8" })
    .split("\n")
    .filter(line => line.startsWith("120000 "));
  assert.deepEqual(links, []);
});

test("grilling ships with Matt Pocock's MIT notice", () => {
  const license = readFileSync(resolve(root, "skills/grilling/LICENSE"), "utf8");
  assert.match(license, /Copyright \(c\) 2026 Matt Pocock/);
  assert.match(license, /Permission is hereby granted/);
});
