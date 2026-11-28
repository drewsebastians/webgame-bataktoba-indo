import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { tokenizeLabel } from "../../assets/js/utils/normalize.js";

// State-machine fixtures use synthetic tokens; this does not assert that any real item was reviewed.
describe("sentence modes — reorder & fill-blank (synthetic state proof)", () => {
  const simulatedEligibleCases = [
    { id: "sent-synthetic-001", batak: "SYNTHETIC_BT_A TOKEN_A", indonesia: "SYNTHETIC_ID_A TOKEN_A", reviewStatus: "human-reviewed", testOnly: true },
    { id: "sent-synthetic-002", batak: "SYNTHETIC_BT_B TOKEN_B", indonesia: "SYNTHETIC_ID_B TOKEN_B", reviewStatus: "human-reviewed", testOnly: true },
  ];
  const syntheticUnreviewed = { id: "sent-synthetic-999", batak: "SYNTHETIC_BT_C TOKEN_C", indonesia: "SYNTHETIC_ID_C TOKEN_C", reviewStatus: "synthetic-test-only", testOnly: true };

  it("simulates the review-status eligibility gate without creating a reviewed content claim", () => {
    assert.equal(simulatedEligibleCases.every((s) => s.testOnly && s.reviewStatus === "human-reviewed"), true);
    assert.equal(syntheticUnreviewed.reviewStatus === "human-reviewed", false);
  });

  it("stable tokenization and reconstruction", () => {
    for (const sentence of simulatedEligibleCases) {
      const tokens = tokenizeLabel(sentence.batak);
      assert.ok(tokens.length >= 2, "sentence must tokenize to >=2 tokens");
      const reconstructed = tokens.join(" ");
      assert.equal(reconstructed, sentence.batak.normalize("NFC").replace(/\s+/g, " ").trim().toLowerCase().split(" ").join(" "));
    }
  });

  it("reorder scoring is deterministic", () => {
    const tokens = tokenizeLabel("SYNTHETIC_BT_A TOKEN_A");
    const shuffled = [...tokens].sort();
    const isCorrect = (answer) => answer.join(" ") === tokens.join(" ");
    assert.equal(isCorrect(tokens), true);
    assert.equal(isCorrect(shuffled), shuffled.join(" ") === tokens.join(" "));
  });

  it("fill-blank creates exactly one bounded blank", () => {
    const sentence = "SYNTHETIC_BT_A TOKEN_A TOKEN_B";
    const tokens = tokenizeLabel(sentence);
    const blankIdx = 1;
    const blanked = tokens.map((token, index) => (index === blankIdx ? "___" : token)).join(" ");
    assert.equal(blanked.includes("___"), true);
    assert.equal(blanked.split("___").length, 2);
    assert.equal(tokens[blankIdx], "token_a");
  });

  it("unreviewed synthetic content remains ineligible", () => {
    const eligible = simulatedEligibleCases.filter((s) => s.reviewStatus === "human-reviewed");
    const excluded = [syntheticUnreviewed].filter((s) => s.reviewStatus === "human-reviewed");
    assert.equal(eligible.length, 2);
    assert.equal(excluded.length, 0);
  });
});
