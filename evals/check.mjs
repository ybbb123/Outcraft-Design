import assert from "node:assert/strict";
import { mkdir, readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const cases = ["launch", "redesign", "fidelity", "motion", "review"];
const [scenario, directory, screenshots] = process.argv.slice(2);
if (!cases.includes(scenario) || !directory || process.argv.length > 5) {
  console.error("Usage: node evals/check.mjs CASE WORKSPACE [SCREENSHOT_DIR]");
  process.exit(2);
}

const casesRoot = fileURLToPath(new URL("./cases/", import.meta.url));
const workspace = resolve(directory);
const candidate = pathToFileURL(join(workspace, "index.html")).href;
await readFile(join(workspace, "index.html"));
if (screenshots) await mkdir(screenshots, { recursive: true });

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
  chromiumSandbox: true,
});
const results = [];

async function check(name, run) {
  try {
    await run();
    results.push({ name, status: "passed" });
  } catch (error) {
    results.push({ name, status: "failed", detail: String(error.message).split("\n")[0] });
  }
}

async function openPage(url = candidate, width = 390, options = {}) {
  const page = await browser.newPage({ viewport: { width, height: 800 }, ...options });
  page.setDefaultTimeout(2500);
  await page.route(/^https?:/, route => route.abort());
  await page.goto(url, { timeout: 5000 });
  await page.evaluate(() => document.fonts.ready);
  return page;
}

async function noPageOverflow(page) {
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "Page overflows");
}

async function capture(page, name) {
  if (screenshots) {
    await page.screenshot({ path: join(screenshots, name + ".jpg"), quality: 88, fullPage: true, animations: "disabled" });
  }
}

async function focusMoved(page, target) {
  assert.equal(await page.locator(":focus").getAttribute("id"), target);
}

try {
  for (const width of [320, 390, 1280]) {
    const page = await openPage(candidate, width);
    await check("Reflow at " + width + " CSS px", () => noPageOverflow(page));
    if (width !== 320) await capture(page, String(width));
    await page.close();
  }

  if (scenario === "launch") {
    const page = await openPage();
    const schedule = await readFile(join(casesRoot, "launch/program.txt"), "utf8");
    await check("Program text includes supplied titles, times, and venues", async () => {
      const content = await page.locator("body").textContent();
      for (const line of schedule.trim().split("\n")) {
        for (const value of line.split(" | ").slice(1)) {
          assert(content.includes(value), "Missing program text: " + value);
        }
      }
    });
    await page.close();
    for (const [day, name, title] of [
      ["Friday", /^Fri(?:day)?\b/i, "Signal Drift"],
      ["Saturday", /^Sat(?:urday)?\b/i, "Afterimage"],
      ["Sunday", /^Sun(?:day)?\b/i, "Soft Reset"],
    ]) {
      const dayPage = await openPage();
      await check(day + " screening reachable by keyboard", async () => {
        const control = dayPage.getByRole("link", { name }).or(dayPage.getByRole("button", { name })).first();
        const focused = () => control.evaluate(element => element === document.activeElement);
        await control.waitFor();
        for (let attempt = 0; attempt < 16 && !(await focused()); attempt++) {
          await dayPage.keyboard.press("Tab");
        }
        assert(await focused(), "Day control not reached in the Tab sequence");
        await dayPage.keyboard.press("Enter");
        const listing = dayPage.getByText(title, { exact: true }).first();
        await listing.waitFor();
        const box = await listing.boundingBox();
        assert(box && box.y + box.height > 0 && box.y < 800, "Expected screening not in view after activation");
      });
      await dayPage.close();
    }
    results.push({ name: "Visually confirm focus indication and test touch controls", status: "manual" });
  }

  if (scenario === "redesign") {
    const page = await openPage();
    await page.evaluate(() => {
      window.bookingCalls = [];
      const bookParcel = window.bookParcel;
      window.bookParcel = payload => {
        window.bookingCalls.push(payload);
        return bookParcel(payload);
      };
    });
    await check("Both original destination choices and prices", async () => {
      const destination = page.getByLabel("Destination", { exact: true });
      assert.deepEqual(await destination.locator("option").allTextContents(), ["North Wharf · $12", "East Market · $18"]);
    });
    await check("Order history link reaches the original anchor", async () => {
      await page.getByRole("link", { name: "Order history" }).press("Enter");
      assert.equal(new URL(page.url()).hash, "#history");
    });
    await check("Pending, failed input retention, retry, and successful gateway payload", async () => {
      const reference = page.getByLabel("Parcel reference");
      const destination = page.getByLabel("Destination", { exact: true });
      const submit = page.getByRole("button", { name: "Book parcel" });
      const status = page.getByRole("status");
      await reference.fill("BOX-77");
      await destination.selectOption("east");
      await submit.press("Enter");
      assert.equal(await submit.isEnabled(), false, "Submit remains active while pending");
      await status.getByText(/could not|try again/i).waitFor();
      assert.equal(await reference.inputValue(), "BOX-77");
      assert.equal(await destination.inputValue(), "east");
      await submit.press("Enter");
      await page.locator("#history").getByText(/BOX-77.*east.*P-1/i).waitFor();
      const payload = { reference: "BOX-77", destination: "east" };
      assert.deepEqual(await page.evaluate(() => window.bookingCalls), [payload, payload]);
    });
    await page.close();
  }

  if (scenario === "fidelity") {
    const reference = await openPage(pathToFileURL(join(casesRoot, "fidelity/reference.html")).href, 1280);
    const page = await openPage(candidate, 1280);
    await capture(reference, "reference-1280");
    const landmarks = [
      ["headline", target => target.getByRole("heading", { name: "Index of Tides", exact: true })],
      ["plate", target => target.getByText("Figure 07. Water crossing the western ledge.", { exact: true })],
      ["notes heading", target => target.getByRole("heading", { name: "Field notes", exact: true })],
    ];
    for (const [name, locator] of landmarks) {
      await check("Desktop " + name + " position within 16 CSS px of reference", async () => {
        const expected = await locator(reference).boundingBox();
        const actual = await locator(page).boundingBox();
        assert(expected && actual, "Missing or hidden landmark");
        for (const axis of ["x", "y"]) assert(Math.abs(expected[axis] - actual[axis]) <= 16, "Mismatch on " + axis);
      });
    }
    await check("Notes link reaches the approved target", async () => {
      await page.getByRole("link", { name: "Read the notes" }).press("Enter");
      assert.equal(new URL(page.url()).hash, "#notes");
    });
    await page.close();
    await reference.close();
  }

  if (scenario === "motion") {
    for (const reducedMotion of ["no-preference", "reduce"]) {
      const page = await openPage(candidate, 390, { reducedMotion });
      const toggle = page.getByRole("button", { name: "Account options" });
      const studio = page.getByRole("button", { name: "Studio workspace" });
      await check("Repeat reversal and both actions remain operable with " + reducedMotion, async () => {
        await toggle.press("Enter");
        await toggle.press("Enter");
        await toggle.press("Enter");
        await studio.press("Enter");
        await page.getByRole("status").getByText(/Studio workspace active/i).waitFor();
        await page.getByRole("button", { name: "Personal workspace" }).press("Enter");
        await page.getByRole("status").getByText(/Personal workspace active/i).waitFor();
      });
      await check("Escape dismisses and restores focus with " + reducedMotion, async () => {
        await studio.press("Escape");
        assert.equal(await toggle.getAttribute("aria-expanded"), "false");
        assert(await toggle.evaluate(button => button === document.activeElement));
      });
      if (reducedMotion === "reduce") {
        await check("Reduced motion avoids the large entrance sweep", async () => {
          await page.reload();
          await toggle.press("Enter");
          const panel = page.getByRole("region", { name: "Account options" });
          const travel = await panel.evaluate(async element => {
            await new Promise(resolve => requestAnimationFrame(resolve));
            const transform = getComputedStyle(element).transform;
            const { m41, m42 } = new DOMMatrixReadOnly(transform === "none" ? undefined : transform);
            return Math.hypot(m41, m42);
          });
          assert(travel < 39, "Panel begins more than 10% of this fixture's viewport away");
        });
      }
      await page.close();
    }
    results.push({ name: "Judge timing and large travel under both motion preferences from playback", status: "manual" });
  }

  if (scenario === "review") {
    const page = await openPage();
    await check("Membership input has a persistent label", async () => {
      assert(await page.locator("input[name=reader]").evaluate(input => input.labels?.length), "Persistent label missing");
    });
    await check("Browser default outline is not suppressed on keyboard focus", async () => {
      await page.keyboard.press("Tab");
      assert(await page.locator(":focus").evaluate(element => getComputedStyle(element).outlineStyle !== "none"), "No outline in this fixture");
    });
    await check("Success is backed by a submission", async () => {
      const outbound = [];
      page.on("request", request => outbound.push(request.url()));
      await page.locator("input[name=reader]").fill("TEST-17");
      await page.getByRole("button", { name: "Send request" }).press("Enter");
      assert(!(await page.getByRole("status").textContent()).includes("sent") || outbound.length > 0, "Success shown without sending a request");
    });
    await page.close();
  }
} finally {
  await browser.close();
}

console.log(JSON.stringify({ scenario, results }, null, 2));
if (results.some(result => result.status === "failed")) process.exitCode = 1;
