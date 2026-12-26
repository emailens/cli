import { afterAll, beforeAll, describe, expect, setDefaultTimeout, test } from "bun:test";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

// Every command that fails says why. With --json or --quiet the spinner that
// carried the message is off, and a CI job got exit code 1 and nothing else.
setDefaultTimeout(30_000);

const ENTRY = resolve(import.meta.dir, "../index.ts");
let dir: string;

beforeAll(() => {
  dir = mkdtempSync(join(tmpdir(), "emailens-errors-"));
  writeFileSync(join(dir, "bad.mjml"), "<mj-body>no root element</mj-body>");
  writeFileSync(join(dir, "ok.html"), '<html><body><div style="display:flex">Hi</div></body></html>');
});
afterAll(() => rmSync(dir, { recursive: true, force: true }));

async function run(...args: string[]) {
  const env: Record<string, string | undefined> = { ...process.env, NO_COLOR: "1" };
  delete env.ANTHROPIC_API_KEY;
  delete env.BROWSERLESS_URL;
  const proc = Bun.spawn(["bun", ENTRY, ...args], { cwd: dir, stdout: "pipe", stderr: "pipe", env });
  const [stdout, stderr] = await Promise.all([new Response(proc.stdout).text(), new Response(proc.stderr).text()]);
  return { exitCode: await proc.exited, stdout, stderr };
}

describe("a failure is never silent", () => {
  // export --json writes files and keeps its spinner; --quiet turns it off.
  const quiet: [string, string][] = [
    ["analyze", "--json"],
    ["analyze", "--quiet"],
    ["preview", "--json"],
    ["audit", "--json"],
    ["fix", "--json"],
    ["export", "--quiet"],
  ];

  test.each(quiet)("%s %s: a template that does not compile", async (command, flag) => {
    const r = await run(command, "bad.mjml", "--format", "mjml", flag);
    expect(r.exitCode).toBe(1);
    expect(r.stderr).toContain("Compilation failed (validation)");
    expect(r.stderr).toContain("<mjml>");
    // stdout is what a script parses.
    expect(r.stdout).toBe("");
  });

  test.each(quiet)("%s %s: a file that is not there", async (command, flag) => {
    const r = await run(command, "missing.html", flag);
    expect(r.exitCode).toBe(1);
    expect(r.stderr).toContain("missing.html");
    expect(r.stdout).toBe("");
  });

  test("without the flags the message is printed once", async () => {
    const r = await run("analyze", "bad.mjml", "--format", "mjml");
    expect(r.exitCode).toBe(1);
    expect(r.stderr.split("Compilation failed").length - 1).toBe(1);
  });

  test("fix --json without an API key says so", async () => {
    const r = await run("fix", "ok.html", "--json");
    expect(r.exitCode).toBe(1);
    expect(r.stderr).toContain("ANTHROPIC_API_KEY");
  });

  test("preview --json says the screenshots were skipped, and stdout stays JSON", async () => {
    const r = await run("preview", "ok.html", "--json", "--screenshots");
    expect(r.stderr).toContain("Screenshots skipped");
    expect(() => JSON.parse(r.stdout)).not.toThrow();
  });
});
