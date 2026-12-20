import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { getLicense, listLicenses } from "../src/index.js";

test("getLicense returns null when not installed", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "lc-"));
  assert.equal(getLicense(dir, "nope"), null);
});

test("listLicenses reads package.json", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "lc-"));
  fs.writeFileSync(path.join(dir, "package.json"), JSON.stringify({ dependencies: { foo: "1.0.0" } }));
  const r = listLicenses(dir);
  assert.equal(r.length, 1);
  assert.equal(r[0].name, "foo");
});
