import { test, expect } from "@playwright/test";

test.describe("should focus between buttons", () => {
    test("using `page.keyboard.press()`", async ({ page }) => {
        await page.goto("about:blank");

        await page.evaluate(() => {
            for (let i = 0; i < 3; i++) {
                const button = document.createElement("button");
                button.textContent = `Button ${i + 1}`;
                document.body.appendChild(button);
            }
        });

        await page.locator("button").first().focus();
        await expect(page.locator("button").first()).toBeFocused();

        await page.keyboard.press("Tab");
        await expect(page.locator("button").nth(1)).toBeFocused();

        await page.keyboard.press("Tab");
        await expect(page.locator("button").nth(2)).toBeFocused();
    });

    test("using `locator.press()`", async ({ page }) => {
        await page.goto("about:blank");

        await page.evaluate(() => {
            for (let i = 0; i < 3; i++) {
                const button = document.createElement("button");
                button.textContent = `Button ${i + 1}`;
                document.body.appendChild(button);
            }
        });

        await page.locator("button").first().focus();
        await expect(page.locator("button").first()).toBeFocused();

        await page.locator("button").first().press("Tab");
        await expect(page.locator("button").nth(1)).toBeFocused();

        await page.locator("button").nth(1).press("Tab");
        await expect(page.locator("button").nth(2)).toBeFocused();
    });
});
