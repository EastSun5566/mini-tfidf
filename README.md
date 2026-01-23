# Mini TF-IDF

A minimal, dependency-free TF-IDF implementation using [BM25](https://en.wikipedia.org/wiki/Okapi_BM25) weighting

## Usage

```ts
import { MiniTfIdf } from "./tfidf.ts";

const tfidf = new MiniTfIdf({
  doc1: "The quick brown fox jumps over the lazy dog",
  doc2: "Never jump over the lazy dog quickly",
  doc3: "The fox is brown and quick",
});

// Get top terms for a document
tfidf.topTerms("doc1", 3);
// => [["fox", 2.1], ["quick", 1.8], ["brown", 1.8]]

// Search documents
tfidf.search("brown fox");
// => [["doc1", 4.2], ["doc3", 3.9]]

// Calculate similarity
tfidf.similarity("doc1", "doc3");
// => 0.68

// Add documents dynamically
tfidf.add("doc4", "Another document about foxes");
```

## References

- <https://github.com/kerryrodden/tiny-tfidf>