import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const ROOT = process.cwd();
const OUTPUT_PATH = path.join(ROOT, "data", "generated", "test-stats.json");
const VITEST_ENTRY = path.join(ROOT, "node_modules", "vitest", "vitest.mjs");
const isCheckMode = process.argv.includes("--check");

function collectTestCount() {
  const stdout = execFileSync(process.execPath, [VITEST_ENTRY, "list", "--json"], {
    cwd: ROOT,
    encoding: "utf8",
    maxBuffer: 16 * 1024 * 1024,
  });

  const startIdx = stdout.indexOf("[");
  if (startIdx === -1) {
    throw new Error("[test-stats] Expected JSON array output from vitest list --json.");
  }

  const parsed = JSON.parse(stdout.slice(startIdx));
  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error("[test-stats] vitest list --json returned zero tests.");
  }

  return parsed.length;
}

const currentCount = collectTestCount();
const nextPayload = `${JSON.stringify({ verifiedTestCount: currentCount }, null, 2)}\n`;

let existingCount = null;
if (fs.existsSync(OUTPUT_PATH)) {
  try {
    const existingRaw = JSON.parse(fs.readFileSync(OUTPUT_PATH, "utf8"));
    if (typeof existingRaw.verifiedTestCount === "number") {
      existingCount = existingRaw.verifiedTestCount;
    }
  } catch {
    existingCount = null;
  }
}

if (isCheckMode && existingCount !== null && existingCount !== currentCount) {
  console.warn(
    `[test-stats] Mismatch detected: data/generated/test-stats.json has ${existingCount}, vitest list reports ${currentCount}. Updating test-stats.json.`,
  );
}

if (existingCount !== currentCount) {
  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, nextPayload, "utf8");
  console.log(`[test-stats] Updated data/generated/test-stats.json -> ${currentCount} tests.`);
} else {
  console.log(`[test-stats] OK (${currentCount} tests).`);
}
