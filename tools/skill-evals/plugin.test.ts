import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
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
  const license = readFileSync(resolve(root, "skills/slopflow/references/grilling.LICENSE"), "utf8");
  assert.match(license, /Copyright \(c\) 2026 Matt Pocock/);
  assert.match(license, /Permission is hereby granted/);
});

test("the installed plugin has both defaults and only courier loads implicitly", () => {
  assert.deepEqual(readdirSync(resolve(root, "rules")).sort(), ["principles.md", "working-with-me.md"]);
  const skills = readdirSync(resolve(root, "skills")).sort();
  assert.deepEqual(skills, ["slopaudit", "slopbuild", "slopclean", "slopcouncil", "slopcourier", "slopdesign", "slopflow", "slopverify"]);
  for (const name of skills) {
    const base = resolve(root, "skills", name);
    const manual = name !== "slopcourier";
    const header = readFileSync(resolve(base, "SKILL.md"), "utf8").split("---")[1];
    assert.equal(/^disable-model-invocation: true$/m.test(header), manual, name);
    assert.ok(readFileSync(resolve(base, "agents/openai.yaml"), "utf8").includes(`allow_implicit_invocation: ${!manual}`), name);
  }
});
