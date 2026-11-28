import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import {
  installSyntheticContentRoutes,
  completeSyntheticLesson,
  SYNTHETIC_WEBGAME_ITEMS,
  SYNTHETIC_SENTENCE_ITEMS,
  SYNTHETIC_TOPICS,
} from "./helpers/synthetic-content.mjs";

async function expectNoSeriousAccessibilityViolations(page) {
  const scan = await new AxeBuilder({ page }).analyze();
  const serious = scan.violations.filter(
    (violation) => violation.impact === "serious" || violation.impact === "critical",
  );
  expect(serious.map((violation) => `${violation.id}:${violation.nodes.length}`)).toEqual([]);
}

async function answerMeaningQuestion(page, { wrong = false, checkAccessibility = false, touch = false } = {}) {
  const prompt = (await page.locator(".prompt-text").textContent())?.trim();
  const item = SYNTHETIC_WEBGAME_ITEMS.find((entry) => entry.batak === prompt);
  expect(item, `quiz prompt ${prompt}`).toBeTruthy();
  const visibleAnswers = (await page.locator(".option").allTextContents()).map((label) => label.trim());
  const answer = wrong
    ? visibleAnswers.find((label) => label !== item.indonesia)
    : item.indonesia;
  expect(answer).toBeTruthy();
  const answerButton = page.getByRole("button", { name: answer, exact: true });
  if (touch) await answerButton.tap();
  else await answerButton.click();
  const feedback = page.locator("#feedback");
  await expect(feedback).toHaveAttribute("aria-live", "polite");
  await expect(feedback).toHaveText(
    wrong ? `Belum tepat. Jawaban yang dicari: ${item.indonesia}.` : "Benar.",
  );
  const continuation = page.locator("#next-question");
  await expect(continuation).toBeEnabled();
  if (checkAccessibility) await expectNoSeriousAccessibilityViolations(page);
  await expect(continuation).toBeFocused();
  if (touch) await continuation.tap();
  else await continuation.click();
  if (await page.locator(".prompt-text").count()) {
    await expect(page.locator(".prompt-text")).toBeFocused();
  } else {
    await expect(page.locator("#session-summary-heading")).toBeFocused();
  }
  return prompt;
}

test("homepage daily practice link launches the due-first queue", async ({ page }) => {
  await installSyntheticContentRoutes(page);
  const dueItem = SYNTHETIC_WEBGAME_ITEMS[2];
  await page.addInitScript(({ itemId }) => {
    const key = "batakTobaPlay.progress.v2";
    if (localStorage.getItem(key)) return;
    const yesterday = Date.now() - 24 * 60 * 60 * 1000;
    localStorage.setItem(
      key,
      JSON.stringify({
        schemaVersion: 3,
        answered: 1,
        correct: 0,
        lastMode: "meaning",
        items: {
          [itemId]: {
            seen: 1,
            correctCount: 0,
            incorrectCount: 1,
            consecutiveCorrect: 0,
            lastResult: "incorrect",
            lastReviewedAt: yesterday,
            nextReviewAt: yesterday,
            reviewStage: 0,
            bucket: "review",
            saved: false,
            difficult: false,
          },
        },
        sessions: [],
      }),
    );
  }, { itemId: dueItem.id });

  await page.goto("/progres/");
  await expect(page.getByRole("status")).toContainText("1 materi siap untuk latihan harian.");
  const reviewLink = page.getByRole("link", { name: "Mulai latihan harian", exact: true });
  await expect(reviewLink).toHaveAttribute("href", "../games/?practice=daily");
  await reviewLink.click();

  await page.waitForURL((url) => url.pathname === "/games/" && !url.searchParams.has("practice"));
  await expect(page.locator(".prompt-text")).toHaveText(dueItem.batak);
  await expect(page.locator(".prompt-text")).toBeFocused();

  await page.goto("/");
  const dailyPracticeLink = page.getByRole("link", { name: "Latihan Harian", exact: true });
  await expect(dailyPracticeLink).toHaveAttribute("href", "games/?practice=daily");
  await dailyPracticeLink.click();

  await page.waitForURL((url) => url.pathname === "/games/" && !url.searchParams.has("practice"));
  await expect(page.locator(".prompt-text")).toHaveText(dueItem.batak);
  await expect(page.locator(".prompt-text")).toBeFocused();
});

test("starting a quiz mode moves focus to its first question", async ({ page }) => {
  await installSyntheticContentRoutes(page);
  await page.goto("/games/");

  for (const mode of ["reverse", "truefalse"]) {
    await page.locator(`.mode-button[data-mode="${mode}"]`).click();
    await expect(page.locator(".prompt-text")).toBeVisible();
    await expect(page.locator(".prompt-text")).toBeFocused();
  }
});

test("multiple-choice answers support arrow-key navigation before activation", async ({ page }) => {
  await installSyntheticContentRoutes(page);
  await page.goto("/games/");

  const options = page.locator(".option");
  await expect(options).toHaveCount(4);
  await expect(page.getByRole("group", { name: "Pilihan jawaban" })).toBeVisible();
  await options.nth(0).focus();

  await page.keyboard.press("ArrowDown");
  await expect(options.nth(1)).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await expect(options.nth(0)).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(options.nth(3)).toBeFocused();
  await expect(page.locator("#next-question")).toBeDisabled();
  await expect(options.nth(3)).toBeEnabled();

  await page.keyboard.press("Enter");
  const continuation = page.locator("#next-question");
  await expect(continuation).toBeEnabled();
  await expect(continuation).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator(".prompt-text")).toBeFocused();
});

test("game and lesson prompts render context notes as inert text", async ({ page }) => {
  await installSyntheticContentRoutes(page);
  await page.goto("/games/");

  const context = page.locator(".prompt-context");
  await expect(context).toBeVisible();
  await expect(context).toContainText("Konteks");
  await expect(context).toContainText("SYNTHETIC_TEST_ONLY_CONTEXT");
  await expect(page.locator("#synthetic-context-probe")).toHaveCount(0);

  for (const mode of ["typed", "truefalse"]) {
    await page.locator(`.mode-button[data-mode="${mode}"]`).click();
    await expect(page.locator(".prompt-context")).toBeVisible();
    await expect(page.locator(".prompt-context")).toContainText("SYNTHETIC_TEST_ONLY_CONTEXT");
  }

  await page.goto("/learn/angka/");
  await page.getByRole("button", { name: "Mulai belajar" }).click();
  await expect(page.locator(".prompt-context")).toBeVisible();
  await expect(page.locator(".prompt-context")).toContainText("SYNTHETIC_TEST_ONLY_CONTEXT");
  await expect(page.locator("#synthetic-context-probe")).toHaveCount(0);
});

test("five-minute lesson → quiz → mistake review → spaced repetition → dictionary", async ({ page }) => {
  await installSyntheticContentRoutes(page);
  await completeSyntheticLesson(page);

  await page.goto("/games/");
  await expect(page.locator(".prompt-text")).toBeVisible();
  await page.locator('.session-size-button[data-size="5"]').click();
  await expect(page.locator(".prompt-text")).toBeVisible();

  const deliberateMistakes = [];
  for (let index = 0; index < 5; index += 1) {
    const prompt = await answerMeaningQuestion(page, { wrong: index < 2, checkAccessibility: index === 0 });
    if (index < 2) deliberateMistakes.push(prompt);
  }
  await expect(page.getByRole("heading", { name: "Sesi selesai" })).toBeVisible();
  await expect(page.locator("#review-mistakes")).toBeVisible();
  await expectNoSeriousAccessibilityViolations(page);
  await page.locator("#review-mistakes").click();
  await expect(page.locator(".prompt-text")).toBeFocused();

  const firstReviewPrompt = (await page.locator(".prompt-text").textContent())?.trim();
  expect(deliberateMistakes).toContain(firstReviewPrompt);
  const firstReviewItem = SYNTHETIC_WEBGAME_ITEMS.find((entry) => entry.batak === firstReviewPrompt);
  expect(firstReviewItem).toBeTruthy();
  await page.getByRole("button", { name: firstReviewItem.indonesia, exact: true }).click();
  const reviewContinuation = page.locator("#next-question");
  await expect(reviewContinuation).toBeEnabled();
  await expect(reviewContinuation).toBeFocused();
  await reviewContinuation.click();
  await expect(page.locator(".prompt-text")).toBeFocused();

  const secondReviewPrompt = (await page.locator(".prompt-text").textContent())?.trim();
  expect(deliberateMistakes).toContain(secondReviewPrompt);
  expect(secondReviewPrompt).not.toBe(firstReviewPrompt);
  const secondReviewItem = SYNTHETIC_WEBGAME_ITEMS.find((entry) => entry.batak === secondReviewPrompt);
  expect(secondReviewItem).toBeTruthy();
  await page.getByRole("button", { name: secondReviewItem.indonesia, exact: true }).click();
  await expect(reviewContinuation).toBeEnabled();
  await expect(reviewContinuation).toBeFocused();
  await reviewContinuation.click();
  await expect(page.getByRole("heading", { name: "Review kesalahan selesai" })).toBeVisible();
  await expect(page.locator("#session-summary-heading")).toBeFocused();
  await expectNoSeriousAccessibilityViolations(page);

  await page.goto("/flashcards/");
  await page.locator("#fc-filter").selectOption("all");
  const flashcard = page.locator("#flashcard-card");
  await expect(flashcard).toBeVisible();
  await expect(flashcard).toContainText("SYNTHETIC_BT_");
  await page.getByRole("button", { name: "3 Benar", exact: true }).click();
  const scheduled = await page.evaluate(() => {
    const progress = JSON.parse(localStorage.getItem("batakTobaPlay.progress.v2") ?? "{}");
    return Object.values(progress.items ?? {}).some((stats) =>
      stats.reviewStage > 0 && stats.nextReviewAt > Date.now(),
    );
  });
  expect(scheduled).toBe(true);

  await page.goto("/dictionary/");
  await page.locator("#dictionary-search").fill("SYNTHETIC_BT_001");
  const firstResult = page.locator(".result-row-toggle").first();
  await expect(firstResult).toContainText("SYNTHETIC_BT_001");
  await firstResult.click();
  await expect(page.locator(".result-detail")).toBeVisible();
});

test("320px synthetic five-minute session stays contained across lesson, quiz, review, spaced repetition and dictionary", async ({ page }) => {
  await installSyntheticContentRoutes(page);
  await page.setViewportSize({ width: 320, height: 720 });

  const assertNoHorizontalOverflow = async () => {
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
      body: document.body.scrollWidth,
    }));
    expect(dimensions.viewport).toBe(320);
    expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
    expect(dimensions.body).toBeLessThanOrEqual(dimensions.viewport);
  };
  const assertTouchTarget = async (locator, label) => {
    await locator.scrollIntoViewIfNeeded();
    const box = await locator.boundingBox();
    expect(box?.width ?? 0, `${label} should be at least 44px wide`).toBeGreaterThanOrEqual(44);
    expect(box?.height ?? 0, `${label} should be at least 44px high`).toBeGreaterThanOrEqual(44);
    expect(box?.x ?? -1, `${label} should remain inside the viewport`).toBeGreaterThanOrEqual(0);
    expect((box?.x ?? 0) + (box?.width ?? 0), `${label} should remain inside the viewport`).toBeLessThanOrEqual(320);
  };

  await completeSyntheticLesson(page, { stopAtMistakeReview: true, touch: true });
  await assertNoHorizontalOverflow();
  const lessonReviewContinue = page.getByRole("button", { name: "Lanjut ke ringkasan" });
  await assertTouchTarget(lessonReviewContinue, "lesson mistake-review continuation");
  await lessonReviewContinue.tap();
  await expect(page.getByRole("heading", { name: "Lesson selesai" })).toBeVisible();
  await assertNoHorizontalOverflow();

  await page.goto("/games/");
  await page.locator('.session-size-button[data-size="5"]').tap();
  await expect(page.locator(".prompt-text")).toBeFocused();
  await assertNoHorizontalOverflow();
  await assertTouchTarget(page.locator(".option").first(), "quiz answer");

  for (let index = 0; index < 5; index += 1) {
    await answerMeaningQuestion(page, { wrong: index === 0, touch: true });
    await assertNoHorizontalOverflow();
  }
  await expect(page.getByRole("heading", { name: "Sesi selesai" })).toBeVisible();
  const reviewMistakes = page.locator("#review-mistakes");
  await assertTouchTarget(reviewMistakes, "mistake-review action");
  await reviewMistakes.tap();
  await expect(page.locator(".prompt-text")).toBeFocused();
  await assertNoHorizontalOverflow();

  const reviewPrompt = (await page.locator(".prompt-text").textContent())?.trim();
  const reviewItem = SYNTHETIC_WEBGAME_ITEMS.find((entry) => entry.batak === reviewPrompt);
  expect(reviewItem, `synthetic mistake-review prompt ${reviewPrompt}`).toBeTruthy();
  const reviewAnswer = page.getByRole("button", { name: reviewItem.indonesia, exact: true });
  await assertTouchTarget(reviewAnswer, "mistake-review answer");
  await reviewAnswer.tap();
  const reviewContinuation = page.locator("#next-question");
  await assertTouchTarget(reviewContinuation, "mistake-review continuation");
  await reviewContinuation.tap();
  await expect(page.getByRole("heading", { name: "Review kesalahan selesai" })).toBeVisible();
  await assertNoHorizontalOverflow();

  await page.goto("/flashcards/");
  const flashcardFilter = page.locator("#fc-filter");
  await assertTouchTarget(flashcardFilter, "spaced-review filter");
  await flashcardFilter.selectOption("all");
  const flashcard = page.locator("#flashcard-card");
  await expect(flashcard).toBeVisible();
  await expect(flashcard).toContainText("SYNTHETIC_BT_");
  await assertNoHorizontalOverflow();
  const rating = page.getByRole("button", { name: "3 Benar", exact: true });
  await assertTouchTarget(rating, "spaced-review rating");
  await rating.tap();
  const scheduled = await page.evaluate(() => {
    const progress = JSON.parse(localStorage.getItem("batakTobaPlay.progress.v2") ?? "{}");
    return Object.values(progress.items ?? {}).some((stats) =>
      stats.reviewStage > 0 && stats.nextReviewAt > Date.now(),
    );
  });
  expect(scheduled).toBe(true);
  await assertNoHorizontalOverflow();

  await page.goto("/dictionary/");
  const dictionarySearch = page.locator("#dictionary-search");
  await assertTouchTarget(dictionarySearch, "dictionary search");
  await dictionarySearch.fill("SYNTHETIC_BT_001");
  const result = page.locator(".result-row-toggle").first();
  await expect(result).toContainText("SYNTHETIC_BT_001");
  await assertTouchTarget(result, "dictionary result");
  await assertNoHorizontalOverflow();
  await result.tap();
  await expect(page.locator(".result-detail")).toBeVisible();
  await expect(page.locator(".result-detail")).toContainText("SYNTHETIC_TEST_ONLY_CONTEXT");
  await assertNoHorizontalOverflow();
});

test("dictionary shows per-sense context safely with recorded alternatives", async ({ page }) => {
  const item = {
    ...SYNTHETIC_WEBGAME_ITEMS[0],
    indonesianAlternatives: ["SYNTHETIC_ID_ALT_001"],
    contextNote: 'SYNTHETIC_SENSE_CONTEXT <img id="synthetic-dict-context-probe" src=x>',
  };
  await installSyntheticContentRoutes(page, {
    "learning-items.json": { metadata: { schemaVersion: 2 }, items: [item] },
  });

  await page.goto("/dictionary/");
  await page.locator("#dictionary-search").fill(item.batak);
  const result = page.locator(".result-row-toggle").first();
  await expect(result).toContainText(item.batak);
  await result.click();

  const detail = page.locator(".result-detail");
  await expect(detail).toContainText("Alternatif tercatat: SYNTHETIC_ID_ALT_001");
  await expect(detail).toContainText("Konteks: SYNTHETIC_SENSE_CONTEXT");
  await expect(detail).toContainText('<img id="synthetic-dict-context-probe" src=x>');
  await expect(detail.locator("#synthetic-dict-context-probe")).toHaveCount(0);
});

test("dictionary disclosures use native keyboard controls and accessible mobile targets", async ({ page }) => {
  await installSyntheticContentRoutes(page);
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/dictionary/");
  await page.locator("#dictionary-search").fill("SYNTHETIC_BT_001");

  const toggle = page.locator(".result-row-toggle").first();
  await expect(toggle).toBeVisible();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
  expect(dimensions.body).toBeLessThanOrEqual(dimensions.viewport);

  const collapsedTarget = await toggle.boundingBox();
  expect(collapsedTarget?.width ?? 0).toBeGreaterThanOrEqual(44);
  expect(collapsedTarget?.height ?? 0).toBeGreaterThanOrEqual(44);
  await toggle.focus();
  await page.keyboard.press("Enter");

  const expandedToggle = page.locator(".result-row-toggle").first();
  const detail = page.locator(".result-detail");
  await expect(expandedToggle).toHaveAttribute("aria-expanded", "true");
  await expect(expandedToggle).toBeFocused();
  await expect(detail).toBeVisible();
  const row = page.locator(".result-row").first();
  await expect(row).not.toHaveAttribute("role", "button");
  await expect(row.locator(".result-detail button")).toHaveCount(2);
  await expect(row.locator(".result-detail a")).toHaveCount(1);
  await expectNoSeriousAccessibilityViolations(page);

  const actions = detail.locator(".action-row > *");
  await expect(actions).toHaveCount(3);
  for (let index = 0; index < await actions.count(); index += 1) {
    const target = await actions.nth(index).boundingBox();
    expect(target?.width ?? 0, `dictionary action ${index + 1} should be at least 44px wide`).toBeGreaterThanOrEqual(44);
    expect(target?.height ?? 0, `dictionary action ${index + 1} should be at least 44px high`).toBeGreaterThanOrEqual(44);
  }

  await page.keyboard.press("Tab");
  await expect(actions.first()).toBeFocused();
  await expandedToggle.focus();
  await page.keyboard.press("Space");
  await expect(page.locator(".result-row-toggle").first()).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator(".result-row-toggle").first()).toBeFocused();
  await expect(page.locator(".result-detail")).toHaveCount(0);
  await expectNoSeriousAccessibilityViolations(page);
});

test("flashcard topic and deck filters refresh counts without losing keyboard focus", async ({ page }) => {
  const splitAt = 3;
  const themedItems = SYNTHETIC_WEBGAME_ITEMS.map((item, index) => ({
    ...item,
    themes: [index < splitAt ? "angka" : "keluarga"],
  }));
  const itemIds = themedItems.map((item) => item.id);
  const topics = {
    ...SYNTHETIC_TOPICS,
    topics: [
      { ...SYNTHETIC_TOPICS.topics[0], itemIds: itemIds.slice(0, splitAt), poolItems: splitAt },
      {
        ...SYNTHETIC_TOPICS.topics[0],
        slug: "keluarga",
        title: "Synthetic Fixture Family Topic",
        itemIds: itemIds.slice(splitAt),
        poolItems: itemIds.length - splitAt,
      },
    ],
  };
  const payloads = {
    "word-pairs.json": { schemaVersion: 1, items: themedItems },
    "topics.json": topics,
  };
  await installSyntheticContentRoutes(page, payloads);

  await page.goto("/flashcards/");
  await expect(page.locator("#flashcard-toolbar .pill")).toHaveText("8 kartu");
  const theme = page.locator("#fc-theme");
  await theme.focus();
  await theme.selectOption("keluarga");
  await expect(page.locator("#fc-theme")).toBeFocused();
  await expect(page.locator("#flashcard-toolbar .pill")).toHaveText("5 kartu");
  await expect(page.locator("#flashcard-card")).toContainText(SYNTHETIC_WEBGAME_ITEMS[splitAt].batak);

  const filter = page.locator("#fc-filter");
  await filter.focus();
  await filter.selectOption("saved");
  await expect(page.locator("#fc-filter")).toBeFocused();
  await expect(page.locator("#flashcard-toolbar .pill")).toHaveText("0 kartu");

  await page.locator("#fc-shuffle").click();
  await expect(page.locator("#fc-shuffle")).toBeFocused();
  await expect(page.locator("#fc-shuffle")).toHaveAttribute("aria-pressed", "true");
});

test("flashcard keyboard activation preserves focus and native rating buttons", async ({ page }) => {
  await installSyntheticContentRoutes(page);
  await page.goto("/flashcards/");
  await page.locator("#fc-filter").selectOption("all");

  const card = page.locator("#flashcard");
  await expect(card).toContainText("SYNTHETIC_BT_001");
  await card.focus();
  await page.keyboard.press("Space");

  const flippedCard = page.locator("#flashcard");
  await expect(flippedCard).toContainText("SYNTHETIC_ID_001");
  await expect(flippedCard).toBeFocused();

  const firstCardText = (await flippedCard.textContent())?.trim();
  const correctButton = page.getByRole("button", { name: "3 Benar", exact: true });
  await correctButton.focus();
  await page.keyboard.press("Space");

  await expect.poll(async () => page.evaluate(() => {
    const progress = JSON.parse(localStorage.getItem("batakTobaPlay.progress.v2") ?? "{}");
    return progress.answered;
  })).toBe(1);
  const nextCard = page.locator("#flashcard");
  await expect(nextCard).toBeFocused();
  await expect(nextCard).not.toHaveText(firstCardText ?? "");
});

test("flashcards remain touch-friendly at 320px through flip and rating", async ({ page }) => {
  await installSyntheticContentRoutes(page);
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/flashcards/");
  await page.locator("#fc-filter").selectOption("all");

  const card = page.locator("#flashcard");
  await expect(card).toBeVisible();
  await card.scrollIntoViewIfNeeded();
  const cardBox = await card.boundingBox();
  expect(cardBox?.width ?? 0).toBeGreaterThanOrEqual(44);
  expect(cardBox?.height ?? 0).toBeGreaterThanOrEqual(44);
  await card.tap();
  await expect(page.locator("#flashcard")).toContainText(SYNTHETIC_WEBGAME_ITEMS[0].indonesia);

  const labels = ["1 Salah", "2 Sulit", "3 Benar"];
  for (const label of labels) {
    const button = page.getByRole("button", { name: label, exact: true });
    await button.scrollIntoViewIfNeeded();
    const box = await button.boundingBox();
    expect(box?.width ?? 0, label + " should be at least 44px wide for touch").toBeGreaterThanOrEqual(44);
    expect(box?.height ?? 0, label + " should be at least 44px high for touch").toBeGreaterThanOrEqual(44);
    expect(box?.x ?? -1).toBeGreaterThanOrEqual(0);
    expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual(320);
  }

  const correctButton = page.getByRole("button", { name: "3 Benar", exact: true });
  await correctButton.tap();
  await expect(page.locator("#flashcard")).toContainText(SYNTHETIC_WEBGAME_ITEMS[1].batak);
  await expect(page.locator("#flashcard")).toBeFocused();
  await expectNoSeriousAccessibilityViolations(page);

  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
  expect(dimensions.body).toBeLessThanOrEqual(dimensions.viewport);
});

test("flashcard shortcuts only run while the card is focused", async ({ page }) => {
  await installSyntheticContentRoutes(page);
  await page.goto("/flashcards/");
  await page.locator("#fc-filter").selectOption("all");

  const card = page.locator("#flashcard");
  const firstItem = SYNTHETIC_WEBGAME_ITEMS[0];
  await expect(card).toContainText(firstItem.batak);

  const correctButton = page.getByRole("button", { name: "3 Benar", exact: true });
  await correctButton.focus();
  await page.keyboard.press("1");
  await page.keyboard.press("ArrowRight");
  await expect(card).toContainText(firstItem.batak);
  await expect(correctButton).toBeFocused();
  expect(await page.evaluate(() => {
    const progress = JSON.parse(localStorage.getItem("batakTobaPlay.progress.v2") ?? "{}");
    return progress.answered ?? 0;
  })).toBe(0);

  await card.focus();
  await page.keyboard.press("ArrowRight");
  await expect(card).toContainText(SYNTHETIC_WEBGAME_ITEMS[1].batak);
  await expect(card).toBeFocused();
  await expect(card).toHaveAttribute("aria-keyshortcuts", "Space 1 2 3 ArrowLeft ArrowRight");
});

test("flashcard shortcuts ignore modified key combinations", async ({ page }) => {
  await installSyntheticContentRoutes(page);
  await page.goto("/flashcards/");
  await page.locator("#fc-filter").selectOption("all");

  const firstItem = SYNTHETIC_WEBGAME_ITEMS[0];
  const card = page.locator("#flashcard");
  await expect(card).toContainText(firstItem.batak);
  await card.focus();
  await page.evaluate(() => {
    const target = document.querySelector("#flashcard");
    for (const event of [
      new KeyboardEvent("keydown", { key: " ", shiftKey: true, bubbles: true, cancelable: true }),
      new KeyboardEvent("keydown", { key: "1", ctrlKey: true, bubbles: true, cancelable: true }),
      new KeyboardEvent("keydown", { key: "ArrowRight", metaKey: true, bubbles: true, cancelable: true }),
      new KeyboardEvent("keydown", { key: "ArrowLeft", altKey: true, bubbles: true, cancelable: true }),
    ]) {
      target.dispatchEvent(event);
    }
  });

  await expect(card).toContainText(firstItem.batak);
  await expect(card).not.toContainText(firstItem.indonesia);
  expect(await page.evaluate(() => {
    const progress = JSON.parse(localStorage.getItem("batakTobaPlay.progress.v2") ?? "{}");
    return progress.answered ?? 0;
  })).toBe(0);
});

test("flashcard 1/2/3 shortcuts rate synthetic cards and keep the next card focused", async ({ page }) => {
  await installSyntheticContentRoutes(page);
  await page.goto("/flashcards/");
  await page.locator("#fc-filter").selectOption("all");

  const card = page.locator("#flashcard");
  const [wrongItem, difficultItem, correctItem] = SYNTHETIC_WEBGAME_ITEMS;
  await expect(card).toContainText(wrongItem.batak);
  await card.focus();
  await page.keyboard.press("1");
  await expect(card).toContainText(difficultItem.batak);
  await expect(card).toBeFocused();

  let stats = await page.evaluate((id) => {
    const progress = JSON.parse(localStorage.getItem("batakTobaPlay.progress.v2") ?? "{}");
    return { progress, item: progress.items?.[id] };
  }, wrongItem.id);
  expect(stats.progress.answered).toBe(1);
  expect(stats.progress.correct).toBe(0);
  expect(stats.item).toMatchObject({ lastResult: "incorrect", bucket: "review", reviewStage: 0 });
  expect(stats.item.nextReviewAt).toBeLessThanOrEqual(Date.now());

  await page.keyboard.press("2");
  await expect(card).toContainText(correctItem.batak);
  await expect(card).toBeFocused();
  stats = await page.evaluate(({ id, difficultId }) => {
    const progress = JSON.parse(localStorage.getItem("batakTobaPlay.progress.v2") ?? "{}");
    return { progress, item: progress.items?.[id], difficult: progress.items?.[difficultId] };
  }, { id: wrongItem.id, difficultId: difficultItem.id });
  expect(stats.progress.answered).toBe(1);
  expect(stats.difficult.difficult).toBe(true);

  await page.keyboard.press("3");
  await expect(card).toContainText(SYNTHETIC_WEBGAME_ITEMS[3].batak);
  await expect(card).toBeFocused();
  stats = await page.evaluate((id) => {
    const progress = JSON.parse(localStorage.getItem("batakTobaPlay.progress.v2") ?? "{}");
    return { progress, item: progress.items?.[id] };
  }, correctItem.id);
  expect(stats.progress.answered).toBe(2);
  expect(stats.progress.correct).toBe(1);
  expect(stats.item).toMatchObject({ lastResult: "correct", reviewStage: 1 });
  expect(stats.item.nextReviewAt).toBeGreaterThan(Date.now());
});

test("flashcard ratings announce the result and next card position", async ({ page }) => {
  await installSyntheticContentRoutes(page);
  await page.goto("/flashcards/");
  await page.locator("#fc-filter").selectOption("all");

  const card = page.locator("#flashcard");
  const announcement = page.locator("#flashcard-announcement");
  await expect(card).toContainText(SYNTHETIC_WEBGAME_ITEMS[0].batak);
  await expect(announcement).toHaveAttribute("role", "status");
  await expect(announcement).toHaveAttribute("aria-live", "polite");
  await expect(announcement).toHaveAttribute("aria-atomic", "true");

  await page.getByRole("button", { name: "1 Salah", exact: true }).click();
  await expect(announcement).toHaveText(/Ditandai salah\. Kartu 2 dari \d+\./);
  await expect(card).toBeFocused();

  await page.getByRole("button", { name: "3 Benar", exact: true }).click();
  await expect(announcement).toHaveText(/Ditandai benar\. Kartu 3 dari \d+\./);
  await expect(card).toBeFocused();
});

test("mobile due flashcard review removes mastered cards and keeps focus on progress", async ({ page }) => {
  await installSyntheticContentRoutes(page);
  await page.setViewportSize({ width: 375, height: 812 });
  const dueItems = SYNTHETIC_WEBGAME_ITEMS.slice(0, 2);
  await page.addInitScript(({ itemIds }) => {
    const yesterday = Date.now() - 24 * 60 * 60 * 1000;
    const items = Object.fromEntries(itemIds.map((itemId) => [itemId, {
      seen: 1,
      correctCount: 0,
      incorrectCount: 1,
      consecutiveCorrect: 0,
      lastResult: "incorrect",
      lastReviewedAt: yesterday,
      nextReviewAt: yesterday,
      reviewStage: 0,
      bucket: "review",
      saved: false,
      difficult: false,
    }]));
    localStorage.setItem("batakTobaPlay.progress.v2", JSON.stringify({
      schemaVersion: 3,
      answered: 2,
      correct: 0,
      lastMode: "flashcards",
      items,
      sessions: [],
    }));
  }, { itemIds: dueItems.map((item) => item.id) });

  await page.goto("/flashcards/");
  await page.locator("#fc-filter").selectOption("due");
  const card = page.locator("#flashcard");
  const announcement = page.locator("#flashcard-announcement");
  await expect(card).toContainText(dueItems[0].batak);
  await expect(page.locator("#flashcard-card .pill").first()).toHaveText("1/2");

  await card.tap();
  await expect(page.locator("#flashcard")).toContainText(dueItems[0].indonesia);
  await page.getByRole("button", { name: "3 Benar", exact: true }).tap();
  await expect(page.locator("#flashcard")).toContainText(dueItems[1].batak);
  await expect(announcement).toHaveText("Ditandai benar. Kartu 1 dari 1.");
  await expect(page.locator("#flashcard")).toBeFocused();
  await expect(page.locator("#flashcard-toolbar")).toContainText("1 kartu");

  await page.locator("#flashcard").tap();
  await page.getByRole("button", { name: "3 Benar", exact: true }).tap();
  const emptyState = page.locator("#flashcard-card [role='status']");
  await expect(emptyState).toContainText("Tidak ada kartu untuk filter ini");
  await expect(emptyState).toBeFocused();
  await expect(announcement).toHaveText("Ditandai benar. Tumpukan review sudah selesai.");
  await expect(page.locator("#flashcard-toolbar")).toContainText("0 kartu");

  const scheduledItems = await page.evaluate((itemIds) => {
    const progress = JSON.parse(localStorage.getItem("batakTobaPlay.progress.v2") ?? "{}");
    return itemIds.map((itemId) => progress.items?.[itemId]);
  }, dueItems.map((item) => item.id));
  expect(scheduledItems).toHaveLength(2);
  for (const stats of scheduledItems) {
    expect(stats?.reviewStage).toBe(1);
    expect(stats?.nextReviewAt).toBeGreaterThan(Date.now());
  }
});

test("320px touch due flashcard review remains within the viewport", async ({ page }) => {
  const splitAt = 4;
  const themedItems = SYNTHETIC_WEBGAME_ITEMS.map((item, index) => ({
    ...item,
    themes: [index < splitAt ? "angka" : "keluarga"],
  }));
  const itemIds = themedItems.map((item) => item.id);
  const topics = {
    ...SYNTHETIC_TOPICS,
    topics: [
      { ...SYNTHETIC_TOPICS.topics[0], itemIds: itemIds.slice(0, splitAt), poolItems: splitAt },
      {
        ...SYNTHETIC_TOPICS.topics[0],
        slug: "keluarga",
        title: "Synthetic Fixture Family Topic",
        itemIds: itemIds.slice(splitAt),
        poolItems: itemIds.length - splitAt,
      },
    ],
  };
  await installSyntheticContentRoutes(page, {
    "word-pairs.json": { schemaVersion: 1, items: themedItems },
    "topics.json": topics,
  });
  await page.setViewportSize({ width: 320, height: 720 });
  const dueItems = SYNTHETIC_WEBGAME_ITEMS.slice(0, 2);
  await page.addInitScript(({ itemIds }) => {
    const yesterday = Date.now() - 24 * 60 * 60 * 1000;
    const items = Object.fromEntries(itemIds.map((itemId) => [itemId, {
      seen: 1,
      correctCount: 0,
      incorrectCount: 1,
      consecutiveCorrect: 0,
      lastResult: "incorrect",
      lastReviewedAt: yesterday,
      nextReviewAt: yesterday,
      reviewStage: 0,
      bucket: "review",
      saved: false,
      difficult: false,
    }]));
    localStorage.setItem("batakTobaPlay.progress.v2", JSON.stringify({
      schemaVersion: 3,
      answered: 2,
      correct: 0,
      lastMode: "flashcards",
      items,
      sessions: [],
    }));
  }, { itemIds: dueItems.map((item) => item.id) });

  await page.goto("/flashcards/");
  const expectNoHorizontalOverflow = async () => {
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  };
  const theme = page.locator("#fc-theme");
  await theme.focus();
  await theme.selectOption("keluarga");
  await expect(theme).toBeFocused();
  await expect(page.locator("#flashcard-toolbar .pill")).toHaveText("4 kartu");
  await expect(page.locator("#flashcard-card")).toContainText(themedItems[splitAt].batak);
  await expectNoHorizontalOverflow();

  const filter = page.locator("#fc-filter");
  await filter.focus();
  await filter.selectOption("saved");
  await expect(filter).toBeFocused();
  await expect(page.locator("#flashcard-toolbar .pill")).toHaveText("0 kartu");
  await expectNoHorizontalOverflow();

  await theme.focus();
  await theme.selectOption("all");
  await expect(theme).toBeFocused();
  await filter.focus();
  await filter.selectOption("all");
  await expect(filter).toBeFocused();
  await expect(page.locator("#flashcard-toolbar .pill")).toHaveText("8 kartu");
  await expectNoHorizontalOverflow();

  await page.locator("#fc-filter").selectOption("due");
  await expect(page.locator("#fc-filter")).toBeFocused();
  await expect(page.locator("#flashcard-toolbar .pill")).toHaveText("2 kartu");
  await expectNoHorizontalOverflow();

  const expectTouchTarget = async (locator, label) => {
    await expect(locator).toBeVisible();
    const bounds = await locator.boundingBox();
    expect(bounds, `${label} should have measurable dimensions`).not.toBeNull();
    if (!bounds) return;
    expect(bounds.width, `${label} should be at least 44px wide`).toBeGreaterThanOrEqual(44);
    expect(bounds.height, `${label} should be at least 44px high`).toBeGreaterThanOrEqual(44);
  };
  for (const [locator, label] of [
    [page.locator(".nav-toggle"), "mobile navigation menu"],
    [page.locator("#fc-filter"), "flashcard deck filter"],
    [page.locator("#fc-theme"), "flashcard topic filter"],
    [page.locator("#fc-shuffle"), "flashcard shuffle control"],
  ]) {
    await expectTouchTarget(locator, label);
  }

  const card = page.locator("#flashcard");
  await expect(card).toContainText(dueItems[0].batak);
  await expectTouchTarget(card, "flashcard flip control");
  await expect(page.locator("#flashcard-card .pill").first()).toHaveText("1/2");
  await expectNoHorizontalOverflow();

  await card.tap();
  await expect(page.locator("#flashcard")).toContainText(dueItems[0].indonesia);
  await expectNoHorizontalOverflow();
  for (const label of ["< Sebelumnya", "1 Salah", "2 Sulit", "3 Benar", "Berikutnya >"]) {
    await expectTouchTarget(
      page.getByRole("button", { name: label, exact: true }),
      `flashcard action ${label}`,
    );
  }
  await page.getByRole("button", { name: "3 Benar", exact: true }).tap();
  await expect(page.locator("#flashcard")).toContainText(dueItems[1].batak);
  await expect(page.locator("#flashcard")).toBeFocused();
  await expect(page.locator("#flashcard-toolbar")).toContainText("1 kartu");
  await expectNoHorizontalOverflow();

  await page.locator("#flashcard").tap();
  await page.getByRole("button", { name: "3 Benar", exact: true }).tap();
  const emptyState = page.locator("#flashcard-card [role='status']");
  await expect(emptyState).toContainText("Tidak ada kartu untuk filter ini");
  await expect(emptyState).toBeFocused();
  await expect(page.locator("#flashcard-toolbar")).toContainText("0 kartu");
  await expectNoHorizontalOverflow();

  const shuffle = page.locator("#fc-shuffle");
  await shuffle.tap();
  await expect(shuffle).toHaveAttribute("aria-pressed", "true");
  await expect(shuffle).toBeFocused();
  await expectNoHorizontalOverflow();

  const scheduledItems = await page.evaluate((itemIds) => {
    const progress = JSON.parse(localStorage.getItem("batakTobaPlay.progress.v2") ?? "{}");
    return itemIds.map((itemId) => progress.items?.[itemId]);
  }, dueItems.map((item) => item.id));
  expect(scheduledItems).toHaveLength(2);
  for (const stats of scheduledItems) {
    expect(stats?.reviewStage).toBe(1);
    expect(stats?.nextReviewAt).toBeGreaterThan(Date.now());
  }
});

test("keyboard due review advances through wrong, difficult and correct ratings", async ({ page }) => {
  await installSyntheticContentRoutes(page);
  const dueItems = SYNTHETIC_WEBGAME_ITEMS.slice(0, 3);
  await page.addInitScript(({ itemIds }) => {
    const yesterday = Date.now() - 24 * 60 * 60 * 1000;
    const items = Object.fromEntries(itemIds.map((itemId) => [itemId, {
      seen: 1,
      correctCount: 0,
      incorrectCount: 1,
      consecutiveCorrect: 0,
      lastResult: "incorrect",
      lastReviewedAt: yesterday,
      nextReviewAt: yesterday,
      reviewStage: 0,
      bucket: "review",
      saved: false,
      difficult: false,
    }]));
    localStorage.setItem("batakTobaPlay.progress.v2", JSON.stringify({
      schemaVersion: 3,
      answered: 2,
      correct: 0,
      lastMode: "flashcards",
      items,
      sessions: [],
    }));
  }, { itemIds: dueItems.map((item) => item.id) });

  await page.goto("/flashcards/");
  await page.locator("#fc-filter").selectOption("due");
  const card = page.locator("#flashcard");
  await expect(card).toContainText(dueItems[0].batak);
  await card.focus();
  await page.keyboard.press("1");
  await expect(page.locator("#flashcard")).toContainText(dueItems[1].batak);
  await expect(page.locator("#flashcard")).toBeFocused();
  const afterWrong = await page.evaluate((itemId) => {
    const progress = JSON.parse(localStorage.getItem("batakTobaPlay.progress.v2") ?? "{}");
    return { answered: progress.answered, item: progress.items?.[itemId] };
  }, dueItems[0].id);
  expect(afterWrong.answered).toBe(3);
  expect(afterWrong.item?.lastResult).toBe("incorrect");

  await page.keyboard.press("2");
  await expect(page.locator("#flashcard")).toContainText(dueItems[2].batak);
  await expect(page.locator("#flashcard")).toBeFocused();
  const afterDifficult = await page.evaluate((itemId) => {
    const progress = JSON.parse(localStorage.getItem("batakTobaPlay.progress.v2") ?? "{}");
    return { answered: progress.answered, difficult: progress.items?.[itemId]?.difficult };
  }, dueItems[1].id);
  expect(afterDifficult).toEqual({ answered: 3, difficult: true });

  await page.keyboard.press("3");
  await expect(page.locator("#flashcard")).toContainText(dueItems[1].batak);
  await expect(page.locator("#flashcard-card .pill").first()).toHaveText("2/2");
  await expect(page.locator("#flashcard")).toBeFocused();
  await page.keyboard.press("3");
  await expect(page.locator("#flashcard")).toContainText(dueItems[0].batak);
  await expect(page.locator("#flashcard-card .pill").first()).toHaveText("1/1");
  await expect(page.locator("#flashcard")).toBeFocused();
  await page.keyboard.press("3");
  const emptyState = page.locator("#flashcard-card [role='status']");
  await expect(emptyState).toContainText("Tidak ada kartu untuk filter ini");
  await expect(emptyState).toBeFocused();
  await expect(page.locator("#flashcard-toolbar")).toContainText("0 kartu");
});

test("keyboard, touch, 320px and desktop viewport cover the same synthetic quiz", async ({ page }) => {
  await installSyntheticContentRoutes(page);
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/games/");
  await expect(page.locator(".prompt-text")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);

  await page.keyboard.press("1");
  await expect(page.locator("#next-question")).toBeEnabled();
  await page.locator(".session-size-button[data-size='5']").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(".prompt-text")).toBeVisible();

  await page.locator(".option").first().tap();
  await expect(page.locator("#next-question")).toBeEnabled();

  await page.setViewportSize({ width: 1280, height: 900 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(1280);
});

test("keyboard-only five-question session reviews a deliberate mistake", async ({ page }) => {
  await installSyntheticContentRoutes(page);
  await page.goto("/games/");

  const fiveQuestionSession = page.locator('.session-size-button[data-size="5"]');
  await fiveQuestionSession.focus();
  await page.keyboard.press("Enter");

  for (let index = 0; index < 5; index += 1) {
    const prompt = (await page.locator(".prompt-text").textContent())?.trim();
    const item = SYNTHETIC_WEBGAME_ITEMS.find((entry) => entry.batak === prompt);
    expect(item, `synthetic quiz prompt ${prompt}`).toBeTruthy();

    const answers = (await page.locator(".option").allTextContents()).map((label) => label.trim());
    const answer = index === 0
      ? answers.find((label) => label !== item.indonesia)
      : item.indonesia;
    const answerIndex = answers.indexOf(answer);
    expect(answerIndex, "the keyboard answer key must map to a visible option").toBeGreaterThanOrEqual(0);

    await page.keyboard.press(String(answerIndex + 1));
    const nextQuestion = page.locator("#next-question");
    await expect(nextQuestion).toBeEnabled();
    await expect(nextQuestion).toBeFocused();
    await page.keyboard.press("Enter");
  }

  await expect(page.getByRole("heading", { name: "Sesi selesai" })).toBeVisible();
  await expect(page.locator("#session-summary-heading")).toBeFocused();
  const reviewMistakes = page.locator("#review-mistakes");
  await expect(reviewMistakes).toBeVisible();
  await reviewMistakes.focus();
  await page.keyboard.press("Enter");

  const reviewPrompt = (await page.locator(".prompt-text").textContent())?.trim();
  const reviewItem = SYNTHETIC_WEBGAME_ITEMS.find((entry) => entry.batak === reviewPrompt);
  expect(reviewItem, `synthetic mistake-review prompt ${reviewPrompt}`).toBeTruthy();
  const reviewAnswers = (await page.locator(".option").allTextContents()).map((label) => label.trim());
  const reviewAnswerIndex = reviewAnswers.indexOf(reviewItem.indonesia);
  expect(reviewAnswerIndex).toBeGreaterThanOrEqual(0);

  await page.keyboard.press(String(reviewAnswerIndex + 1));
  const finishReview = page.locator("#next-question");
  await expect(finishReview).toBeEnabled();
  await expect(finishReview).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "Review kesalahan selesai" })).toBeVisible();
  await expect(page.locator("#session-summary-heading")).toBeFocused();
});

test("fixed-length practice exposes accessible progress across quiz modes", async ({ page }) => {
  await installSyntheticContentRoutes(page);
  await page.goto("/games/");
  await page.locator('.session-size-button[data-size="5"]').click();

  for (const mode of ["meaning", "typed", "truefalse"]) {
    if (mode !== "meaning") await page.locator(".mode-button[data-mode=\"" + mode + "\"]").click();
    const progress = page.getByRole("progressbar", { name: "Kemajuan sesi" });
    await expect(progress).toHaveAttribute("max", "5");
    await expect(progress).toHaveAttribute("value", "1");
    await expect(progress).toHaveAttribute("aria-valuetext", "1 dari 5 soal");

    if (mode === "typed") {
      await page.locator(".typed-answer-input").fill("jawaban latihan");
      await page.keyboard.press("Enter");
    } else {
      await page.locator(".option").first().click();
    }
    await expect(page.locator("#next-question")).toBeEnabled();
    await expectNoSeriousAccessibilityViolations(page);
    await page.locator("#next-question").click();
    await expect(progress).toHaveAttribute("value", "2");
    await expect(progress).toHaveAttribute("aria-valuetext", "2 dari 5 soal");
    await expectNoSeriousAccessibilityViolations(page);
  }
});

test("True/False continuation moves keyboard focus to the next prompt", async ({ page }) => {
  await installSyntheticContentRoutes(page);
  await page.goto("/games/");
  await page.locator('.session-size-button[data-size="5"]').click();
  await page.locator('.mode-button[data-mode="truefalse"]').click();

  const progress = page.getByRole("progressbar", { name: "Kemajuan sesi" });
  await expect(progress).toHaveAttribute("value", "1");
  await expect(page.locator(".prompt-text")).toContainText("SYNTHETIC_");

  await page.locator(".option").first().focus();
  await page.keyboard.press("Enter");
  const nextQuestion = page.locator("#next-question");
  await expect(nextQuestion).toBeEnabled();
  await expect(nextQuestion).toBeFocused();
  await page.keyboard.press("Enter");

  await expect(page.locator(".prompt-text")).toBeFocused();
  await expect(progress).toHaveAttribute("value", "2");
});

test("published lesson exposes accessible phase progress", async ({ page }) => {
  await installSyntheticContentRoutes(page);
  await page.goto("/learn/angka/");
  const progress = page.getByRole("progressbar", { name: "Kemajuan lesson" });
  await expect(progress).toBeVisible();
  await expect(progress).toHaveAttribute("max", "5");
  await expect(progress).toHaveAttribute("value", "1");
  await expect(progress).toHaveAttribute("aria-valuetext", "1 dari 5 langkah");
  await page.getByRole("button", { name: "Mulai belajar" }).click();
  await expect(progress).toHaveAttribute("value", "2");
  await expect(progress).toHaveAttribute("aria-valuetext", "2 dari 5 langkah");
});

test("lesson quiz moves keyboard focus to the next prompt", async ({ page }) => {
  await installSyntheticContentRoutes(page);
  await page.goto("/learn/angka/");
  await page.getByRole("button", { name: "Mulai belajar" }).click();

  const firstPrompt = (await page.locator(".prompt-text").textContent())?.trim();
  const item = SYNTHETIC_WEBGAME_ITEMS.find((entry) => entry.batak === firstPrompt);
  expect(item, `synthetic lesson prompt ${firstPrompt}`).toBeTruthy();

  await page.getByRole("button", { name: item.indonesia, exact: true }).focus();
  await page.keyboard.press("Enter");
  const next = page.locator("#lesson-next");
  await expect(next).toBeFocused();
  await page.keyboard.press("Enter");

  await expect(page.locator(".prompt-text")).not.toHaveText(firstPrompt);
  await expect(page.locator(".prompt-text")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.locator(".option").first()).toBeFocused();
});

test("mobile game targets keep a 44px minimum", async ({ page }) => {
  await installSyntheticContentRoutes(page);
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/games/");
  await expect(page.locator(".option").first()).toBeVisible();

  const assertVisibleTargetsMeetMinimum = async (selector) => {
    const targets = await page.locator(selector).evaluateAll((elements) =>
      elements
        .filter((element) => {
          const rect = element.getBoundingClientRect();
          const style = window.getComputedStyle(element);
          return rect.width > 0 && rect.height > 0 && style.display !== "none" && style.visibility !== "hidden";
        })
        .map((element) => ({
          classes: typeof element.className === "string" ? element.className : element.tagName,
          height: element.getBoundingClientRect().height,
        })),
    );

    expect(targets.length).toBeGreaterThan(0);
    for (const target of targets) {
      expect(target.height, `${target.classes} touch target height`).toBeGreaterThanOrEqual(44);
    }
    return targets;
  };

  const quizTargets = await assertVisibleTargetsMeetMinimum(".mode-button, .option, .button");
  expect(quizTargets.some((target) => target.classes.includes("option"))).toBe(true);

  await page.locator('.mode-button[data-mode="matching"]').click();
  await expect(page.locator(".match-card").first()).toBeVisible();
  const matchingTargets = await assertVisibleTargetsMeetMinimum(".mode-button, .match-card, .button");
  expect(matchingTargets.some((target) => target.classes.includes("match-card"))).toBe(true);
});



test("mobile touch completes a five-question quiz and reviews a mistake at 320px", async ({ page }) => {
  await installSyntheticContentRoutes(page);
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/games/");
  await page.locator('.session-size-button[data-size="5"]').tap();

  const progress = page.getByRole("progressbar", { name: "Kemajuan sesi" });
  const assertNoHorizontalOverflow = async () => {
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  };

  await expect(progress).toHaveAttribute("max", "5");
  await expect(progress).toHaveAttribute("value", "1");
  await assertNoHorizontalOverflow();

  for (let index = 0; index < 5; index += 1) {
    const prompt = (await page.locator(".prompt-text").textContent())?.trim();
    const item = SYNTHETIC_WEBGAME_ITEMS.find((entry) => entry.batak === prompt);
    expect(item, `synthetic quiz prompt ${prompt}`).toBeTruthy();

    const visibleAnswers = (await page.locator(".option").allTextContents()).map((label) => label.trim());
    const answer = index === 0
      ? visibleAnswers.find((label) => label !== item.indonesia)
      : item.indonesia;
    expect(answer).toBeTruthy();
    await page.getByRole("button", { name: answer, exact: true }).tap();

    const continuation = page.locator("#next-question");
    await expect(continuation).toBeEnabled();
    await expect(progress).toHaveAttribute("value", String(index + 1));
    await assertNoHorizontalOverflow();

    if (index < 4) {
      await continuation.tap();
      await expect(page.locator(".prompt-text")).toBeVisible();
      await expect(progress).toHaveAttribute("value", String(index + 2));
      await assertNoHorizontalOverflow();
    } else {
      await continuation.tap();
    }
  }

  await expect(page.getByRole("heading", { name: "Sesi selesai" })).toBeVisible();
  const reviewMistakes = page.locator("#review-mistakes");
  await expect(reviewMistakes).toBeVisible();
  await reviewMistakes.tap();

  const reviewPrompt = (await page.locator(".prompt-text").textContent())?.trim();
  const reviewItem = SYNTHETIC_WEBGAME_ITEMS.find((entry) => entry.batak === reviewPrompt);
  expect(reviewItem, `synthetic review prompt ${reviewPrompt}`).toBeTruthy();
  await page.getByRole("button", { name: reviewItem.indonesia, exact: true }).tap();

  const reviewContinuation = page.locator("#next-question");
  await expect(reviewContinuation).toBeEnabled();
  await assertNoHorizontalOverflow();
  await reviewContinuation.tap();

  await expect(page.getByRole("heading", { name: "Review kesalahan selesai" })).toBeVisible();
  await assertNoHorizontalOverflow();
});

test("sentence mode runs a synthetic five-question quiz and mistake review", async ({ page, request }) => {
  const productionSentences = await request
    .get("/data/published/sample-sentences.json")
    .then((response) => response.json());
  expect(productionSentences.items).toHaveLength(0);

  await installSyntheticContentRoutes(page, {
    "sample-sentences.json": { schemaVersion: 1, items: SYNTHETIC_SENTENCE_ITEMS },
  });
  await page.goto("/games/");
  await page.locator('.session-size-button[data-size="5"]').click();
  await page.locator('.mode-button[data-mode="sentence"]').click();

  const deliberateMistakes = [];
  for (let index = 0; index < 5; index += 1) {
    const prompt = (await page.locator(".prompt-text").textContent())?.trim();
    const item = SYNTHETIC_SENTENCE_ITEMS.find((entry) => entry.batak === prompt);
    expect(item, `synthetic sentence prompt ${prompt}`).toBeTruthy();

    const answers = (await page.locator(".option").allTextContents()).map((label) => label.trim());
    const answer = index === 0
      ? answers.find((label) => label !== item.indonesia)
      : item.indonesia;
    expect(answer).toBeTruthy();
    if (index === 0) deliberateMistakes.push(item.id);
    await page.getByRole("button", { name: answer, exact: true }).click();

    const continuation = page.locator("#next-question");
    await expect(continuation).toBeEnabled();
    await continuation.click();
  }

  await expect(page.getByRole("heading", { name: "Sesi selesai" })).toBeVisible();
  const reviewMistakes = page.locator("#review-mistakes");
  await expect(reviewMistakes).toBeVisible();
  await reviewMistakes.click();

  const reviewPrompt = (await page.locator(".prompt-text").textContent())?.trim();
  const reviewItem = SYNTHETIC_SENTENCE_ITEMS.find((entry) => entry.batak === reviewPrompt);
  expect(reviewItem?.id).toBe(deliberateMistakes[0]);
  await page.getByRole("button", { name: reviewItem.indonesia, exact: true }).click();
  await page.locator("#next-question").click();
  await expect(page.getByRole("heading", { name: "Review kesalahan selesai" })).toBeVisible();

  const reviewed = await page.evaluate((itemId) => {
    const progress = JSON.parse(localStorage.getItem("batakTobaPlay.progress.v2") ?? "{}");
    return progress.items?.[itemId]?.lastResult;
  }, reviewItem.id);
  expect(reviewed).toBe("correct");
});


test("sentence quiz supports touch and keyboard at 320px with focus, review and saved progress", async ({ page, request }) => {
  const productionSentences = await request
    .get("/data/published/sample-sentences.json")
    .then((response) => response.json());
  expect(productionSentences.items).toHaveLength(0);

  await installSyntheticContentRoutes(page, {
    "sample-sentences.json": { schemaVersion: 1, items: SYNTHETIC_SENTENCE_ITEMS },
  });
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/games/");

  const assertNoHorizontalOverflow = async () => {
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  };

  await page.locator('.session-size-button[data-size="5"]').tap();
  await page.locator('.mode-button[data-mode="sentence"]').tap();

  const progress = page.getByRole("progressbar", { name: "Kemajuan sesi" });
  await expect(progress).toHaveAttribute("max", "5");
  await expect(progress).toHaveAttribute("value", "1");
  await expect(page.locator(".prompt-text")).toBeFocused();
  await assertNoHorizontalOverflow();

  let deliberateMistakeId = null;
  for (let index = 0; index < 5; index += 1) {
    const prompt = (await page.locator(".prompt-text").textContent())?.trim();
    const item = SYNTHETIC_SENTENCE_ITEMS.find((entry) => entry.batak === prompt);
    expect(item, `synthetic mobile sentence prompt ${prompt}`).toBeTruthy();

    const options = page.locator(".option");
    await expect(options).toHaveCount(4);
    const labels = (await options.allTextContents()).map((label) => label.trim());
    const answer = index === 0
      ? labels.find((label) => label !== item.indonesia)
      : item.indonesia;
    const answerIndex = labels.indexOf(answer);
    expect(answerIndex).toBeGreaterThanOrEqual(0);
    if (index === 0) deliberateMistakeId = item.id;

    if (index === 0 || index === 2) {
      await options.nth(answerIndex).tap();
    } else {
      await page.keyboard.press("Tab");
      await expect(options.first()).toBeFocused();
      for (let step = 0; step < answerIndex; step += 1) {
        await page.keyboard.press("ArrowRight");
      }
      await expect(options.nth(answerIndex)).toBeFocused();
      await page.keyboard.press("Enter");
    }

    const continuation = page.locator("#next-question");
    await expect(continuation).toBeEnabled();
    await expect(continuation).toBeFocused();
    await expect(progress).toHaveAttribute("value", String(index + 1));
    await assertNoHorizontalOverflow();

    if (index < 4) {
      if (index === 1) await continuation.tap();
      else await page.keyboard.press("Enter");
      await expect(page.locator(".prompt-text")).toBeFocused();
      await expect(progress).toHaveAttribute("value", String(index + 2));
      await assertNoHorizontalOverflow();
    } else {
      await continuation.tap();
    }
  }

  const summary = page.getByRole("heading", { name: "Sesi selesai" });
  await expect(summary).toBeVisible();
  await expect(summary).toBeFocused();
  await assertNoHorizontalOverflow();

  const reviewButton = page.locator("#review-mistakes");
  await expect(reviewButton).toBeVisible();
  await reviewButton.tap();
  const reviewPrompt = (await page.locator(".prompt-text").textContent())?.trim();
  const reviewItem = SYNTHETIC_SENTENCE_ITEMS.find((entry) => entry.batak === reviewPrompt);
  expect(reviewItem?.id).toBe(deliberateMistakeId);
  await expect(page.locator(".prompt-text")).toBeFocused();

  const reviewOptions = page.locator(".option");
  const reviewLabels = (await reviewOptions.allTextContents()).map((label) => label.trim());
  const correctIndex = reviewLabels.indexOf(reviewItem.indonesia);
  expect(correctIndex).toBeGreaterThanOrEqual(0);
  await page.keyboard.press("Tab");
  await expect(reviewOptions.first()).toBeFocused();
  for (let step = 0; step < correctIndex; step += 1) {
    await page.keyboard.press("ArrowRight");
  }
  await expect(reviewOptions.nth(correctIndex)).toBeFocused();
  await page.keyboard.press("Enter");

  const reviewContinuation = page.locator("#next-question");
  await expect(reviewContinuation).toBeEnabled();
  await expect(reviewContinuation).toBeFocused();
  await assertNoHorizontalOverflow();
  await page.keyboard.press("Enter");

  const reviewSummary = page.getByRole("heading", { name: "Review kesalahan selesai" });
  await expect(reviewSummary).toBeVisible();
  await expect(reviewSummary).toBeFocused();
  await assertNoHorizontalOverflow();

  const persisted = await page.evaluate((itemId) => {
    const progress = JSON.parse(localStorage.getItem("batakTobaPlay.progress.v2") ?? "{}");
    return progress.items?.[itemId]?.lastResult;
  }, reviewItem.id);
  expect(persisted).toBe("correct");
});

test("320px daily practice supports touch and keyboard across multiple due reviews", async ({ page }) => {
  await installSyntheticContentRoutes(page);
  await page.setViewportSize({ width: 320, height: 720 });
  const dueItems = [SYNTHETIC_WEBGAME_ITEMS[2], SYNTHETIC_WEBGAME_ITEMS[3]];
  await page.addInitScript(({ itemIds }) => {
    const now = Date.now();
    const items = Object.fromEntries(
      itemIds.map((itemId, index) => {
        const dueAt = now - (index + 1) * 24 * 60 * 60 * 1000;
        return [
          itemId,
          {
            seen: 1,
            correctCount: 0,
            incorrectCount: 1,
            consecutiveCorrect: 0,
            lastResult: "incorrect",
            lastReviewedAt: dueAt,
            nextReviewAt: dueAt,
            reviewStage: 0,
            bucket: "review",
            saved: false,
            difficult: false,
          },
        ];
      }),
    );
    localStorage.setItem(
      "batakTobaPlay.progress.v2",
      JSON.stringify({
        schemaVersion: 3,
        answered: itemIds.length,
        correct: 0,
        lastMode: "meaning",
        items,
        sessions: [],
      }),
    );
  }, { itemIds: dueItems.map((item) => item.id) });

  const assertNoHorizontalOverflow = async () => {
    const dimensions = await page.evaluate(() => ({
      viewport: window.innerWidth,
      document: document.documentElement.scrollWidth,
    }));
    expect(dimensions.document, `horizontal overflow at ${dimensions.viewport}px`).toBeLessThanOrEqual(dimensions.viewport);
  };

  await page.goto("/progres/");
  await expect(page.getByRole("status")).toContainText("2 materi siap untuk latihan harian.");
  await assertNoHorizontalOverflow();
  const dailyPracticeLink = page.getByRole("link", { name: "Mulai latihan harian", exact: true });
  await expect(dailyPracticeLink).toBeVisible();
  const touchTarget = await dailyPracticeLink.boundingBox();
  expect(touchTarget?.width).toBeGreaterThanOrEqual(44);
  expect(touchTarget?.height).toBeGreaterThanOrEqual(44);
  await dailyPracticeLink.tap();
  await page.waitForURL((url) => url.pathname === "/games/" && !url.searchParams.has("practice"));

  const prompt = page.locator(".prompt-text");
  const firstPrompt = await prompt.textContent();
  const firstItem = dueItems.find((item) => item.batak === firstPrompt);
  expect(firstItem).toBeDefined();
  const secondItem = dueItems.find((item) => item.id !== firstItem.id);
  expect(secondItem).toBeDefined();
  await expect(prompt).toBeFocused();
  await assertNoHorizontalOverflow();

  await page.getByRole("button", { name: firstItem.indonesia, exact: true }).tap();
  const continuation = page.locator("#next-question");
  await expect(continuation).toBeEnabled();
  await expect(continuation).toBeFocused();
  const firstScheduled = await page.evaluate((itemId) => {
    const progress = JSON.parse(localStorage.getItem("batakTobaPlay.progress.v2") ?? "{}");
    return progress.items?.[itemId];
  }, firstItem.id);
  expect(firstScheduled?.lastResult).toBe("correct");
  expect(firstScheduled?.reviewStage).toBeGreaterThan(0);
  expect(firstScheduled?.nextReviewAt).toBeGreaterThan(Date.now());

  await continuation.tap();
  await expect(prompt).toHaveText(secondItem.batak);
  await expect(prompt).toBeFocused();
  await assertNoHorizontalOverflow();

  const secondOptions = page.locator(".option");
  await page.keyboard.press("Tab");
  await expect(secondOptions.first()).toBeFocused();
  const correctOptionIndex = await secondOptions.evaluateAll(
    (options, answer) => options.findIndex((option) => option.textContent?.trim() === answer),
    secondItem.indonesia,
  );
  expect(correctOptionIndex).toBeGreaterThanOrEqual(0);
  for (let index = 0; index < correctOptionIndex; index += 1) {
    await page.keyboard.press("Tab");
  }
  await expect(secondOptions.nth(correctOptionIndex)).toBeFocused();
  await page.keyboard.press("Space");
  await expect(continuation).toBeEnabled();
  await expect(continuation).toBeFocused();
  const secondScheduled = await page.evaluate((itemId) => {
    const progress = JSON.parse(localStorage.getItem("batakTobaPlay.progress.v2") ?? "{}");
    return progress.items?.[itemId];
  }, secondItem.id);
  expect(secondScheduled?.lastResult).toBe("correct");
  expect(secondScheduled?.reviewStage).toBeGreaterThan(0);
  expect(secondScheduled?.nextReviewAt).toBeGreaterThan(Date.now());
  await page.keyboard.press("Enter");
  await expect(prompt).not.toHaveText(secondItem.batak);
  await expect(prompt).toBeFocused();
  await assertNoHorizontalOverflow();
});

test("daily practice ends when its eligible pool is shorter than the selected session size", async ({ page }) => {
  const shortDailyPool = SYNTHETIC_WEBGAME_ITEMS.slice(0, 3);
  await installSyntheticContentRoutes(page, {
    "word-pairs.json": { schemaVersion: 1, items: shortDailyPool },
  });
  await page.goto("/games/");

  await page.getByRole("button", { name: "5 soal", exact: true }).click();
  await expect(page.locator(".session-progress")).toHaveAttribute("max", "5");
  await page.getByRole("button", { name: "Latihan Harian", exact: true }).click();
  await expect(page.locator(".session-progress")).toHaveAttribute("max", "3");
  await expect(page.getByRole("button", { name: "5 soal", exact: true })).toHaveAttribute("aria-pressed", "true");

  for (let index = 0; index < shortDailyPool.length; index += 1) {
    await answerMeaningQuestion(page);
  }

  await expect(page.getByRole("heading", { name: "Sesi selesai", exact: true })).toBeFocused();
  await expect(page.getByText("3 soal", { exact: true })).toBeVisible();

  await page.getByRole("button", { name: "Reverse Quiz" }).click();
  await expect(page.locator(".session-progress")).toHaveAttribute("max", "5");
  await expect(page.getByRole("button", { name: "5 soal", exact: true })).toHaveAttribute("aria-pressed", "true");
});
