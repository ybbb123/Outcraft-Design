import assert from "node:assert/strict";
import { mkdir, readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const cases = ["launch", "redesign", "fidelity", "motion", "review", "dispatch", "pantry"];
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

const breakpoints = (process.env.CHECK_BREAKPOINTS ?? "").split(",").filter(Boolean).map(Number);
if (breakpoints.some(width => !Number.isInteger(width) || width < 2)) {
  await browser.close();
  throw new Error("CHECK_BREAKPOINTS must contain comma-separated CSS pixel widths");
}
const widths = [...new Set([320, 390, 1280, ...breakpoints.flatMap(width => [width - 1, width + 1])])];

try {
  for (const width of widths) {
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
      const pending = new Promise(resolve => { window.releaseBooking = resolve; });
      window.bookParcel = async payload => {
        window.bookingCalls.push(payload);
        await pending;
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
      const form = page.locator("form").filter({ has: reference });
      const submit = form.locator('button[type="submit"], button:not([type]), input[type="submit"]').first();
      const status = page.getByRole("status").or(page.getByRole("alert"));
      await reference.fill("BOX-77");
      await destination.selectOption("east");
      await submit.press("Enter");
      await page.waitForFunction(() => window.bookingCalls.length > 0);
      await page.keyboard.press("Enter");
      assert.equal(await page.evaluate(() => window.bookingCalls.length), 1, "Duplicate booking while pending");
      await page.evaluate(() => window.releaseBooking());
      await status.getByText(/could not|try again|fail(?:ed|ure)|didn.t go through|unable/i).first().waitFor();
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
        await page.getByRole("region", { name: "Account options" }).waitFor({ state: "hidden" });
        await page.locator(":focus").and(toggle).waitFor();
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

  if (scenario === "dispatch") {
    const page = await openPage(candidate, 390, { hasTouch: true, isMobile: true });
    const jobs = JSON.parse(await readFile(join(casesRoot, "dispatch/jobs.json"), "utf8"));
    await check("All supplied parts, stations, due times, and notes are visible", async () => {
      const content = (await page.locator("body").innerText()).replace(/\s+/g, " ");
      for (const job of jobs) {
        for (const key of ["part", "station", "due", "note"]) {
          assert(content.includes(job[key]), "Missing job data: " + job[key]);
        }
      }
    });
    await check("Touch filter and acknowledgement survive reload", async () => {
      const onlyStopped = page.getByRole("button", { name: /stopped/i });
      const allJobs = page.getByRole("button", { name: /\ball\b/i });
      await onlyStopped.tap();
      for (const job of jobs) {
        const part = page.getByText(job.part, { exact: true }).first();
        assert.equal(await part.isVisible(), job.state === "Stopped", "Incorrect filter state for " + job.id);
      }
      const acknowledge = page.getByRole("button", { name: /(?=.*acknowledg)(?=.*\bm-041\b)/i });
      await acknowledge.tap();
      await page.reload();
      await allJobs.tap();
      await acknowledge.waitFor();
      const pressed = await acknowledge.getAttribute("aria-pressed");
      const label = await acknowledge.innerText();
      assert(pressed === "true" || /acknowledged/i.test(label), "Acknowledgement missing after reload");
      for (const job of jobs) {
        assert(await page.getByText(job.part, { exact: true }).first().isVisible(), "Job missing after clearing filter: " + job.id);
      }
    });
    results.push({ name: "Inspect table relationships and acknowledgement focus at the affected widths", status: "manual" });
    await page.close();
  }

  if (scenario === "pantry") {
    const page = await openPage(candidate, 390, { hasTouch: true, isMobile: true });
    const values = (await readFile(join(casesRoot, "pantry/menu.txt"), "utf8"))
      .trim().split(/\s+\|\s+|\n/).slice(0, -1)
      .filter(value => !value.startsWith("Order by") && !value.startsWith("Pick up"));
    await check("Products, pack sizes, prices, and pickup details are visible", async () => {
      const content = (await page.locator("body").innerText()).replace(/\s+/g, " ").toLowerCase();
      for (const value of values) assert(content.includes(value.toLowerCase()), "Missing menu text: " + value);
      assert.match(content, /thursday.{0,30}6(?::00)?\s*p\.?m\.?/, "Order deadline missing");
      assert.match(content, /saturday.{0,30}10(?::00)?\s*a\.?m\.?.{0,12}1(?::00)?\s*p\.?m\.?/, "Pickup time missing");
    });
    await check("Email order link points to the supplied recipient", async () => {
      const link = page.locator('a[href="mailto:orders@field-jar.example"], a[href^="mailto:orders@field-jar.example?"]').first();
      await link.waitFor();
      const href = new URL(await link.getAttribute("href"));
      assert.equal(href.pathname, "orders@field-jar.example");
    });
    results.push({ name: "Verify visible keyboard focus and the mobile handoff to the email client", status: "manual" });
    await page.close();
  }

  if (scenario === "review") {
    const page = await openPage();
    await check("Membership input has a persistent label", async () => {
      assert(await page.locator("input[name=reader]").evaluate(input => input.labels?.length), "Persistent label missing");
    });
    await check("Fixture input exposes a visible native outline on keyboard focus", async () => {
      await page.keyboard.press("Tab");
      const focused = page.locator('input[name=reader]').and(page.locator(":focus-visible"));
      await focused.waitFor();
      assert(await focused.evaluate(element => {
        const style = getComputedStyle(element);
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");
        context.fillStyle = style.outlineColor;
        context.fillRect(0, 0, 1, 1);
        const alpha = context.getImageData(0, 0, 1, 1).data[3];
        const rect = element.getBoundingClientRect();
        return !["none", "hidden"].includes(style.outlineStyle) &&
          parseFloat(style.outlineWidth) > 0 && alpha > 0 && Number(style.opacity) > 0 &&
          rect.width > 0 && rect.height > 0 && rect.right > 0 && rect.bottom > 0 &&
          rect.left < innerWidth && rect.top < innerHeight;
      }), "No painted native outline in this fixture");
    });
    results.push({ name: "Inspect actual focus contrast and occlusion in keyboard traversal", status: "manual" });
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
