import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { olympiadCatalog, projectCatalog } from "../data/portfolio.ts";
import { archiveLinkId, archiveSlug, olympiadPreview, projectPreview, tabFromHash, tabFromSlug } from "./archive.ts";

test("every tab is found by its page and by its link on the home page", () => {
  for (const tab of ["projects", "olympiads", "experience"] as const) {
    assert.equal(tabFromSlug(archiveSlug(tab)), tab);
    assert.equal(tabFromHash(`#${archiveLinkId(tab)}`), tab);
  }
});

test("other hashes and pages do not pick a tab", () => {
  assert.equal(tabFromHash(""), undefined);
  assert.equal(tabFromHash("#portfolio"), undefined);
  assert.equal(tabFromSlug("sport"), undefined);
});

test("preview pictures exist in public/", () => {
  const previews = [...projectCatalog.map(projectPreview), ...olympiadCatalog.map(olympiadPreview)];
  for (const { image } of previews) {
    if (image) assert.ok(existsSync(`public${image}`), `${image} is missing`);
  }
});
