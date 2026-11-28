import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { checkLinks } from "./check-links.mjs";

function check(contents) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "velm-docs-"));
  try {
    for (const [name, content] of Object.entries(contents)) {
      fs.mkdirSync(path.dirname(path.join(root, name)), { recursive: true });
      fs.writeFileSync(path.join(root, name), content);
    }
    return checkLinks(root, Object.keys(contents), "velm-lab/.github");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
}

test("valid encoded paths, headings and duplicate heading slugs", () => {
  assert.deepEqual(check({ "README.md": "# Start\n[x](guide%20one.md#repeat-1)",
    "guide one.md": "# Repeat\n\n# Repeat" }), []);
});
test("broken Markdown file is rejected", () => {
  assert.match(check({ "README.md": "# Start\n[x](missing.md)" }).join(), /missing tracked target/);
});
test("broken image is rejected", () => {
  assert.match(check({ "README.md": "# Start\n![image](gone.png)" }).join(), /missing tracked target/);
});
test("HTML image is checked", () => {
  assert.match(check({ "README.md": '<p><img src="gone.png" alt="test"></p>' }).join(), /missing tracked target/);
});
test("own raw GitHub banner maps to the checkout", () => {
  assert.match(check({ "README.md": '<img src="https://raw.githubusercontent.com/velm-lab/.github/main/profile/assets/gone.png">' }).join(), /missing tracked target/);
});
test("missing heading is rejected", () => {
  assert.match(check({ "README.md": "# Start\n[x](#gone)" }).join(), /missing heading/);
});
test("reference links and image references are checked", () => {
  assert.equal(check({ "README.md": "# Start\n[x][ref]\n\n[ref]: missing.md" }).length, 1);
});
test("links inside fenced code are not real links", () => {
  assert.deepEqual(check({ "README.md": "# Start\n```md\n[x](gone.md)\n```" }), []);
});
test("external HTTP availability is not confused with local links", () => {
  assert.deepEqual(check({ "README.md": "# Start\n[x](https://example.invalid/no-network)" }), []);
});
test("repository traversal and unsupported schemes are rejected", () => {
  assert.match(check({ "README.md": "# Start\n[x](../outside.md)" }).join(), /escapes repository/);
  assert.match(check({ "README.md": '<a href="file:///etc/passwd">bad</a>' }).join(), /unsupported link scheme/);
});
