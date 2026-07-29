const { test, expect } = require("@playwright/test");

test.describe("Dicoding Jobs", () => {
  test("User opens the vacancies list page", async ({ page }) => {
    await page.goto("/vacancies");

    await expect(page).toHaveURL(/.*\/vacancies$/);

    await expect(page.getByTestId("search-input")).toBeVisible();

    await expect(page.getByTestId("job-card").first()).toBeVisible();
  });

  test("User searches a job by title", async ({ page }) => {
    await page.goto("/vacancies");

    await page.getByTestId("search-input").fill("Product Engineer");

    await expect(page.getByTestId("job-title")).toContainText("Product Engineer");
  });

  test("User views vacancy details", async ({ page }) => {
    await page.goto("/vacancies");

    await page.getByTestId("job-card").first().click();

    await expect(page).toHaveURL(/\/vacancies\/\d+$/);

    await expect(page.getByTestId("job-title")).toBeVisible();
  });
});