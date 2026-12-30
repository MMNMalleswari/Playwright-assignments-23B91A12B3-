import {test,expect} from "@playwright/test";
test("Assignment-3",async({page}) =>{
    await page.goto("https://automationexercise.com/products");
    await expect(page.getByRole('heading', { name: 'All Products' })).toBeVisible();
    await expect(page.locator(".productinfo.text-center").first()).toBeVisible();
    await page.locator("a[href*='/product_details/1']").first().click();
    await expect(page.getByRole('heading',{name:'Blue Top'})).toBeVisible();
    await expect(page.getByText('Rs. 500', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('Availability: In Stock')).toBeVisible();
    await expect(page.getByText('Brand: Polo')).toBeVisible();
});



test("Assignment-4 - Verify Test Cases Documentation Page", async ({ page }) => {
  const response = await page.goto("https://automationexercise.com/test_cases", {
    waitUntil: "domcontentloaded",// Resolves as soon as HTML/DOM is parsed; does NOT wait for slow third-party ads/iframes to finish loading.
  });
   //Verify the page has loaded successfully (status + URL)
  expect(response?.status()).toBeLessThan(400);
  await expect(page).toHaveURL(/\/test_cases/);
  await expect(page.getByRole("heading", { name: /test cases/i }).first()).toBeVisible();
  await expect(page.getByText("Test Case 1").first()).toBeVisible();
  await expect(page.getByText("Test Case 6").first()).toBeVisible();
  console.log("Page Title:", await page.title());
});

test("Assignment-1 - Dynamic Button Name Updater", async ({ page }) => {
  await page.goto("https://www.uitestingplayground.com/textinput");
  const input = page.locator("#newButtonName");
  const button = page.locator("#updatingButton");
  await input.fill("Confirm Registration");
  await button.click();
  await expect(button).toHaveText("Confirm Registration");
  await expect(button).toBeVisible();
});

//ignoreHTTPSErrors: true, is placed in use of config.js -Lets Playwright open HTTPS sites even if their security certificate is blocked, expired, or self-signed.
test("Assignment-2 - Fetching Customer Information", async ({ page }) => {
  await page.goto("https://www.uitestingplayground.com/ajax");
  const ajaxButton = page.getByRole("button", { name: /button triggering ajax request/i });
  await ajaxButton.click();
  const message = page.getByText("Data loaded with AJAX get request.");
  await expect(message).toBeVisible({ timeout: 20000 });
});

    