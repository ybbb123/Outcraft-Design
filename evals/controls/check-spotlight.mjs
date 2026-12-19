import assert from "node:assert/strict";

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
  chromiumSandbox: true,
});
const url = new URL("./spotlight.html", import.meta.url).href;

async function test(name, options, probe) {
  const page = await browser.newPage({ viewport: { width: 390, height: 740 }, ...options });
  page.setDefaultTimeout(3000);
  try {
    await page.goto(url);
    await probe(page);
    console.log("PASS " + name);
  } finally {
    await page.close();
  }
}

async function focus(page, id) {
  await page.waitForFunction(expected => document.activeElement.id === expected, id);
}

async function snapshot(page) {
  return page.evaluate(() => ({
    shown: dialog.open,
    focus: document.activeElement.id,
    dimmer: Number(getComputedStyle(dialog.querySelector(".dimmer")).opacity),
    callout: Number(getComputedStyle(dialog.querySelector(".callout")).opacity),
    time: playback.currentTime,
    rate: playback.playbackRate,
  }));
}

try {
  console.log("Chromium " + browser.version());
  await test("keyboard Escape mid-entry restores visible focus and tab order", {}, async page => {
    await page.keyboard.press("Tab");
    await focus(page, "open");
    await page.evaluate(() => {
      trigger.addEventListener("click", () => {
        // Hold a known frame so host scheduling cannot miss a 220 ms window.
        playback.pause();
        playback.currentTime = 60;
      }, { once: true });
    });
    await page.keyboard.press("Enter");
    await focus(page, "dismiss");
    assert.equal((await snapshot(page)).time, 60);
    await page.keyboard.press("Escape");
    await focus(page, "open");
    assert.equal((await snapshot(page)).shown, false);
    assert(await page.locator("#open").evaluate(el =>
      el.matches(":focus-visible") && getComputedStyle(el).outlineStyle !== "none"
    ));
    await page.keyboard.press("Tab");
    await focus(page, "fallback");
  });

  await test("pointer dismissal and a reopen request reverse in place", { viewport: { width: 1280, height: 800 } }, async page => {
    await page.getByRole("button", { name: "Margin guide" }).click();
    await page.waitForFunction(() => playback.currentTime === duration);
    await page.evaluate(() => {
      document.querySelector("#dismiss").addEventListener("click", () => {
        function probe() {
          if (playback.currentTime >= duration - 20) return requestAnimationFrame(probe);
          const before = playback.currentTime;
          const previousFocus = document.activeElement.id;
          const visualBefore = getComputedStyle(document.querySelector(".callout")).opacity;
          openGuide();
          openGuide();
          window.pointerResult = {
            before,
            after: playback.currentTime,
            previousFocus,
            focus: document.activeElement.id,
            visualBefore,
            visualAfter: getComputedStyle(document.querySelector(".callout")).opacity,
          };
        }
        requestAnimationFrame(probe);
      }, { once: true });
    });
    await page.getByRole("button", { name: "Done" }).click();
    await page.waitForFunction(() => Boolean(window.pointerResult));
    const result = await page.evaluate(() => window.pointerResult);
    assert(result.before > 0 && result.before < 220);
    assert.equal(result.after, result.before);
    assert.equal(result.visualAfter, result.visualBefore);
    assert.equal(result.previousFocus, "dismiss");
    assert.equal(result.focus, "dismiss");
    await page.waitForFunction(() => playback.currentTime === duration);
    assert.equal((await snapshot(page)).shown, true);
    await page.getByRole("button", { name: "Done" }).click();
    await focus(page, "open");
  });

  await test("touch backdrop and repeated activations preserve the task", { hasTouch: true, isMobile: true }, async page => {
    for (let attempt = 0; attempt < 3; attempt++) {
      await page.getByRole("button", { name: "Margin guide" }).tap();
      assert.equal((await snapshot(page)).shown, true);
      await page.touchscreen.tap(10, 10);
      await page.waitForFunction(() => !dialog.open);
    }
  });

  await test("both motion preferences preserve dismissal paths and focus fallback", { reducedMotion: "reduce" }, async page => {
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await focus(page, "dismiss");
    assert.deepEqual(await snapshot(page), {
      shown: true, focus: "dismiss", dimmer: .66, callout: 1, time: 220, rate: 1,
    });
    assert.equal(await page.locator(".callout").evaluate(el => getComputedStyle(el).transform), "none");
    await page.locator("#open").evaluate(el => el.remove());
    await page.keyboard.press("Escape");
    await focus(page, "fallback");
    assert.equal((await snapshot(page)).shown, false);
  });

  await test("same-frame dismissal and changing motion preferences settle without a flash", {}, async page => {
    const first = await page.evaluate(() => {
      openGuide();
      moveTo(0);
      return { shown: dialog.open, time: playback.currentTime, focus: document.activeElement.id };
    });
    assert.deepEqual(first, { shown: false, time: 0, focus: "open" });
    await page.getByRole("button", { name: "Margin guide" }).click();
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForFunction(() => playback.currentTime === duration && playback.playState === "paused");
    await page.getByRole("button", { name: "Done" }).click();
    await focus(page, "open");
    assert.equal((await snapshot(page)).time, 0);
  });
} finally {
  await browser.close();
}
