import { assert, assertEquals } from "@std/assert";

import { MiniTfIdf } from "./tfidf.ts";

Deno.test("Basic functionality", () => {
  const tfidf = new MiniTfIdf({
    doc1: "This is test document number 1. It is quite a short document.",
    doc2: "This is test document 2. It is also quite short, and is a test.",
    doc3:
      "Test document number three is a bit different and is also a tiny bit longer.",
  });

  const topTerms = tfidf.topTerms("doc3", 5);
  assertEquals(topTerms.length, 5);
  assertEquals(topTerms[0][0], "bit", '"bit" should have the highest weight');

  const results = tfidf.search("bit test");
  assertEquals(results.length, 3);
  assertEquals(results[0][0], "doc3", "doc3 should be ranked first");

  const sim12 = tfidf.similarity("doc1", "doc2");
  const sim13 = tfidf.similarity("doc1", "doc3");
  assert(sim12 > sim13, "doc1 and doc2 should be more similar");
});

Deno.test("Dynamic document addition", () => {
  const tfidf = new MiniTfIdf({ doc1: "first document" });

  assertEquals(tfidf.add("doc2", "second document"), true);
  assertEquals(
    tfidf.add("doc2", "duplicate"),
    false,
    "Duplicate ID should fail",
  );
  assertEquals(tfidf.ids().length, 2);
});

Deno.test("Custom stop words", () => {
  const tfidf = new MiniTfIdf(
    { doc1: "test document", doc2: "another test" },
    ["test"],
  );

  const terms = tfidf.topTerms("doc1");
  assert(!terms.some(([t]) => t === "test"), '"test" should be filtered out');
});

Deno.test("Empty query handling", () => {
  const tfidf = new MiniTfIdf({ doc1: "test" });
  assertEquals(tfidf.search("").length, 0);
});

Deno.test("Tokenization rules", () => {
  const tfidf = new MiniTfIdf({
    doc1: "I was the 2nd person to see 123 items",
  });

  const terms = tfidf.topTerms("doc1");
  const termNames = terms.map(([t]) => t);

  assert(termNames.includes("2nd"), 'should keep "2nd"');
  assert(!termNames.includes("123"), "should filter out pure numbers");
});
