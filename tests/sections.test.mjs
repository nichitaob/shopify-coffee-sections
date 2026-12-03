import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";

test("the bundle section renders every coffee and blocks the sold-out one", () => {
  execFileSync(process.execPath, ["preview/render.mjs"]);
  const html = readFileSync("preview/index.html", "utf8");
  assert.equal((html.match(/name="coffee"/g) ?? []).length, 6);
  assert.match(html, /value="6"[^>]*disabled/);
  assert.match(html, /Stoc epuizat/);
});

test("free delivery bar shows what is left in lei", () => {
  const html = readFileSync("preview/index.html", "utf8");
  assert.match(html, /Mai adaugă <strong>230,00 lei<\/strong>/);
});

test("roast profile draws 5 segments per scale with the right number filled", () => {
  const html = readFileSync("preview/index.html", "utf8");
  const acidity = html.split("Aciditate")[1].split("</dd>")[0];
  assert.equal((acidity.match(/<i/g) ?? []).length, 5);
  assert.equal((acidity.match(/is-on/g) ?? []).length, 4);
});

test("Shopify Theme Check finds nothing", () => {
  const out = execFileSync(process.execPath, ["check.mjs"], { encoding: "utf8" });
  assert.match(out, /^0 offense\(s\)/m);
});
