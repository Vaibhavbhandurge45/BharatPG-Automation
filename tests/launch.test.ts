
import { test, expect } from "@playwright/test";

test("login in BharatPG", async function ({ page }) {
    await page.goto("https://www.bharatpgs.com/");
});
