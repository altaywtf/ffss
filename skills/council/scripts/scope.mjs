import { execFileSync } from "node:child_process";
import { existsSync, realpathSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, isAbsolute, join, relative } from "node:path";
import { pathToFileURL } from "node:url";

function git(cwd, ...args) {
  const env = { ...process.env };
  for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_COMMON_DIR"]) delete env[key];
  return execFileSync("git", args, { cwd, env, encoding: "utf8" });
}

function* ancestors(path, root) {
  for (;;) {
    yield path;
    if (path === root || dirname(path) === path) return;
    path = dirname(path);
  }
}

export function scope(target, keys) {
  const entries = new Map();
  for (const key of keys) {
    if (/[*?{}[\]]/.test(key)) throw Error(`Unsupported glob: ${key}`);
    const path = key.startsWith("~/") ? join(homedir(), key.slice(2)) : key;
    if (!isAbsolute(path)) throw Error(`Expected absolute directory: ${key}`);
    if (!existsSync(path)) continue; // A checkout on another host.
    const dir = realpathSync(path);
    if (!statSync(dir).isDirectory()) throw Error(`Expected directory: ${key}`);
    if (entries.has(dir)) throw Error(`Duplicate scope: ${key}`);
    entries.set(dir, key);
  }

  const path = realpathSync(target);
  const dir = statSync(path).isDirectory() ? path : dirname(path);
  const root = [...ancestors(dir)].find(p => existsSync(join(p, ".git")));
  const match = (start, boundary) =>
    entries.get([...ancestors(start, boundary)].find(p => entries.has(p))) ?? null;
  const local = match(dir, root);
  if (local || !root) return local;

  // Git lists the main worktree first, even when invoked from a linked tree.
  const [first] = git(root, "worktree", "list", "--porcelain", "-z").split("\0");
  if (!first.startsWith("worktree ")) throw Error("Cannot identify main worktree");
  const main = realpathSync(first.slice("worktree ".length));
  if (main === root || !existsSync(join(main, ".git"))) return null;
  const mapped = join(main, relative(root, dir));
  for (const candidate of ancestors(mapped, main)) {
    if (candidate !== main && existsSync(join(candidate, ".git"))) return null;
  }
  return match(mapped, main);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [target, ...keys] = process.argv.slice(2);
  console.log(JSON.stringify(scope(target, keys)));
}
