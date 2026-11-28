import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import assert from "node:assert/strict";

const root = new URL("../../", import.meta.url);
const publishedNames = [
  "word-pairs.json",
  "phrase-pairs.json",
  "sample-sentences.json",
  "learning-items.json",
];

describe("public publication boundary", () => {
  it("keeps the public source registry empty until publication is authorized", () => {
    const registry = JSON.parse(readFileSync(new URL("data/sources/source-registry.json", root), "utf8"));
    assert.deepEqual(registry.sources, []);
  });

  it("keeps learner pools empty and strips unapproved source metadata", () => {
    for (const name of publishedNames) {
      const payload = JSON.parse(readFileSync(new URL("data/published/" + name, root), "utf8"));
      assert.deepEqual(payload.items, [], name + " must remain empty");
      assert.equal(payload.metadata.sourceRepository, "", name + " sourceRepository");
      assert.deepEqual(payload.metadata.sourceFiles, [], name + " sourceFiles");
      assert.equal(payload.metadata.sourceSha256, "", name + " sourceSha256");
    }
  });

  it("keeps lessons empty and topic pages noindex", () => {
    const lessons = JSON.parse(readFileSync(new URL("data/published/lessons.json", root), "utf8"));
    const topics = JSON.parse(readFileSync(new URL("data/published/topics.json", root), "utf8"));
    assert.deepEqual(lessons.published, []);
    assert.ok(topics.topics.length > 0);
    for (const topic of topics.topics) {
      assert.equal(topic.poolItems, 0, topic.slug + " pool");
      assert.deepEqual(topic.itemIds, [], topic.slug + " item ids");
      assert.equal(topic.indexability, "noindex,follow", topic.slug + " indexability");
    }
  });

  it("keeps the public source page generic and free of external source links", () => {
    const page = readFileSync(new URL("data-source/index.html", root), "utf8");
    assert.match(page, /Belum ada materi pembelajaran/);
    assert.doesNotMatch(page, /github\.com\//i);
    const methodology = readFileSync(new URL("methodology/index.html", root), "utf8");
    assert.doesNotMatch(methodology, /github\.com\//i);
  });
});
